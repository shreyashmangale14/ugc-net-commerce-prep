"""Collect tools/videos/map_*.json into app/data/videos.js.
Supports several videos per unit (map_p2u1.json, map_p2u1_2.json, ...). Sections with null get no button."""
import json, glob, os
out = {}
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'videos', 'map_*.json'))):
    d = json.load(open(f))
    for k, v in d['map'].items():
        if not v or v.get('t') is None: continue
        out.setdefault(k, []).append({'v': d['video'], 't': int(v['t']), 'n': v.get('note', ''), 'by': d.get('teacher', '')})
js = 'window.VIDEOS=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';'
open(os.path.join(os.path.dirname(__file__), '..', 'app', 'data', 'videos.js'), 'w').write(js)
print('sections with video:', len(out), 'links:', sum(len(v) for v in out.values()))
