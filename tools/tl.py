#!/usr/bin/env python3
"""Pixel-art timeline reels for @shipwithpip.

  tl.py plan                     next spec id, vote options, queue left
  tl.py build ID [OUT]           render engine/pixeltl/specs/ID.json -> /tmp/reel.mp4 + /tmp/sheet.png
  tl.py prep ID                  host /tmp/reel.mp4, print URL and exact caption
  tl.py log ID PERMALINK "note"  log, advance queue, commit and push
  tl.py logtrial ID PERMALINK "note"  log a Trial Reel remix (queue not advanced)
  tl.py fail ID "reason"         log a failure (queue not advanced)
  tl.py swap                     swap the next two queue items (vote result B won)
  tl.py add ID                   append a new spec id to the end of the queue
"""
import datetime, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENG = os.path.join(ROOT, 'engine', 'pixeltl')
Q = os.path.join(ROOT, 'state', 'timeline_queue.json')
LOG = os.path.join(ROOT, 'state', 'log.jsonl')


def sh(cmd): return subprocess.run(cmd, shell=True, text=True, capture_output=True)
def q(): return json.load(open(Q))
def saveq(d): json.dump(d, open(Q, 'w'), indent=1)
def spec(i): return json.load(open(os.path.join(ENG, 'specs', i + '.json')))


def upcoming(d, k=3):
    rest = d['queue'][d['index']:]
    return rest[:k]


TR = os.path.join(ROOT, 'state', 'trial.json')
def trials(): return json.load(open(TR)) if os.path.exists(TR) else {'done': []}


def mode():
    from zoneinfo import ZoneInfo
    h = datetime.datetime.now(ZoneInfo('America/Halifax')).hour
    return 'trial' if 11 <= h < 17 else 'regular'


def plan():
    d = q(); up = upcoming(d)
    done = trials()['done']; cand = [x for x in d['queue'][:d['index']] if x not in done]
    print(json.dumps({'mode': mode(), 'trial_candidate': cand[0] if cand else None}))
    last = [json.loads(l) for l in open(LOG) if l.strip()][-1:]
    print(json.dumps({'next': up[0] if up else None, 'next_after': up[1] if len(up) > 1 else None,
                      'left_in_queue': len(d['queue']) - d['index'], 'posted': d['queue'][:d['index']],
                      'last_log': last[0] if last else None,
                      'posted_within_90_min': recent(last[0]) if last else False}, indent=1))


def recent(l):
    h = os.path.join(ROOT, 'state', 'hold.json')  # another reel is scheduled in this window: treat as already posted
    if os.path.exists(h):
        w = json.load(open(h))
        if w['from'] <= datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ') < w['until']:
            print(json.dumps({'hold': w['why']})); return True
    ts = (l.get('time') or l.get('date') or '').rstrip('Z')
    if not ts or not str(l.get('status', '')).startswith('posted'): return False
    return (datetime.datetime.utcnow() - datetime.datetime.fromisoformat(ts)).total_seconds() < 5400


def build(argv):
    i = argv[0]; out = argv[1] if len(argv) > 1 else '/tmp/reel.mp4'
    d = q(); sp = spec(i)
    rest = [x for x in d['queue'][d['index']:] if x != i]
    if len(rest) >= 2:
        a, b = spec(rest[0])['short'], spec(rest[1])['short']
        sp['end_text'] = [f'NEXT: {a}', f'OR {b}?', 'FOLLOW TO SEE IT']
        sp['post']['vote'] = f'Next: {a.lower()} or {b.lower()}? Comment one, then follow @shipwithpip to see which wins.'
        sp['end_say'] = f'Next. {a.lower()}, or {b.lower()}? Comment one, and follow to see it.'
    tmp = '/tmp/_spec.json'; json.dump(sp, open(tmp, 'w'))
    r = sh(f'cd {ENG} && python3 core.py {tmp} {out} --sheet /tmp/sheet.png')
    print(r.stdout.strip() or r.stderr[-1500:])


def caption(i):
    sp = json.load(open('/tmp/_spec.json')) if os.path.exists('/tmp/_spec.json') else spec(i)
    if sp.get('id') != i: sp = spec(i)
    p = sp['post']
    c = p['caption'] + (' ' + p['vote'] if p.get('vote') else '')
    return c + '\n\n' + ' '.join('#' + t for t in p.get('tags', []))


def prep(argv):
    i = argv[0]
    r = sh(f'bash {ROOT}/tools/host_video.sh /tmp/reel.mp4')
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-800:])
    print('CAPTION:\n' + caption(i))


def commit(msg):
    sh(f'cd {ROOT} && git add -A state && git -c user.name="shipwithpip-bot" -c user.email="bot@shipwithpip.invalid" commit -qm "{msg}" && git -c push.negotiate=true push -q')


def log(argv):
    i, link = argv[0], argv[1]; note = argv[2] if len(argv) > 2 else ''
    d = q()
    if d['queue'][d['index']] == i: d['index'] += 1
    else:
        d['queue'].remove(i); d['queue'].insert(d['index'], i); d['index'] += 1
    saveq(d)
    with open(LOG, 'a') as f:
        f.write(json.dumps({'time': datetime.datetime.utcnow().isoformat() + 'Z', 'format': 'timeline', 'reel': i, 'status': 'posted', 'permalink': link, 'note': note}) + '\n')
    commit(f'log: timeline {i}')
    print('logged', i)


def logtrial(argv):
    i, link = argv[0], argv[1]; note = argv[2] if len(argv) > 2 else ''
    tr = trials(); tr['done'].append(i); json.dump(tr, open(TR, 'w'), indent=1)
    with open(LOG, 'a') as f:
        f.write(json.dumps({'time': datetime.datetime.utcnow().isoformat() + 'Z', 'format': 'timeline', 'reel': i, 'status': 'posted_trial', 'permalink': link, 'note': note}) + '\n')
    sh(f'cd {ROOT} && git add -A engine/pixeltl/specs')
    commit(f'log: trial {i}'); print('logged trial', i)


def fail(argv):
    with open(LOG, 'a') as f:
        f.write(json.dumps({'time': datetime.datetime.utcnow().isoformat() + 'Z', 'format': 'timeline', 'reel': argv[0], 'status': 'failed', 'note': argv[1]}) + '\n')
    commit(f'log: timeline {argv[0]} failed'); print('failure logged')


def swap():
    d = q(); k = d['index']
    if len(d['queue']) > k + 1: d['queue'][k], d['queue'][k + 1] = d['queue'][k + 1], d['queue'][k]
    saveq(d); print('queue now', d['queue'][k:k + 3])


def add(argv):
    d = q(); d['queue'].append(argv[0]); saveq(d); print('queued', argv[0], 'left', len(d['queue']) - d['index'])


if __name__ == '__main__':
    a = sys.argv[1:]
    {'plan': lambda: plan(), 'build': lambda: build(a[1:]), 'prep': lambda: prep(a[1:]), 'log': lambda: log(a[1:]),
     'logtrial': lambda: logtrial(a[1:]), 'fail': lambda: fail(a[1:]), 'swap': lambda: swap(), 'add': lambda: add(a[1:])}[a[0]]()
