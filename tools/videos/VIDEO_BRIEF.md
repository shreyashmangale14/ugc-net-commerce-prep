# Brief: map a YouTube marathon lecture to the app's topics

The learner gave one marathon video per unit. You handle ONE video = ONE unit. Goal: for every section (topic) of that unit in the study app, find the time (in seconds) where the teacher STARTS explaining that concept in the video, so a "▶ Watch this concept" button can open the video at that moment. If the video does not really cover a section, give null (no button).

## Steps
1. List the unit's sections: `cd "/Users/shreyashmangale/Desktop/automate/ugc net/app" && node ../tools/dump_sections.js <unitId>` (keys like p2u1:0 … with headings and notes text). Also run `node -e "global.window=global;global.UNITS=[];['p1_notes','p1_notes_b','p2_notes_a','p2_notes_b','extra_core'].forEach(f=>require('./data/'+f+'.js'));require('fs').readdirSync('data').filter(f=>/^x_/.test(f)).forEach(f=>require('./data/'+f));UNITS.find(u=>u.id==='<unitId>').sections.forEach((s,i)=>console.log(i,s.h))"` to see ALL section headings including the added ones (the dump script misses sections added by data/x_*.js).
2. Browser: use the built-in browser tools (mcp__Claude_Browser__*). Open your OWN tab: `tabs_create`, then `navigate` that tabId to `https://www.youtube.com/watch?v=<VIDEO_ID>`. Always pass your tabId; never touch other tabs. Load the page once only — do not reload repeatedly (YouTube rate-limits; if you see a google.com/sorry CAPTCHA page, STOP and report; never try to solve it).
3. Read metadata with javascript_tool: `ytInitialPlayerResponse.videoDetails` (title, lengthSeconds, shortDescription). If the description has timestamp chapters, use them first.
4. Open the transcript: run in the page `const b=[...document.querySelectorAll('button')].find(x=>/Show transcript/i.test(x.innerText||x.getAttribute('aria-label')||'')); b&&(b.scrollIntoView(),b.click());` then wait ~5 s. Segments are `ytd-transcript-segment-renderer` (or `transcript-segment-view-model`); each has `.segment-timestamp` and `.segment-text`.
5. Pull the transcript in chunks small enough to read (e.g. 250 segments per javascript call, returning `seconds|text` lines; convert "h:mm:ss" to seconds). The speech is Hindi auto-captions in Devanagari; English terms appear transliterated (e.g. "बैलेंस ऑफ पेमेंट" = balance of payment). Read all of it.
6. For each section, pick the start of the part where that concept is introduced/explained (not a passing mention, not the PYQ recap at the end unless that's the only coverage). If a section's concept is taught in several places, choose the first main explanation. Back off a few seconds (start ~5 s before the sentence that begins the topic). Skip intros/songs/ads.
7. Write `/Users/shreyashmangale/Desktop/automate/ugc net/tools/videos/map_<unitId>.json`:
```json
{"unit":"p2u1","video":"qcCVICQSNnQ","title":"…","teacher":"…channel…","duration":15735,
 "map":{"p2u1:0":{"t":1234,"note":"starts: business environment meaning"}, "p2u1:1":null, …}}
```
Every section key of the unit must appear (null where not covered). `note` = 3–8 words in English saying what the teacher starts on at that moment.
8. Close your tab (`tabs_close`) when done. Final report: how many sections mapped vs null, any doubts.
Be honest: if unsure the video covers a topic, use null. Do not invent timestamps.
