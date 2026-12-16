> PAUSED Dec 15 2026 (Ansh: town stories 5 times a day instead). Used only as the fallback named in AUTOMATION.md.

# @shipwithpip runbook (short, active). Read only this file.

One run = one pixel-art "what happens inside" timeline reel posted to Instagram @shipwithpip, no human review. 3 runs a day, 08:07, 14:07 and 20:07 Halifax.
**Goal from Ansh, Dec 10 2026: 1,000 followers by Dec 31 2026.** Every choice (topic, hook, caption) serves that: stop the scroll in the first second, earn the share, ask for the follow. Never at the cost of a false or exaggerated fact.
`plan` prints `mode`: `regular` (08:07 and 20:07: next queue spec, normal reel) or `trial` (14:07: a Trial Reel remix, section Trial runs).
Plan from Ansh, Dec 3 2026: only this format now (zoom into a pixel-art cross-section, timestamp tag counting up, line-callout labels). AI sims, what-if and visual reels are paused; `docs/AUTOMATION_archive.md` holds the old runbooks (do not read it unless Ansh asks for a paused format).
**Budget:** use `tools/tl.py` for every mechanical step; do not read engine source unless writing a new spec needs it (then only the docstring of the one kit you use); Read exactly one image (`/tmp/sheet.png`) unless it shows a problem; vidIQ credits: call the free `vidiq_balance` first; spend at most 10 credits a run and only on `vidiq_instagram_comment_list` (vote, at most once a day), `vidiq_instagram_my_post_analytics` and `vidiq_instagram_my_account_analytics` (review); if the balance is under 5, skip those steps and say so. Never spend credits on generation tools. No subagents.

## Hard rules
1. Every fact and timestamp on screen or in the caption must be true. Specs in the queue are already checked; a new spec needs a source for each claim (put it in `sources`).
2. No em dashes or en dashes anywhere. 3. Post only to platformAccountId `29510734025188123` (@shipwithpip). 4. One reel per run; stop if `plan` says `posted_within_90_min`. 5. If something fails and cannot be fixed honestly, post nothing and run `python3 tools/tl.py fail ID "reason"`.

## Steps
1. `cd /home/claude/shipwithpip && bash tools/setup.sh && python3 tools/tl.py plan` (setup installs the free offline Kokoro voice) gives `next` (A), `next_after` (B), `left_in_queue`, last log.
2. Vote (engagement plan): the last posted timeline reel ended with "NEXT: A OR B?" where A = `next`, B = `next_after`. If a free vidIQ tool gives that reel's comments, count comments naming A or B; if B wins outright run `python3 tools/tl.py swap` and `plan` again. No credits, no votes, or a tie: keep A. Note the result in the log. Skip this step if the last log entry is not a timeline reel.
3. `python3 tools/tl.py build ID` (about 1 min) renders the reel with voiceover (hook line, one line per beat, spoken vote line) to `/tmp/reel.mp4` and `/tmp/sheet.png` and prints `ok`, duration, issues. Read `/tmp/sheet.png`: labels readable and not overflowing, callout lines point at the right part, the big hook text is fully visible in the first frame, end card shows the vote line and FOLLOW TO SEE IT. Fix the spec (`engine/pixeltl/specs/ID.json`) and rebuild if not.
4. `python3 tools/tl.py prep ID` hosts the video and prints the URL and the exact caption.
5. vidIQ `vidiq_video_upload` (url) then `vidiq_instagram_publish_reel` (platformAccountId 29510734025188123, videoUrl, caption exactly as printed; no trial, no AI label). Continue with `containerId` (wait about 30 s between calls) until PUBLISHED. Never retry a failed publish with a new container.
6. `python3 tools/tl.py log ID PERMALINK "short note"` logs, advances the queue, commits and pushes.
7. If `left_in_queue` was 4 or fewer, write ONE new spec (section New specs) before finishing.
8. Reply with 2 lines: title and permalink, or why nothing posted.

## Trial runs (mode `trial`, 14:07)
Purpose: test sharper hooks on non-followers without using up the queue. Take `trial_candidate` (an already posted topic; facts already checked). Edit its spec: write a NEW `hook_text` and `hook_say` (rules below) using only facts already in that spec, then `build`, Read the sheet, `prep`, upload, and publish with `trialParams {"graduationStrategy":"SS_PERFORMANCE"}`. Log with `python3 tools/tl.py logtrial ID PERMALINK "trial; hook: ..."` (queue not advanced; no permalink returned: use "none"). If `trial_candidate` is null, do a regular run instead.

## Hooks (every spec, the biggest growth lever)
- `hook_text`: 2 or 3 lines, 15 chars max each, shown huge on frame 0 (it is also the cover). `hook_say`: the same idea spoken, under 12 words.
- It must make a stranger stop: a claim that sounds wrong but is true ("SUNBURNED CELLS / SELF-DESTRUCT / ON PURPOSE"), a myth broken ("YOUR TEACHER LIED / ABOUT GUM"), or a specific surprising number. Second person ("YOUR"), concrete nouns, present tense. Never "HOW X WORKS" or "WHAT HAPPENS WHEN".
- The hook must be literally true and paid off by a beat in the reel. No "doctors hate", no fake stakes, no health advice.
- Pick topics people argue about or have personally felt: myths, everyday pain, food, sleep, phone, weather. Prefer topics where the comment section will disagree.

## New specs (only when the queue runs low)
- Pick a topic not already in `engine/pixeltl/specs/` that fits an existing kit: `skin` (stings, bites, cuts, burns, splinters), `gut` (something swallowed travelling through), `joint`, `head`, `bone`, `synapse` (a drug or chemical on brain receptors), `battery`, `tree`, `kernel`, `grape`, `stem`. The element names a kit accepts are listed in that kit's docstring (`engine/pixeltl/kits/*.py`). Copy the closest existing spec as the template.
- 1 or 2 web searches for the facts and timings; put the sources in the spec's `sources`. Use honest timestamps (typical values; "HOUR 4" not fake precision).
- Voiceover: `hook_say` (under 12 words, the hook, spoken over the intro) and a `say` on every beat (under 10 words, plain spoken English that expands the label, numbers written as words). Beats stretch to fit their line. If the build prints `VO WARNING`, rephrase the listed words (the voice skips words it cannot pronounce).
- Format: title 2 lines of 26 chars max; 7 to 12 beats; label lines 16 chars max, 2 lines max; first beat is the moment of impact; `ff: 2` once the clock jumps to minutes or more; one `sfx` on the impact and one on the payoff. `short` is the 1 to 3 word name used in vote lines.
- `hook_text` is required (section Hooks); the check fails without it.
- Caption (`post.caption`): 1 or 2 sentences. Hook plus a "guess" question about a number in the reel (predict first). The vote line is added automatically. 3 to 5 tags ending with `shipwithpip`.
- Check: `cd engine/pixeltl && python3 core.py specs/ID.json /tmp/x --sheet /tmp/sheet.png --only-sheet` must print `issues: none`; Read the sheet. Then `python3 tools/tl.py add ID`, commit and push the spec.

## Review (every 48 h, free tools only)
If the vidIQ balance allows (see Budget): per timeline reel 24+ h old, views, skip rate, likes, shares, saves, comments. Move topics like the 3 best performers (same kit) earlier in the queue, and copy the hook style of the best trial reels into new specs. Record follower count toward the 1,000 goal. Append `{"date","format":"timeline","medians","changes","why"}` to `state/decisions.jsonl`, commit and push. Data unavailable or paid only: skip and say so.
