# @shipwithpip runbook (short, active). Read only this file.

One run = one blocky 3D town story reel posted to Instagram @shipwithpip, no human review. **20 runs a day: every hour at :07 from 05:07 to 00:07 Halifax.**
Ansh, Dec 15 2026: the town stories (sorry, One Hundred Floors) are doing extremely well, post about 5 a day, some as Part 1 / Part 2. Timeline reels are paused (`docs/TIMELINES.md`).
Ansh, Dec 16 2026: make it 20 videos every day, the town stories are getting about 2k views each.
**Goal: 1,000 followers by Dec 31 2026.**

## Hard rules
1. Post only to platformAccountId `29510734025188123`. One reel per run. If `plan` shows `posted_within_40_min` true or a `hold`, do not post; skip to step 6. Never more than 24 posts in 24 hours (`posted_last_24h`).
2. Original fiction only: no known characters, brands, real people, or copied stories. Fine for all ages: no gore, politics, sex, drugs, self-harm, or dangerous stunts a kid could copy. Nothing that could be mistaken for a real threat or warning if one frame is screenshotted (a school, a place, a date), and no all-black human figures as servants or villains. No em or en dashes.
3. A Part 1 goes out only when its Part 2 is already in the queue right behind it. Captions never promise something that is not made.
4. Never retry a failed publish with a new container. If something cannot be fixed, post nothing and run `python3 tools/town.py fail ID "reason"`.
5. No vidIQ generation tools. Credits only for analytics: check free `vidiq_balance` first, at most 10 a run, skip under 5. No subagents.

## Steps: post first, then write
Runs are one hour apart and can overlap, so reserve before you work and finish inside 50 minutes. A missed slot is fine, a weak or broken reel is not.
1. `bash tools/setup.sh && python3 tools/town.py plan`
2. `python3 tools/town.py claim NEXT` (if TAKEN: plan again), then `python3 tools/town.py build NEXT` (4 to 8 min, use a 600000 ms timeout) must end `issues: none`. Queued stories already passed their sheet check.
3. `python3 tools/town.py prep NEXT` prints the URL and exact caption.
4. vidIQ `vidiq_video_upload` (url), then `vidiq_instagram_publish_reel` (videoUrl, caption exactly as printed, no trial, no AI label). Continue with `containerId` until PUBLISHED. If that publish tool is not available in the run, use vidIQ's draft route. **Ansh gave a standing yes on Dec 16 2026** for scheduled runs to publish queued town stories to @shipwithpip this way without asking each time. It covers only that: account `29510734025188123`, a queued town story that built with `issues: none`, the exact `prep` caption, a regular reel (no trial, no AI label), no paid edits, and the limits in Hard rules 1 to 3. Anything else still needs his yes.
   - `vidiq_social_post_list` (this account, last 24 h): if this caption is already there, do not post it again.
   - `vidiq_social_post_draft_create` once, with the `uploadId` as the video. It must return `ready: true` and the right account, caption and one video.
   - `vidiq_social_post_publish` once, with its `postId` and `revision`, then `vidiq_social_post_status` about every 60 s until `completed` (can take 8 minutes; "still processing" is normal). Use `postUrl` as PERMALINK.
   - If it fails or is not done after 15 minutes: no second draft and no second publish. `town.py fail NEXT "reason with postId"` and one push notification to Ansh. The next run checks that `postId` first.
   - If the draft tools are missing too: `town.py fail NEXT "publish_tool_missing"`, one push notification (skip it if the log has the same failure from the last 12 hours), then step 6.
5. `python3 tools/town.py log NEXT PERMALINK "short note"`
6. If fewer than 4 are queued, write ONE story (or one two-part story, added together: `town.py add foo1 foo2`). First take the idea: `town.py claimidea "few words of it"`. With 4 or more queued, skip writing. When `open_series` drops under 8, add 5 new ideas.
7. Reply with 2 lines: title and permalink (or why nothing posted), and how many are queued.
If the queue is empty: write one first, then post it. If that fails too, post one timeline reel with `docs/TIMELINES.md` steps 3 to 6.

## Writing a story (what made the good ones work)
- About half of the daily reels should belong to a two-part story. Pick from `open_series` in the plan (remove used ideas from `ideas` in `state/town_queue.json`, add better ones) or invent one. Do not repeat a rule or a twist in `made_titles`.
- Shape: one impossible rule, said in the first line and SEEN happening in the first 3 seconds. Then 3 or 4 quick escalating examples (each: normal sentence, then a visual punchline), one person who breaks the pattern, a discovery, a twist, and a last line that pays off the rule on the narrator. 30 to 45 s, 12 to 18 shots.
- Part 1 stops right on the discovery (cliffhanger, card FOLLOW FOR PART 2). Part 2 starts with one line of recap that also works for new viewers, has its own bigger twist, and ends complete.
- **Mind benders (Ansh asked, Dec 16: "sometimes create Nolan level scripts, like crazy"): about 1 in 6 reels.** Written for adults, still clean. One impossible mechanism (time loop, cause after effect, nested worlds, two versions of one person, a story told backwards), stated simply and obeyed strictly. Plant 2 or 3 clues in plain sight early; the reveal must change what the first scenes meant. The middle holds a real dilemma where both choices cost something. Last shot is the widest picture and opens one more layer, and the last line should lead back into the first so it loops. 45 to 65 s, 15 to 18 shots, slower voice (1.0), calm and serious, almost no jokes, no explaining the twist. Before building, write the cause and effect chain in order and fix any hole. Caption asks the question people will argue about. Never copy a film's plot, scenes or characters. Template: `loop1`. Take ideas marked MIND BENDER. Keep the kid-simple town stories as the main lane.
- Lines: under 12 words, words a 9 year old knows, numbers as words, dry and deadpan. The picture tells the joke, the line does not explain it. Frame 0 must already look strange.
- **Spooky mysteries (Ansh asked, Dec 16): about 8 of the 20 daily reels, usually as two parts.** One ordinary thing that is slightly wrong, said flat in line one ("There are ten houses on my street. Last night, I counted eleven."). Dread comes from what is off: someone smiling too long, one too many, a person in two places. Every clue pays off, and the last shot is the biggest reveal. No blood, weapons, death, injury, or parents hurting kids. Template: `eleven1` / `eleven2` / `elevcast.js`. Score `drone` (music box), sfx knock creak sting heart rumble, `L.night(k)`, voice speed 1.02, tags scarystories mystery. Do not post two spooky stories back to back unless they are parts of one story.
- Files: `engine/townstory/stories/ID.json` (lines, sfx, score, title, caption, tags) and `ID.js` (shots). **Read `hats1.json`, `hats1.js`, `hatcast.js` and `lib.js` as the template** (add `tower.js` only if you need a chicken, dog, throne, or lift). Line fields are explained at the top of `make.py`. Shot names need a prefix (`h_rule`). Two parts share one cast file.
- Kit: `put(person,x,z,{s,ry,y,f,p,p2,k2,walk,run,talk,react,nod,hy,lean,tilt,jump})`; moods f: happy flat worry shock shout grump ask joy smug; poses p: idle hips up wave plead ear shrug cross fly point chin fists gasp; people: kid (narrator K), teacher, mail, mayor, a to e, x1 to x3, plus `L.add`. `say(text,x,y,z,t0,size,t1)` speech bubble, `cam(x,y,z,lookx,looky,lookz,fov)`, `light(x,z,extent)` every shot. Characters face the camera at ry 0, are 2.4 tall; a 1 to 2 person shot is camera z about 5.
- Sfx: pop boing ding click whoosh thud step splash quack squeak cheer crickets rumble holy slideup cluck bigcluck bark wah bump. `score` sections: groove, or tense before the twist; leave gaps for punchlines.
- Caption: 1 or 2 short sentences, a question people will answer; 3 to 5 tags ending `shipwithpip`.
- Check: `python3 tools/town.py sheet ID` must say `issues: none`, then Read `/tmp/townstory/sheet.png`: no face covered by a bubble or the part pill, nobody cut off or hidden, the joke readable with sound off, nothing floating by accident. Fix and repeat (usually 1 to 3 rounds). Then `town.py add ID`.

## Review (every 48 h, if credits allow)
Views, shares, saves, skip rate, follows per town story 24+ h old. Write more in the style of the best two; note it in `state/decisions.jsonl`.
