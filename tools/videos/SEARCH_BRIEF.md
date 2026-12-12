# Brief: find the best YouTube video for topics that have no video yet

The learner (UGC NET Commerce, exam 26 Dec 2026, Hindi/English) wants a "▶ Watch this concept" button for every topic. Your group of topics currently has NO video. Find the best YouTube video(s) and the exact start time of each topic.

## What counts as "best"
- A UGC NET (or closely matching: CA/CS/B.Com/M.Com/NTA) **one-shot / marathon / complete chapter** lecture in Hindi or Hinglish (English OK) — not Shorts, not a 5-minute teaser, not a paid-course promo.
- High views and a reputable channel (e.g. PW UGC NET, Adda247 UGC NET, Unacademy, JRFAdda, Inculcate Learning, Raghav Sir, Commerce by Bushra, Apni University, etc.), clear teaching, ideally recent (2023–2026).
- Prefer ONE video that covers several of your topics; use a second/third video only for topics the first does not teach. Max 4 videos per group.

## Steps
1. Topics: listed in your prompt as keys (e.g. p2u6:5) with headings. To read a topic's notes: `cd "/Users/shreyashmangale/Desktop/automate/ugc net/app" && node ../tools/dump_sections.js <unitId>` (sections added later may not print; the heading in your prompt is enough).
2. Browser: use the built-in browser tools (mcp__Claude_Browser__*). Create your OWN tab with `tabs_create` and always pass its tabId; never touch other tabs. Be gentle with YouTube: at most ~6 searches and ~6 video page loads in total, no rapid reloads. If you ever see google.com/sorry or a CAPTCHA, STOP immediately and report — never try to solve it.
3. Search: navigate your tab to `https://www.youtube.com/results?search_query=<words>` (e.g. "ugc net hrm marathon", "ugc net paper 1 nep 2020 one shot"). Read results with javascript_tool, e.g. `[...document.querySelectorAll('ytd-video-renderer')].slice(0,15).map(v=>({t:v.querySelector('#video-title')?.textContent.trim(), href:v.querySelector('#video-title')?.href, ch:v.querySelector('#channel-name')?.innerText.trim(), meta:v.querySelector('#metadata-line')?.innerText.replace(/\n/g,' | '), len:v.querySelector('ytd-thumbnail-overlay-time-status-renderer')?.innerText.trim()}))`. Pick by relevance + views + length + channel.
4. Open the chosen video (`https://www.youtube.com/watch?v=<ID>`). Read `ytInitialPlayerResponse.videoDetails` (title, lengthSeconds, author, viewCount, shortDescription — use description chapters if present). Open the transcript: `const b=[...document.querySelectorAll('button')].find(x=>/Show transcript/i.test(x.innerText||x.getAttribute('aria-label')||'')); b&&(b.scrollIntoView(),b.click());`, wait ~5 s (bring your tab to front with tabs_select if it doesn't load), read `ytd-transcript-segment-renderer` / `transcript-segment-view-model` segments (`.segment-timestamp`, `.segment-text`) in chunks of ~250 as `seconds|text`.
5. For each of your topics, find where the concept's main explanation starts (≈5 s before). If a video is wholly about one topic, t can be the point where teaching begins (skip intro/ads). If no video you checked really teaches a topic, leave it out (no button). Do not invent times.
6. Write one JSON file per video: `/Users/shreyashmangale/Desktop/automate/ugc net/tools/videos/map_<unitId>_<suffix>.json` (suffix given in your prompt, add a,b,c… if you use several videos for the same unit), format:
```json
{"unit":"p2u6","video":"<ID>","title":"…","teacher":"<Teacher name · Channel>","duration":12345,"views":123456,
 "map":{"p2u6:5":{"t":1234,"note":"starts: recruitment and selection"}, "p2u6:6":{"t":2345,"note":"…"}}}
```
Only include keys that this video covers. For a video used across two units, write one file per unit.
7. Close your tab. Final report: per topic → video, time, and topics still uncovered; why you chose each video (views/channel).
