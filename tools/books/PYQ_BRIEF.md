# Brief: extract genuine PYQs from a PDF and write our own solutions

You turn one slice of a PDF of REAL UGC NET previous-year questions into clean data for the study app. The PDFs are in `/Users/shreyashmangale/Desktop/automate/ugc net/tools/books/`. Text dumps: `book.txt` (Commerce book; pages marked `<<PAGE n>>`) and `pyq10.txt` (Paper 1 book; pages separated by `<<PAGE>>`, line numbers via `sed -n`). Some book pages are in a scrambled font — for those (and for tables/two-column muddles) read the page image instead with the Read tool on the PDF: `Read(file_path=".../tools/books/book.pdf", pages="1057")`.

## Rules
- Questions + options + the **official/printed answer key** are facts we keep. The source's explanations are copyrighted: NEVER copy them; write your OWN explanation.
- Explanation: simple English, 1–4 sentences: why the key is right (and the trap). Numericals: show working. Match/order: give pairs/sequence with a one-line reason. If you are confident the printed key is wrong, keep it but add "Note: … the printed key says (x)."
- **Current law**: for law/tax/banking/regulatory questions, if the answer was correct then but the law has changed, add "Now (FY 2025-26): …" with the current position — only facts you are sure of. If a question is now obsolete or misleading to learn (e.g. a repealed tax, a dead scheme) and teaches nothing still useful, give it unit "X" (excluded).
- **No duplicates**: before writing each question run `node /Users/shreyashmangale/Desktop/automate/ugc\ net/tools/books/dupcheck.js "<first ~25 words>"`. If the best score is ≥ 0.6 and it is clearly the same question (same paper/cycle or identical wording), skip it.
- Formatting of `q`: plain text; put each list item / statement / List-I & List-II row on its own line ("A. …", "List I: (a) … | List II: (i) …" or one item per line). Options: 4 strings, no "(A)" prefix; for match-codes write "a–iii, b–i, c–iv, d–ii". Answer `a` = 0-based index of the key.
- `u` = unit number. Paper 2 (Commerce): 1 Business Env & IB, 2 Accounting & Auditing, 3 Business Economics, 4 Business Finance, 5 Statistics & Research Methods, 6 Management & HRM, 7 Banking & FIs, 8 Marketing, 9 Legal (incl. Companies Act, GST law, IPR), 10 Income Tax. Paper 1: 1 Teaching, 2 Research, 3 Comprehension, 4 Communication, 5 Maths, 6 Logic, 7 DI, 8 ICT, 9 Environment, 10 Higher Education.
- Passage/table sets: put the passage (tables as simple HTML `<table><tr><th>…`) in `passages` and give each question its `pid`.

## Output
Write `/Users/shreyashmangale/Desktop/automate/ugc net/tools/books/out/pyq_<name>.json` (name given in your prompt):
```json
{"paper":2,"source":"…","passages":{"<name>-p1":"<p>…</p><table>…</table>"},
 "q":[{"n":1,"label":"Jun 2014 · Paper III","q":"…","o":["…","…","…","…"],"a":2,"u":4,"e":"…","pid":null}]}
```
`label` = the exam/cycle as printed (e.g. "Jun 2014 · Paper II", "Dec 2018", "Dec 2024", "Jun 2023 · Shift 2", "2022 · Shift 1"). Validate with `node -e "JSON.parse(require('fs').readFileSync('<file>'))"`. Final report: counts (written / skipped duplicates / excluded X / unreadable), any key disputes.
