#!/usr/bin/env python3
"""Town story reels for @shipwithpip (engine/townstory).

  town.py plan                     next story, queue left, stories already made, guard
  town.py sheet ID                 one frame per shot -> /tmp/townstory/sheet.png (about 1 min), prints issues
  town.py build ID                 full render -> /tmp/reel_ID.mp4 + checks (4 to 8 min, run in background)
  town.py prep ID                  host /tmp/reel_ID.mp4, print URL and exact caption
  town.py log ID PERMALINK "note"  log, advance queue, commit and push
  town.py fail ID "reason"         log a failure (queue not advanced)
  town.py claim ID                 reserve a queued story for this run (pushes; stop if it says TAKEN)
  town.py claimidea "text"         take an idea off the shared list before writing it
  town.py add ID [ID2]             check story files and append to the queue, commit and push
"""
import datetime, json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ENG = f'{ROOT}/engine/townstory'
Q = f'{ROOT}/state/town_queue.json'; LOG = f'{ROOT}/state/log.jsonl'
sh = lambda c: subprocess.run(c, shell=True, text=True, capture_output=True)
q = lambda: json.load(open(Q))
story = lambda i: json.load(open(f'{ENG}/stories/{i}.json'))
now = lambda: datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)
def save(d): json.dump(d, open(Q, 'w'), indent=1)
def logs(): return [json.loads(l) for l in open(LOG) if l.strip()]
def write(i, status, link, note):
    open(LOG, 'a').write(json.dumps({'time': now().isoformat() + 'Z', 'format': 'town', 'reel': i, 'status': status, 'permalink': link, 'note': note}) + '\n')
def commit(msg):
    sh(f'cd {ROOT} && git add -A state engine/townstory/stories && git -c user.name="shipwithpip-bot" -c user.email="bot@shipwithpip.invalid" commit -qm "{msg}"')
    r = sh(f'cd {ROOT} && (git pull -q --rebase || (git rebase --abort; exit 1)) && git -c push.negotiate=true push -q'); ok = r.returncode == 0; print('pushed' if ok else 'PUSH FAILED: ' + r.stderr[-400:]); return ok

def caption(i):
    s = story(i); return s['caption'] + '\n\n' + ' '.join('#' + t for t in s['tags'])

def check(i):
    s = story(i); bad = []; lines = [l for t in s['takes'] for l in t]; text = json.dumps(s, ensure_ascii=False)
    if not all(s.get(k) for k in ('title', 'caption', 'tags', 'score')): bad.append('needs title, caption, tags, score')
    if re.search('[–—]', text): bad.append('dash character')
    ids = [l['s'] for l in lines]
    if len(set(ids)) != len(ids): bad.append('shot names must be unique')
    if i != 'tower' and any('_' not in x for x in ids): bad.append('shot names need a prefix like h_rule (plain names trigger old sounds)')
    if any(a not in ids or b not in ids for _, a, b in s['score']): bad.append('score names a missing shot')
    if not 2 <= len(s.get('tags', [])) <= 5: bad.append('2 to 5 tags')
    return bad

def taken(d, i):
    t = d.get('claims', {}).get(i); return bool(t) and (now() - datetime.datetime.fromisoformat(t)).total_seconds() < 5400
def waits(i, rest):  # a part 2 waits until its part 1 is posted
    s = story(i); return s.get('part', 1) > 1 and any(story(j).get('series') == s['series'] and story(j)['part'] < s['part'] for j in rest if j != i)
def claim(i):
    sh(f'cd {ROOT} && git pull -q --rebase'); d = q()
    rest = d['queue'][d['index']:]
    if i not in rest or taken(d, i) or waits(i, rest): sys.exit('TAKEN: run plan again and use its next')
    d['claims'] = {k: v for k, v in d.get('claims', {}).items() if taken(d, k)}; d['claims'][i] = now().isoformat(); save(d)
    print('claimed ' + i if commit(f'claim {i}') else 'TAKEN: stop this run')
def claimidea(t):
    sh(f'cd {ROOT} && git pull -q --rebase'); d = q(); n = [x for x in d['ideas'] if t.lower() not in x.lower()]
    if len(n) == len(d['ideas']): sys.exit('TAKEN or not found: pick another idea')
    d['ideas'] = n; save(d); print('idea is yours' if commit('take an idea') else 'TAKEN: pick another idea')

def plan():
    d = q(); rest = d['queue'][d['index']:]; up = [i for i in rest if not taken(d, i) and not waits(i, rest)]; L = logs(); posted = [l for l in L if str(l.get('status', '')).startswith('posted')]
    last = posted[-1]; age = (now() - datetime.datetime.fromisoformat(last['time'].rstrip('Z'))).total_seconds() / 60
    hold = None; h = f'{ROOT}/state/hold.json'
    if os.path.exists(h):
        w = json.load(open(h)); hold = w['why'] if w['from'] <= now().isoformat() + 'Z' < w['until'] else None
    print(json.dumps({'next': up[0] if up else None, 'queue': rest, 'left_in_queue': len(rest), 'made_titles': [story(f[:-5])['title'] for f in sorted(os.listdir(f'{ENG}/stories')) if f.endswith('.json')],
        'open_series': d.get('ideas', []), 'last_posted': last, 'posted_within_40_min': age < 40, 'posted_last_24h': sum((now() - datetime.datetime.fromisoformat(l['time'].rstrip('Z'))).total_seconds() < 86400 for l in posted if 'time' in l), 'hold': hold}, indent=1))

def make(i, flag):
    bad = check(i); r = sh(f'cd {ENG} && python3 make.py stories/{i}.json /tmp/reel_{i}.mp4 {flag}'); o = r.stdout + r.stderr
    print('\n'.join(l for l in o.splitlines() if re.search(r'JS |Error|heard|not matched|voice cannot| s, |^sheet|^ok|at Object', l)))
    if r.returncode: bad.append('render failed')
    if 'JS ' in o: bad.append('page errors')
    return bad
def sheet(i): print('issues:', make(i, '--only-sheet') or 'none')
def build(i):
    f = f'/tmp/reel_{i}.mp4'
    if os.path.exists(f): os.remove(f)
    bad = make(i, '')
    if not bad:
        p = json.loads(sh(f'ffprobe -v error -show_entries stream=codec_type,width,height,duration -of json {f}').stdout)['streams']; v = [x for x in p if x['codec_type'] == 'video'][0]
        if (v['width'], v['height']) != (1080, 1920) or len(p) < 2: bad.append('wrong size or no sound')
        if not 18 <= float(v['duration']) <= 75: bad.append(f"duration {v['duration']}")
        print('duration', v['duration'], 'MB', round(os.path.getsize(f) / 1e6, 1))
    print('issues:', bad or 'none')
def prep(i):
    r = sh(f'KEEP_HOURS=3 bash {ROOT}/tools/host_video.sh /tmp/reel_{i}.mp4'); print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-800:]); print('CAPTION:\n' + caption(i))
def log(i, link, note=''):
    d = q(); k = d['index']
    if i in d['queue'][k:]: d['queue'].remove(i); d['queue'].insert(k, i); d['index'] += 1
    save(d); write(i, 'posted', link, note); commit(f'log: town story {i}')
def fail(i, why): write(i, 'failed', None, why); commit(f'log: town story {i} failed')
def add(*ids):
    for i in ids:
        b = check(i)
        if b: sys.exit(f'{i}: {b}')
    d = q(); d['queue'] += [i for i in ids if i not in d['queue']]; save(d); commit('story: ' + ' '.join(ids)); print('left', len(d['queue']) - d['index'])
if __name__ == '__main__': globals()[sys.argv[1]](*sys.argv[2:])
