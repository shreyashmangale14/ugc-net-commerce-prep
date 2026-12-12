/* add-ons for p2u10 · Income Tax & Corporate Tax Planning · law as of FY 2025-26 (AY 2026-27), Finance Act 2025 */

X('p2u10:0', {
  ex: [
    ['Previous year for a new joiner', 'Concept: previous year (PY) starts on the day income starts. Situation: Sneha joins an IT company in Pune on 1 September 2025. Her PY 2025-26 runs only from 1 September 2025 to 31 March 2026, and that income is assessed in AY 2026-27. It shows that a PY can be shorter than 12 months, but it can never cross 31 March.'],
    ['Who is a "person"?', 'Concept: Sec 2(31). Situation: the Joshi family runs a kirana shop as a HUF, the son is a partner in a CA firm, and the family also runs a charitable trust. The HUF, the son (an individual), the firm and the trust (an AOP/artificial juridical person) are each a separate "person" with its own PAN and return. It shows why tax is charged person by person, not family by family.'],
    ['Rounding off', 'Concept: Sec 288A. Situation: Rahul\'s total income works out to ₹7,45,436. It is rounded to the nearest ₹10, so ₹7,45,440 (₹7,45,434 would become ₹7,45,430). Tax payable is also rounded to the nearest ₹10 under Sec 288B. It shows a small but frequently asked procedural rule.']
  ],
  w: [
    ['Previous year (PY)', 'The financial year (1 April to 31 March) in which you earn the income.'],
    ['Assessment year (AY)', 'The year right after the PY, in which that income is checked and taxed.'],
    ['Assessee', 'A person by whom tax or any other sum is payable, or against whom any proceeding is started.'],
    ['Person', 'Seven types under Sec 2(31): individual, HUF, company, firm, AOP/BOI, local authority, artificial juridical person.'],
    ['HUF', 'Hindu Undivided Family: a family of common ancestor, taxed as a separate unit.'],
    ['AOP / BOI', 'Association of Persons (people joining for a common purpose) / Body of Individuals (only individuals joining).'],
    ['Artificial juridical person', 'A legal entity not covered elsewhere, such as a university or deity, that the law treats as a person.'],
    ['Cess', 'An extra levy for a specific purpose; Health & Education Cess is 4% on tax plus surcharge.'],
    ['Agricultural income', 'Rent or revenue from agricultural land in India and income from farming it; exempt u/s 10(1).']
  ],
  en: `Let's begin with the alphabet of income tax. The first word is previous year. This is simply the financial year in which you earn the money, from 1 April to 31 March. The next year, when the department checks and taxes that money, is called the assessment year. So income of 2025 to 26 is taxed in assessment year 2026 to 27. Think of it like an exam. You study in one year and the result comes in the next.
One special case. If a person joins a job in the middle of the year, the previous year starts from the joining date. It can be shorter than twelve months, but it always ends on 31 March. UGC has asked exactly this, a lecturer joining on 1 July.
Next word, person. The Act lists seven kinds: individual, HUF, company, firm, AOP or BOI, local authority, and artificial juridical person. A memory trick is I H C F A L A. A partner is taxed as an individual, and the firm is taxed separately.
An assessee is a person who has to pay tax, or against whom some proceeding is going on. Even someone claiming only a refund is an assessee.
Two small rules. Total income is rounded to the nearest ten rupees under section 288A, and tax is rounded under section 288B. And on top of tax and surcharge, a health and education cess of 4 percent is added.
Last, agricultural income from land in India is exempt under section 10 one, but it is used for rate purposes through partial integration, which we will study with a full example later.
Exam trap: UGC loves to ask the cess rate. It is 4 percent, and it is charged on income tax plus surcharge, not on income.`,
  hi: `चलिए income tax की ABC से शुरू करते हैं। पहला शब्द है previous year. यह वह financial year है जिसमें आप पैसा कमाते हैं, 1 April से 31 March तक। अगला साल, जिसमें department उस income को check करके tax लगाता है, उसे assessment year कहते हैं। यानी 2025-26 की income पर tax assessment year 2026-27 में लगेगा। इसे exam की तरह सोचिए, पढ़ाई एक साल में, result अगले साल।
एक special case याद रखिए। अगर कोई बीच साल में job join करता है, तो उसका previous year joining date से शुरू होता है। यह बारह महीने से छोटा हो सकता है, लेकिन खत्म हमेशा 31 March को होता है। UGC ने यही पूछा था, एक lecturer जो 1 July को join करता है।
अगला शब्द है person. Act में सात तरह के person हैं: individual, HUF, company, firm, AOP या BOI, local authority और artificial juridical person. Trick याद रखिए, I H C F A L A. Partner को individual की तरह tax किया जाता है, और firm को अलग से।
Assessee वह person है जिसे tax देना है, या जिसके खिलाफ कोई proceeding चल रही है। जो सिर्फ refund claim कर रहा है, वह भी assessee है।
दो छोटे rules. Total income को section 288A के तहत nearest दस रुपये तक round किया जाता है, और tax को section 288B के तहत। और tax plus surcharge पर 4 percent health and education cess लगता है।
आखिर में, India की agricultural income section 10 one के तहत exempt है, लेकिन partial integration के ज़रिए rate बढ़ाने में इसका use होता है। इसका पूरा example हम आगे करेंगे।
Exam trap: UGC cess का rate पूछना पसंद करता है। यह 4 percent है, और यह income पर नहीं, बल्कि income tax plus surcharge पर लगता है।`
});

X('p2u10:1', {
  ex: [
    ['Student going abroad', 'Concept: 182-day test. Situation: Aarav from Pune leaves for a master\'s in Canada on 10 September 2025 and does not return in FY 2025-26. He stayed in India 162 days. As an Indian citizen leaving for studies, the 60-day second test does not apply to him, so he is a non-resident for that year. It shows why the exit date matters.'],
    ['NRI on a long holiday', 'Concept: 120-day rule. Situation: Priya, an Indian citizen working in Dubai, has Indian income (rent, FD interest) of ₹18 lakh and visits India for 130 days in FY 2025-26, with 400 days in the four preceding years. Because her Indian income is above ₹15 lakh, the 60 days becomes 120 days; with 130 days she is resident, and since she has been an NR in 9 of the last 10 years she is RNOR. It shows the two-step check: resident or not, then ordinarily or not.'],
    ['Where you are taxed on what', 'Concept: incidence. Situation: Rohan earns rent in Pune and interest in a US bank account. If he is ROR, both are taxed in India. If he is RNOR or NR, only the Pune rent is taxed (US interest is foreign income not from an Indian-controlled business). It shows that residential status decides the scope of income, not citizenship.']
  ],
  w: [
    ['Resident', 'A person who satisfies the stay tests of Sec 6 for the year.'],
    ['ROR', 'Resident and Ordinarily Resident: taxed on worldwide income.'],
    ['RNOR', 'Resident but Not Ordinarily Resident: taxed on Indian income plus foreign income from a business controlled from India.'],
    ['Non-resident (NR)', 'A person who fails the stay tests; taxed only on income received/accruing in India.'],
    ['PIO', 'Person of Indian Origin: a foreign citizen whose parent or grandparent was born in undivided India.'],
    ['POEM', 'Place of Effective Management: where key management and commercial decisions of a company are actually taken.'],
    ['Deemed resident', 'An Indian citizen with Indian income above ₹15 lakh who is not liable to tax in any country; treated as RNOR.'],
    ['Incidence of tax', 'The scope of income on which a person is charged, depending on residential status.']
  ],
  en: `Now, residential status. Remember one thing first. Residence is decided every year afresh, and citizenship does not decide it. Days of stay decide it.
For an individual there are two basic tests. Stay in India for 182 days or more in the year, or stay 60 days in the year plus 365 days in the four earlier years. Pass either one and you are resident. But for an Indian citizen or person of Indian origin who comes on a visit, the 60 days is replaced by 182 days, and if such a visitor has Indian income above 15 lakh rupees, it becomes 120 days. An Indian citizen leaving India for a job abroad also gets the 182 days rule.
Once resident, ask the second question. Is he ordinarily resident? He becomes RNOR if he was non-resident in 9 out of the 10 earlier years, or stayed 729 days or less in the 7 earlier years.
Look at the Bret Lee question from December 2024. He comes 100 days every year. 100 is more than 60, and in four years he has 400 days, so he is resident. But in 7 years he has only 700 days, which is 729 or less, so he is RNOR. Beautiful exam question.
For a company, it is easier. An Indian company is always resident. A foreign company is resident only if its place of effective management, POEM, is in India. And a company is never RNOR.
Finally, incidence. ROR pays on world income. RNOR pays on Indian income plus foreign income from a business controlled in India. NR pays only on Indian income.
Trap: students think a company can be RNOR. It cannot. Only individuals and HUFs can be RNOR.`,
  hi: `अब residential status. पहले एक बात याद रखिए। Residence हर साल नए सिरे से तय होता है, और citizenship से नहीं, बल्कि India में रुकने के दिनों से तय होता है।
Individual के लिए दो basic tests हैं। साल में 182 दिन या उससे ज़्यादा India में रहे, या साल में 60 दिन और पिछले चार सालों में 365 दिन। इनमें से कोई एक pass तो resident. लेकिन Indian citizen या person of Indian origin जो visit पर आता है, उसके लिए 60 दिन की जगह 182 दिन लगते हैं, और अगर उसकी Indian income 15 लाख रुपये से ज़्यादा है, तो 120 दिन। जो Indian citizen job के लिए विदेश जाता है, उसे भी 182 दिन वाला rule मिलता है।
Resident होने के बाद दूसरा सवाल पूछिए, क्या वह ordinarily resident है? वह RNOR बनता है अगर पिछले 10 में से 9 साल non-resident था, या पिछले 7 सालों में 729 दिन या उससे कम रहा।
December 2024 का Bret Lee वाला सवाल देखिए। वह हर साल 100 दिन आता है। 100, 60 से ज़्यादा है, और चार सालों में 400 दिन, तो resident. लेकिन 7 सालों में सिर्फ 700 दिन, जो 729 से कम है, तो RNOR. बहुत सुंदर सवाल।
Company के लिए आसान है। Indian company हमेशा resident होती है। Foreign company तभी resident है जब उसका place of effective management, यानी POEM, India में हो। और company कभी RNOR नहीं होती।
आखिर में incidence. ROR पूरी दुनिया की income पर tax देता है। RNOR Indian income पर, और India से controlled business की foreign income पर। NR सिर्फ Indian income पर।
Trap: students सोचते हैं company RNOR हो सकती है। नहीं हो सकती। RNOR सिर्फ individual और HUF हो सकते हैं।`
});

X('p2u10:2', {
  ex: [
    ['Five heads in one family', 'Concept: heads of income. Situation: Mr Kulkarni of Pune earns a salary, gets rent from a flat in Kothrud, his wife runs a boutique, he sells some shares, and they earn FD interest. These fall under Salaries, House Property, PGBP, Capital Gains and Other Sources respectively. It shows that every rupee must be placed in exactly one head before tax is computed.'],
    ['Standard deduction in action', 'Concept: Sec 16(ia). Situation: Neha earns a gross salary of ₹9,00,000 in FY 2025-26 under the new regime. She gets a flat ₹75,000 deduction with no bills, so income from salary is ₹8,25,000. Under the old regime the deduction would be ₹50,000. It shows the deduction is automatic, but its amount depends on the regime.'],
    ['Rent vs business', 'Concept: correct head. Situation: Sunil lets out a shop to a tenant for ₹20,000 a month; that is House Property. If he instead runs a paying-guest hostel with food and services, the income is usually PGBP. It shows the head depends on the nature of the activity, not just on who owns the building.']
  ],
  w: [
    ['Head of income', 'One of the five categories (Sec 14) under which all income is classified.'],
    ['Standard deduction', 'A flat deduction from salary (Sec 16(ia)) without proof of expenses.'],
    ['Annual value', 'The notional rent a property can fetch, the base for house-property income.'],
    ['PGBP', 'Profits and Gains of Business or Profession, the business-income head.'],
    ['Capital asset', 'Property of any kind held by a person, except stock-in-trade, personal effects and rural agricultural land, among others.'],
    ['Perquisite', 'A benefit or perk given by the employer in kind, taxable as salary.'],
    ['Deemed dividend', 'Payments by a company (e.g., loans to big shareholders) that the law treats as dividend under Sec 2(22).'],
    ['Residuary head', 'Income from Other Sources: catches income not falling under any other head.']
  ],
  en: `Every rupee of income has to sit in one of five houses, called heads of income. Salaries, Income from House Property, Profits and Gains of Business or Profession, Capital Gains, and Income from Other Sources. A trick is S H P C O, like Shah Has Plenty of Cash Overall.
Salaries is about an employer and employee relationship. You get a standard deduction under section 16 i a. It is 75 thousand rupees in the new regime and 50 thousand in the old regime. Government employees also get entertainment allowance deduction, least of one fifth of basic, 5 thousand rupees, or actual.
House Property is about the rent a building can earn. We take annual value, subtract municipal tax, then a 30 percent standard deduction under section 24 a, and interest under section 24 b. UGC asked the order of sections 23 to 27: annual value, deductions, arrears, co-owners, and deemed owner.
PGBP is business and profession. Section 30 gives rent, repairs and insurance of buildings, section 32 gives depreciation, and section 35CCD gives 100 percent for notified skill development.
Capital Gains comes when a capital asset is transferred. Steps: is it a capital asset, is there a transfer, find full value, subtract cost, then exemptions.
Other Sources is the leftover head. Dividend, interest, gifts and winnings sit here. Interest on compensation gets a 50 percent deduction.
Exam trap: the 30 percent house property deduction is section 24 a, while the 75 thousand salary deduction is section 16 i a. In match the following, they mix these up with depreciation in section 32. Keep the numbers and sections tied together.`,
  hi: `हर रुपये की income को पाँच घरों में से किसी एक में बैठना होता है, जिन्हें heads of income कहते हैं। Salaries, Income from House Property, Profits and Gains of Business or Profession, Capital Gains, और Income from Other Sources. Trick है S H P C O.
Salaries में employer और employee का रिश्ता चाहिए। Section 16 i a के तहत standard deduction मिलता है, new regime में 75 हज़ार रुपये और old regime में 50 हज़ार। Government employee को entertainment allowance का deduction भी मिलता है, basic का one fifth, 5 हज़ार रुपये, या actual, जो सबसे कम हो।
House Property में building से मिलने वाले rent की बात है। Annual value लेते हैं, municipal tax घटाते हैं, फिर section 24 a के तहत 30 percent standard deduction, और section 24 b के तहत interest. UGC ने sections 23 से 27 का order पूछा था: annual value, deductions, arrears, co-owners, और deemed owner.
PGBP यानी business और profession. Section 30 में buildings का rent, repairs और insurance, section 32 में depreciation, और section 35CCD में notified skill development पर 100 percent.
Capital Gains तब आता है जब capital asset transfer होता है। Steps: capital asset है क्या, transfer हुआ क्या, full value निकालो, cost घटाओ, फिर exemptions.
Other Sources बचा हुआ head है। Dividend, interest, gifts और winnings यहाँ आते हैं। Compensation पर मिले interest पर 50 percent deduction मिलता है।
Exam trap: house property का 30 percent deduction section 24 a है, और salary का 75 हज़ार वाला deduction section 16 i a है। Match the following में इन्हें section 32 के depreciation के साथ मिला देते हैं। Number और section को साथ में याद रखिए।`
});

X('p2u10:3', {
  ex: [
    ['Gift to wife, FD in her name', 'Concept: clubbing u/s 64(1)(iv). Situation: Amit gifts ₹10 lakh to his wife, who puts it in an FD earning ₹70,000 interest. The gift itself is exempt (spouse is a relative), but the ₹70,000 interest is clubbed in Amit\'s income. It shows that clubbing stops tax-splitting inside the family.'],
    ['Child\'s FD interest', 'Concept: minor\'s income, Sec 64(1A) and 10(32). Situation: 12-year-old Riya earns ₹25,000 interest on an FD gifted by grandparents. It is clubbed with the parent having higher income; that parent gets exemption of ₹1,500, so ₹23,500 is added. But prize money Riya wins in a singing contest from her own skill is not clubbed. It shows the skill exception.'],
    ['Loss that waits', 'Concept: carry forward. Situation: a shop owner makes a business loss of ₹3 lakh in FY 2025-26 and has no other business income. If he files his return on time, he can carry it forward for 8 years and set it off against future business profits. It shows why filing the return by the due date matters.']
  ],
  w: [
    ['Clubbing', 'Adding another person\'s income to the taxpayer\'s income because he is the real source of it.'],
    ['Substantial interest', 'Holding 20% or more of voting power/profits in a concern, alone or with relatives.'],
    ['Minor', 'A person below 18 years of age.'],
    ['Set-off', 'Adjusting a loss against income of the same year.'],
    ['Carry forward', 'Taking an unadjusted loss to future years to set off against future income.'],
    ['Unabsorbed depreciation', 'Depreciation that could not be adjusted due to low profits; carried forward without time limit.'],
    ['Speculation business', 'Buying/selling commodities or shares without actual delivery; loss set off only against speculation income.'],
    ['GTI', 'Gross Total Income: total of all heads after clubbing and set-off, before Chapter VI-A deductions.']
  ],
  en: `This section has three ideas: clubbing, set-off, and the order of computing total income.
Clubbing is the law's way of saying, you cannot hide your income in someone else's pocket. If you transfer an asset to your spouse without adequate consideration, the income from it is added back to you. If your spouse gets a salary from a concern where you have substantial interest, meaning 20 percent or more, that salary is clubbed with you, unless the spouse has technical or professional qualifications for the job. Look at the December 2023 question. Mr X holds 26 percent, Mrs X earns 20 thousand a month there. Her salary after standard deduction is clubbed in Mr X's income.
For a minor child, income is clubbed with the parent whose income is higher. The parent gets an exemption of 1,500 rupees per child under section 10 32. But income from the child's own manual work or skill, like a dance prize, is not clubbed. And a disabled child's income is not clubbed.
Now set-off. Business loss can be carried forward for 8 years. Speculation loss for only 4 years. Unabsorbed depreciation has no time limit at all. Remember 8, 4, and forever.
Finally the order. Find residential status, compute each head, club other people's income, set off losses, get gross total income, take chapter 6 A deductions, and you reach total income, then tax.
Trap: the exemption for clubbing of a minor's income is 1,500 rupees per child, not 15,000. And skill income of a minor is never clubbed.`,
  hi: `इस section में तीन ideas हैं: clubbing, set-off, और total income निकालने का order.
Clubbing का मतलब है, आप अपनी income किसी और की जेब में छिपा नहीं सकते। अगर आप spouse को बिना adequate consideration के asset transfer करते हैं, तो उससे होने वाली income वापस आपकी income में जुड़ेगी। अगर spouse को ऐसी concern से salary मिलती है जिसमें आपका substantial interest है, यानी 20 percent या ज़्यादा, तो वह salary आपके साथ club होगी, जब तक spouse के पास उस job के लिए technical या professional qualification न हो। December 2023 का सवाल देखिए। Mr X के पास 26 percent है, Mrs X वहाँ 20 हज़ार महीना कमाती हैं। Standard deduction के बाद उनकी salary Mr X की income में club होगी।
Minor child की income उस parent के साथ club होती है जिसकी income ज़्यादा है। Parent को section 10 32 के तहत हर बच्चे के लिए 1,500 रुपये की exemption मिलती है। लेकिन बच्चे की अपनी manual work या skill से हुई income, जैसे dance का prize, club नहीं होती। और disabled child की income भी club नहीं होती।
अब set-off. Business loss 8 साल तक carry forward होता है। Speculation loss सिर्फ 4 साल। Unabsorbed depreciation की कोई time limit नहीं। याद रखिए 8, 4, और हमेशा।
आखिर में order. Residential status, हर head की income, दूसरों की income का clubbing, losses का set-off, फिर gross total income, फिर chapter 6 A deductions, और total income, फिर tax.
Trap: minor की income के clubbing पर exemption 1,500 रुपये प्रति बच्चा है, 15,000 नहीं। और minor की skill वाली income कभी club नहीं होती।`
});

X('p2u10:4', {
  ex: [
    ['TDS on your FD', 'Concept: TDS u/s 194A. Situation: Mrs Deshpande, 58, earns ₹70,000 interest on bank FDs in FY 2025-26. Since it crosses the ₹50,000 threshold for non-senior depositors, the bank deducts 10%, i.e., ₹7,000, and it shows in her Form 26AS/AIS. It shows that TDS is only an advance collection; she claims credit for it in her return.'],
    ['Advance tax for a freelancer', 'Concept: Sec 208 and 211. Situation: Kunal, a freelance designer, expects tax of ₹1,20,000 for FY 2025-26 after TDS. Since it is ₹10,000 or more, he pays advance tax: 15% by 15 June, 45% by 15 September, 75% by 15 December and 100% by 15 March. If he opts for 44ADA, he may pay the whole amount by 15 March. It shows "pay as you earn".'],
    ['TCS on a new car', 'Concept: TCS u/s 206C(1F). Situation: Ritu buys a car for ₹12 lakh. Because the value exceeds ₹10 lakh, the dealer collects 1% TCS (₹12,000) and deposits it against her PAN. She can claim it as tax paid in her return. It shows TCS is collected by the seller from the buyer.']
  ],
  w: [
    ['TDS', 'Tax Deducted at Source: the payer cuts tax before paying you and deposits it with the government.'],
    ['TCS', 'Tax Collected at Source: the seller collects tax from the buyer along with the price.'],
    ['Form 16 / 16A', 'TDS certificates: 16 for salary (annual), 16A for non-salary payments (quarterly).'],
    ['Form 26AS / AIS', 'Online statements showing tax deducted, collected and paid against your PAN, and reported transactions.'],
    ['Advance tax', 'Tax paid in instalments during the year itself when liability is ₹10,000 or more.'],
    ['Updated return', 'Return u/s 139(8A) to report missed income later, by paying additional tax.'],
    ['E-filing', 'Filing the income-tax return online on the department\'s portal and verifying it.'],
    ['Threshold', 'The minimum payment amount above which TDS/TCS applies.']
  ],
  en: `TDS and TCS are the government's way of collecting tax early and keeping a trail. TDS means tax deducted at source. The person paying you cuts a small part and deposits it against your PAN. TCS means tax collected at source. Here the seller collects extra from the buyer.
Some classic rates. Dividend, section 194, 10 percent. Interest other than on securities, section 194A, 10 percent. Lottery and horse race winnings, 194B and 194BB, 30 percent. Contractors under 194C, 1 percent for individuals and HUF, 2 percent for others. Rent under 194-I, 2 percent for plant and machinery, 10 percent for land and building. Professional fees under 194J, 10 percent, but technical services and call centres only 2 percent.
TDS certificates. Form 16 is for salary and is issued yearly. Form 16A is for other payments and is quarterly. 16B is for sale of property, and 16C is for rent paid by individuals.
TCS under section 206C covers liquor, timber, tendu leaves, scrap, minerals like coal and iron ore, and motor vehicles above 10 lakh rupees at 1 percent.
Advance tax runs from section 207 to 211. A trick: liability, condition, computation, payment, instalments. You pay if tax is 10 thousand rupees or more.
The updated return under section 139 8A can now be filed within 48 months from the end of the assessment year, after Finance Act 2025. E-filing steps: register, select form, fill and upload, verify.
Trap: Form 16 is annual and 16A is quarterly. And for 194J, technical fees are 2 percent while professional fees are 10 percent. Don't swap them.`,
  hi: `TDS और TCS से government tax जल्दी collect करती है और हर transaction का record बनता है। TDS यानी tax deducted at source. जो आपको payment कर रहा है, वह छोटा हिस्सा काटकर आपके PAN पर जमा करता है। TCS यानी tax collected at source. यहाँ seller buyer से extra लेकर जमा करता है।
कुछ classic rates. Dividend, section 194, 10 percent. Securities के अलावा interest, section 194A, 10 percent. Lottery और horse race की winnings, 194B और 194BB, 30 percent. Contractors, 194C, individual और HUF के लिए 1 percent, बाकी के लिए 2 percent. Rent, 194-I, plant and machinery पर 2 percent, land and building पर 10 percent. Professional fees, 194J, 10 percent, लेकिन technical services और call centre सिर्फ 2 percent.
TDS certificates. Form 16 salary के लिए, साल में एक बार। Form 16A बाकी payments के लिए, quarterly. 16B property sale के लिए, और 16C individuals द्वारा दिए गए rent के लिए।
Section 206C का TCS liquor, timber, tendu leaves, scrap, coal और iron ore जैसे minerals, और 10 लाख रुपये से ज़्यादा की motor vehicle पर 1 percent लगता है।
Advance tax section 207 से 211 तक है। Trick: liability, condition, computation, payment, instalments. Tax 10 हज़ार रुपये या ज़्यादा हो तो देना होगा।
Section 139 8A का updated return, Finance Act 2025 के बाद, assessment year खत्म होने से 48 महीने तक file हो सकता है। E-filing steps: register, form select, fill और upload, फिर verify.
Trap: Form 16 annual है और 16A quarterly. और 194J में technical fees 2 percent और professional fees 10 percent. इन्हें उल्टा मत कीजिए।`
});

X('p2u10:5', {
  ex: [
    ['Planning vs evasion at home', 'Concept: planning, avoidance, evasion. Situation: Arjun invests ₹1.5 lakh in PPF to claim 80C (planning). His friend splits a flat purchase through a loophole-based structure with no real business purpose (avoidance, now hit by GAAR). Another friend runs a shop and does not record cash sales (evasion: illegal). It shows the line between smart, aggressive and criminal.'],
    ['Own or lease a delivery van', 'Concept: tax considerations in own-or-lease. Situation: a Pune bakery can buy a ₹10 lakh van (claim 15% depreciation plus interest) or lease it for ₹2.5 lakh a year (whole rent deductible). It should compare the present value of after-tax cash outflows of both, not just the price. It shows tax shields change the cheaper option.'],
    ['Shut down or continue', 'Concept: shut-down decision. Situation: a company has a loss-making textile unit and a profitable software unit. Keeping the textile unit running lets its loss and depreciation be set off against software profits, saving tax. It shows why tax planning looks at the whole entity.']
  ],
  w: [
    ['Tax planning', 'Arranging affairs within the letter and spirit of law to reduce tax.'],
    ['Tax avoidance', 'Reducing tax by using loopholes; legal in form but against the intention of law.'],
    ['Tax evasion', 'Illegal non-payment of tax by concealing income or falsifying accounts.'],
    ['GAAR', 'General Anti-Avoidance Rule (Ch. X-A): lets the department ignore arrangements made mainly to avoid tax.'],
    ['Tax shield', 'Tax saved because an expense (depreciation, interest, lease rent) is deductible.'],
    ['MAT', 'Minimum Alternate Tax u/s 115JB: 15% of book profit for companies under the old regime.'],
    ['Book profit', 'Net profit as per the company\'s P&L, adjusted as per Sec 115JB.'],
    ['DDT', 'Dividend Distribution Tax: tax paid by companies on dividends, abolished from 1 April 2020.']
  ],
  en: `Corporate tax planning is about making business decisions with tax in mind, legally. First, separate three words. Tax planning is fully legal and follows the spirit of the law, like claiming section 80C or choosing a lower-tax location. Tax avoidance uses loopholes. It is legal in form but against the intention of the law, and today GAAR can strike it down. UGC quotes the phrase, the art of dodging tax without breaking the law. That is avoidance. Tax evasion is illegal. It means hiding income or making false accounts after the liability has arisen, and it brings penalty and prosecution.
Now the managerial decisions. Make or buy, own or lease, repair or replace, shut down or continue. In each, compare after-tax cash costs. If you own an asset, you get depreciation and interest as a tax shield. If you lease, the whole lease rent is deductible. In a shut down decision, remember that business loss and unabsorbed depreciation can be set off against other profits, so a loss-making unit may be worth keeping. Also, some deductions like 33AB may be withdrawn on discontinuance.
Company rates in brief. Under section 115BAA, a domestic company pays 22 percent, plus 10 percent surcharge and 4 percent cess, about 25.17 percent effective, with no MAT. Section 115BAB gave 15 percent for new manufacturing companies, but that window has closed. Companies on the old regime pay MAT at 15 percent of book profit.
Trap: tax avoidance is not evasion. Avoidance is legal, evasion is illegal. And dividends are now taxed in the hands of shareholders, not as DDT.`,
  hi: `Corporate tax planning का मतलब है business decisions लेते समय tax को ध्यान में रखना, पूरी तरह legally. पहले तीन शब्द अलग कीजिए। Tax planning पूरी तरह legal है और law की spirit के साथ चलता है, जैसे section 80C claim करना। Tax avoidance loopholes का use करता है। Form में legal है लेकिन law की intention के खिलाफ, और आज GAAR इसे रोक सकता है। UGC एक line quote करता है, the art of dodging tax without breaking the law. यह avoidance है। Tax evasion illegal है। Liability बनने के बाद income छिपाना या झूठे accounts बनाना, और इसमें penalty और prosecution होता है।
अब managerial decisions. Make or buy, own or lease, repair or replace, shut down or continue. हर एक में after-tax cash cost compare कीजिए। Asset own करेंगे तो depreciation और interest का tax shield मिलेगा। Lease करेंगे तो पूरा lease rent deductible है। Shut down decision में याद रखिए, business loss और unabsorbed depreciation दूसरे profits से set off हो सकते हैं, इसलिए loss वाली unit रखना फायदेमंद हो सकता है। और 33AB जैसे कुछ deductions discontinuance पर withdraw हो सकते हैं।
Company rates संक्षेप में। Section 115BAA में domestic company 22 percent देती है, plus 10 percent surcharge और 4 percent cess, effective लगभग 25.17 percent, और MAT नहीं लगता। Section 115BAB में नई manufacturing companies को 15 percent मिलता था, लेकिन वह window अब बंद है। Old regime वाली companies पर book profit का 15 percent MAT लगता है।
Trap: tax avoidance, evasion नहीं है। Avoidance legal, evasion illegal. और dividend पर अब shareholder के हाथ में tax लगता है, DDT नहीं।`
});

X('p2u10:6', {
  ex: [
    ['Salary taxed in two countries', 'Concept: DTAA relief u/s 90. Situation: Vikram, a resident of India, works 3 months in the US and US tax is withheld on that salary. Since India and the US have a DTAA, he claims credit for the US tax in his Indian return (filing Form 67). It shows how double taxation is avoided.'],
    ['No treaty country', 'Concept: unilateral relief u/s 91. Situation: a resident earns ₹4 lakh in a country with no DTAA and pays 25% tax there; the Indian average rate on that income is 18%. Relief = ₹4 lakh × the lower rate (18%) = ₹72,000. It shows relief is at the lower of the two rates.'],
    ['Same shoes, two kinds of GST', 'Concept: IGST vs CGST+SGST. Situation: a Pune trader sells shoes to a buyer in Pune (CGST + SGST) and another to a buyer in Goa (IGST). It shows GST type follows the place of supply, i.e., intra-state or inter-state.']
  ],
  w: [
    ['DTAA', 'Double Taxation Avoidance Agreement: a treaty between two countries to avoid taxing the same income twice.'],
    ['Bilateral relief', 'Relief given under a treaty with another country (Sec 90).'],
    ['Unilateral relief', 'Relief India gives on its own where there is no treaty (Sec 91).'],
    ['Transfer pricing', 'Prices charged between related companies of a group, checked to stop profit shifting.'],
    ['Associated enterprises', 'Companies linked by control, management or capital, as defined in Sec 92A.'],
    ['Arm\'s length price', 'The price unrelated parties would charge each other in an open market (Sec 92F).'],
    ['TNMM', 'Transactional Net Margin Method: compares net profit margin with comparable firms.'],
    ['Cascading effect', '"Tax on tax": tax charged on a price that already includes an earlier tax.'],
    ['Input tax credit', 'Credit of GST paid on purchases, adjusted against GST payable on sales.']
  ],
  en: `International taxation answers one worry. What if the same income is taxed in two countries? India gives two kinds of relief. Under section 90, relief is bilateral, through a Double Taxation Avoidance Agreement with another country. Under section 91, relief is unilateral, when there is no agreement at all. For section 91, three conditions: the person is resident in India, the income accrued outside India, and tax was paid in that foreign country. The relief is calculated at the Indian rate or the foreign rate, whichever is lower. A trap from June 2024: total income above 10 lakh is not a condition. The old ADEN Rules of 1953 also dealt with double taxation relief.
Next, transfer pricing, sections 92 to 92F. When two group companies trade, they may fix a price to push profit into a low-tax country. So the law says use the arm's length price, which section 92F defines as the price between unrelated persons in uncontrolled conditions. Section 92C gives six methods: CUP, resale price, cost plus, profit split, TNMM, and any other method. A trick: C R C P T O.
Finally GST, started on 1 July 2017. It is a destination based tax, so revenue goes to the state where goods are consumed. It removes the cascading effect, meaning tax on tax, through input tax credit. The final consumer bears the burden. Within a state, CGST plus SGST. Between states and on imports, IGST. After GST 2.0 from 22 September 2025, the main slabs are 5 and 18 percent, plus 40 percent on sin and luxury goods.
Trap: section 92C gives methods, section 92F defines arm's length price. And unilateral relief is section 91, not 90.`,
  hi: `International taxation एक चिंता का जवाब देता है। अगर एक ही income पर दो देशों में tax लगे तो? India दो तरह की relief देता है। Section 90 में bilateral relief, दूसरे देश के साथ Double Taxation Avoidance Agreement के ज़रिए। Section 91 में unilateral relief, जब कोई agreement ही नहीं है। Section 91 की तीन conditions: person India का resident हो, income India के बाहर accrue हुई हो, और उस foreign country में tax दिया हो। Relief Indian rate या foreign rate, जो कम हो, उस पर मिलती है। June 2024 का trap: total income 10 लाख से ज़्यादा होना कोई condition नहीं है। पुराने ADEN Rules 1953 भी double taxation relief से जुड़े थे।
अगला, transfer pricing, sections 92 से 92F. जब दो group companies आपस में trade करती हैं, तो वे ऐसा price रख सकती हैं जिससे profit low-tax देश में चला जाए। इसलिए law कहता है arm's length price use करो, जिसे section 92F define करता है, unrelated persons के बीच uncontrolled conditions में price. Section 92C छह methods देता है: CUP, resale price, cost plus, profit split, TNMM, और other method. Trick: C R C P T O.
आखिर में GST, जो 1 July 2017 से शुरू हुआ। यह destination based tax है, यानी revenue उस state को मिलता है जहाँ goods consume होते हैं। Input tax credit से cascading effect, यानी tax on tax, खत्म होता है। Burden final consumer पर पड़ता है। State के अंदर CGST plus SGST, states के बीच और imports पर IGST. 22 September 2025 से GST 2.0 के बाद main slabs 5 और 18 percent हैं, plus sin और luxury goods पर 40 percent.
Trap: section 92C methods देता है, section 92F arm's length price define करता है। और unilateral relief section 91 है, 90 नहीं।`
});

/* ================= NEW SECTIONS (law as of FY 2025-26 / AY 2026-27) ================= */

NEW('p2u10', { h: 'Tax rates and the two regimes (FY 2025-26)', hy: 1, html: `
<div class="box tip"><b>Law used in these notes</b><p>All figures are for <b>FY 2025-26 (AY 2026-27)</b> under the Income-tax Act, 1961 as amended by the <b>Finance Act 2025</b> (capital-gains changes effective from 23 July 2024). Slabs and limits change almost every budget, so always check the year asked in the question.</p></div>
<div class="box trap"><b>New law from 1 April 2026: Income-tax Act, 2025</b><p>Parliament has passed the <b>Income-tax Act, 2025</b>, which replaces the Income-tax Act, 1961 from <b>1 April 2026</b>. It uses a single <b>"tax year"</b> (the financial year in which income is earned) in place of the old pair "previous year / assessment year", and renumbers the sections in simpler language. Income of FY 2025-26 is still computed under the 1961 Act. <b>UGC NET PYQs use the 1961 Act section numbers</b> (80C, 44AD, 115BAC…), so learn those; just know the new Act exists.</p></div>
<p><b>Default regime:</b> Sec 115BAC (new regime) is the default for individuals, HUF, AOP/BOI. A person can opt for the old regime: without business income, choice every year in the return u/s 139(1); with business income, by Form 10-IEA, and can come back to the new regime only once.</p>
<table><tr><th>New regime 115BAC(1A) slab</th><th>Rate</th></tr>
<tr><td>Up to ₹4,00,000</td><td>Nil</td></tr>
<tr><td>₹4,00,001 – 8,00,000</td><td>5%</td></tr>
<tr><td>₹8,00,001 – 12,00,000</td><td>10%</td></tr>
<tr><td>₹12,00,001 – 16,00,000</td><td>15%</td></tr>
<tr><td>₹16,00,001 – 20,00,000</td><td>20%</td></tr>
<tr><td>₹20,00,001 – 24,00,000</td><td>25%</td></tr>
<tr><td>Above ₹24,00,000</td><td>30%</td></tr></table>
<p class="small">Same slabs for all ages under the new regime. Tax on exactly ₹24 lakh = ₹3,00,000.</p>
<table><tr><th>Old regime slab</th><th>Below 60</th><th>Senior 60–79</th><th>Super-senior 80+</th></tr>
<tr><td>Up to ₹2,50,000</td><td>Nil</td><td>Nil</td><td>Nil</td></tr>
<tr><td>₹2,50,001 – 3,00,000</td><td>5%</td><td>Nil</td><td>Nil</td></tr>
<tr><td>₹3,00,001 – 5,00,000</td><td>5%</td><td>5%</td><td>Nil</td></tr>
<tr><td>₹5,00,001 – 10,00,000</td><td>20%</td><td>20%</td><td>20%</td></tr>
<tr><td>Above ₹10,00,000</td><td>30%</td><td>30%</td><td>30%</td></tr></table>
<p class="small">Senior/super-senior slabs are for <b>resident</b> individuals only. Tax on ₹10 lakh: ₹1,12,500 / ₹1,10,000 / ₹1,00,000.</p>
<div class="mini-grid">
<div><b>Rebate u/s 87A</b>Resident individual only. New regime: total income ≤ ₹12 lakh → rebate up to ₹60,000 (so nil tax), with marginal relief just above ₹12 lakh. Old regime: total income ≤ ₹5 lakh → rebate up to ₹12,500. Under the new regime (Finance Act 2025) it is not available against tax on special-rate income (e.g., capital gains u/s 111A/112A).</div>
<div><b>Standard deduction 16(ia)</b>Salary/pension: ₹75,000 (new) / ₹50,000 (old). Family pension 57(iia): ₹25,000 (new) / ₹15,000 (old).</div>
<div><b>Surcharge (individuals)</b>Income > ₹50 lakh: 10%; > ₹1 crore: 15%; > ₹2 crore: 25%; > ₹5 crore: 37% (old regime only; capped at 25% in new regime). On 111A, 112, 112A gains and dividend: max 15%.</div>
<div><b>Cess</b>Health & Education Cess 4% on (tax + surcharge), for all assessees.</div>
<div><b>Marginal relief</b>When income just crosses a surcharge threshold, the extra tax + surcharge cannot exceed the extra income above the threshold.</div>
<div><b>AMT 115JC</b>Non-corporate assessees claiming profit-linked deductions (e.g., 80-IA, 10AA, 35AD): tax at least 18.5% of adjusted total income (+ surcharge, cess) if adjusted total income > ₹20 lakh (individual/HUF/AOP/BOI). Not for those in 115BAC. Credit u/s 115JD carried forward 15 years.</div>
</div>
<p><b>What you lose in the new regime:</b> HRA, LTA, children/hostel allowance exemptions, professional tax and entertainment deduction, interest on self-occupied house u/s 24(b), set-off of house-property loss against other heads, and almost all Chapter VI-A deductions (80C, 80D, 80G…). <b>Still allowed:</b> standard deduction, 80CCD(2) employer NPS (up to 14% of salary), 80CCH (Agnipath), 80JJAA, interest on let-out property, family-pension deduction.</p>
<table><tr><th>Entity</th><th>Rate (FY 2025-26)</th><th>Surcharge</th><th>Notes</th></tr>
<tr><td>Firm / LLP</td><td>30%</td><td>12% if income > ₹1 cr</td><td>AMT 115JC may apply</td></tr>
<tr><td>Domestic co. (normal)</td><td>25% if turnover in FY 2023-24 ≤ ₹400 cr; else 30%</td><td>7% (>₹1 cr), 12% (>₹10 cr)</td><td>MAT 115JB 15% of book profit</td></tr>
<tr><td>Domestic co. 115BAA</td><td>22%</td><td>10% flat</td><td>Effective 25.168%; no MAT; no specified deductions</td></tr>
<tr><td>Domestic co. 115BAB</td><td>15%</td><td>10% flat</td><td>New manufacturing cos. that began production by 31 Mar 2024 (window closed); effective 17.16%</td></tr>
<tr><td>Foreign company</td><td>35%</td><td>2% (>₹1 cr), 5% (>₹10 cr)</td><td>Cut from 40% from FY 2024-25</td></tr></table>
<div class="box ex"><b>Worked example 1: Riya, Pune, both regimes</b><p>Riya (32, resident) has gross salary ₹15,00,000 incl. HRA. Old-regime items: HRA exempt ₹1,20,000, professional tax ₹2,500, 80C ₹1,50,000, 80D ₹25,000, 80CCD(1B) ₹50,000.</p>
<table><tr><th>Item</th><th>Old regime</th><th>New regime</th></tr>
<tr><td>Gross salary</td><td>15,00,000</td><td>15,00,000</td></tr>
<tr><td>Less HRA exempt</td><td>(1,20,000)</td><td>—</td></tr>
<tr><td>Less std. deduction / PT</td><td>(50,000) + (2,500)</td><td>(75,000)</td></tr>
<tr><td>Salary income = GTI</td><td>13,27,500</td><td>14,25,000</td></tr>
<tr><td>Less Ch. VI-A</td><td>(2,25,000)</td><td>—</td></tr>
<tr><td>Total income</td><td>11,02,500</td><td>14,25,000</td></tr>
<tr><td>Tax on slabs</td><td>12,500 + 1,00,000 + 30,750 = 1,43,250</td><td>20,000 + 40,000 + 33,750 = 93,750</td></tr>
<tr><td>Add cess 4%</td><td>5,730</td><td>3,750</td></tr>
<tr><td><b>Tax payable</b></td><td><b>1,48,980</b></td><td><b>97,500</b></td></tr></table>
<p>New regime saves ₹51,480 for Riya. (Old: 30% × 1,02,500 = 30,750. New: 15% × 2,25,000 = 33,750.)</p></div>
<div class="box ex"><b>Worked example 2: rebate and marginal relief</b><p>(a) Salary ₹12,75,000 → less ₹75,000 = total income ₹12,00,000 → tax ₹60,000 → rebate 87A ₹60,000 → <b>nil</b>.<br>(b) Total income ₹12,10,000 (new regime): slab tax = 60,000 + 15% × 10,000 = ₹61,500. Income above ₹12 lakh is only ₹10,000, so marginal relief limits tax to ₹10,000 + cess ₹400 = <b>₹10,400</b>.<br>(c) Surcharge relief: total income ₹50,10,000 (new regime). Tax = 3,00,000 + 30% × 26,10,000 = ₹10,83,000; with 10% surcharge ₹11,91,300. Tax on ₹50 lakh = ₹10,80,000, so maximum allowed = 10,80,000 + 10,000 = ₹10,90,000. Marginal relief = ₹1,01,300; tax + cess = 10,90,000 × 1.04 = <b>₹11,33,600</b>.</p></div>
<div class="box pyq"><b>PYQ pattern</b><p>Cess rate (4% on income tax plus surcharge), standard deduction under 115BAC (₹75,000 or salary, whichever is lower), rebate and senior-citizen limits are asked directly. Read whether the question says old or new regime.</p></div>
` }, {
  ex: [
    ['Salaried in Pune pays zero', 'Concept: new-regime rebate. Situation: Omkar earns a salary of ₹12,75,000 in FY 2025-26. After the ₹75,000 standard deduction his total income is ₹12,00,000; slab tax ₹60,000 is fully wiped out by the 87A rebate. It shows why "₹12.75 lakh salary, no tax" is true only for salaried people in the new regime.'],
    ['Retired father, old regime', 'Concept: senior-citizen slabs. Situation: Mr Patil (65) has only interest and rent, giving gross total income of ₹9,00,000, and ₹2,00,000 of deductions (80C, 80D, 80TTB), so total income is ₹7,00,000 in the old regime. Tax = 5% of 2 lakh (₹10,000) + 20% of 2 lakh (₹40,000) = ₹50,000 + cess. In the new regime he gets no deductions, but total income ₹9,00,000 is under ₹12 lakh, so tax is nil after the 87A rebate. It shows the regime choice can flip the answer.'],
    ['Company choosing 115BAA', 'Concept: concessional corporate rate. Situation: a Pune auto-parts company with big profits but no special deductions opts for 115BAA: 22% + 10% surcharge + 4% cess = 25.168%, and no MAT. A company that still has big 80-IA benefits may stay in the normal regime. It shows that the lower rate comes at the cost of giving up incentives.']
  ],
  w: [
    ['Slab', 'A band of income taxed at one rate; each part of income is taxed at its own band\'s rate.'],
    ['Regime', 'A set of tax rules; new regime (115BAC) has lower rates but few deductions.'],
    ['Rebate (87A)', 'An amount reduced from tax itself (not from income) for resident individuals with low total income.'],
    ['Surcharge', 'An extra tax calculated as a percentage of income tax for high incomes.'],
    ['Marginal relief', 'Relief that stops tax rising by more than the extra income when you just cross a limit.'],
    ['AMT', 'Alternate Minimum Tax for non-corporate assessees claiming profit-linked deductions (115JC).'],
    ['Effective rate', 'The final overall rate after adding surcharge and cess to the base rate.'],
    ['Tax year', 'The single year concept under the Income-tax Act 2025 that replaces PY/AY from 1 April 2026.'],
    ['Opt out', 'Choosing the old regime instead of the default new regime.']
  ],
  en: `Let's talk about tax rates, the part every taxpayer feels in the pocket. For financial year 2025 to 26, the new regime under section 115BAC is the default. Its slabs are easy to remember, in jumps of 4 lakh. Up to 4 lakh, nil. Then 5 percent, 10, 15, 20, 25 percent, and above 24 lakh, 30 percent. So the tax on exactly 24 lakh is 3 lakh rupees.
The old regime still exists if you opt out. Up to 2.5 lakh nil, then 5 percent up to 5 lakh, 20 percent up to 10 lakh, and 30 percent above. Resident senior citizens, 60 years or more, get 3 lakh free, and super seniors, 80 or more, get 5 lakh free.
Now the magic number. Under the new regime, if total income is up to 12 lakh, rebate under section 87A wipes out tax up to 60 thousand rupees. Add the 75 thousand standard deduction, and a salaried person earning 12.75 lakh pays zero. In the old regime the rebate is only up to 12,500 rupees for income up to 5 lakh.
Then surcharge, an extra tax on tax for rich people. 10 percent above 50 lakh, 15 percent above 1 crore, 25 percent above 2 crore, and 37 percent above 5 crore in the old regime only. On top of everything comes 4 percent cess. Marginal relief makes sure that crossing a limit by a small amount does not hurt more than the extra income.
For businesses: firms and LLPs pay 30 percent. Companies can choose 22 percent under section 115BAA. Foreign companies pay 35 percent.
One more thing. A brand new Income-tax Act 2025 starts from 1 April 2026 with a tax year concept. But your exam questions use the 1961 section numbers.
Trap: rebate reduces tax, not income. And the new regime denies 80C, HRA and home-loan interest on a self-occupied house.`,
  hi: `चलिए tax rates की बात करते हैं, जो हर taxpayer अपनी जेब में महसूस करता है। Financial year 2025-26 के लिए section 115BAC का new regime default है। इसके slabs याद रखना आसान है, 4-4 लाख के jumps में। 4 लाख तक nil. फिर 5 percent, 10, 15, 20, 25 percent, और 24 लाख से ऊपर 30 percent. यानी ठीक 24 लाख पर tax 3 लाख रुपये।
अगर आप opt out करें तो old regime भी है। ढाई लाख तक nil, फिर 5 लाख तक 5 percent, 10 लाख तक 20 percent, और उससे ऊपर 30 percent. Resident senior citizen, यानी 60 साल या ज़्यादा, को 3 लाख तक छूट, और super senior, 80 या ज़्यादा, को 5 लाख तक।
अब magic number. New regime में अगर total income 12 लाख तक है, तो section 87A का rebate 60 हज़ार रुपये तक का tax खत्म कर देता है। 75 हज़ार का standard deduction जोड़िए, तो 12.75 लाख कमाने वाला salaried person zero tax देता है। Old regime में rebate सिर्फ 12,500 रुपये तक, 5 लाख तक की income पर।
फिर surcharge, अमीरों के tax पर extra tax. 50 लाख से ऊपर 10 percent, 1 crore से ऊपर 15 percent, 2 crore से ऊपर 25 percent, और 5 crore से ऊपर 37 percent, सिर्फ old regime में। सबसे ऊपर 4 percent cess. Marginal relief ensure करता है कि limit थोड़ी सी cross करने पर extra income से ज़्यादा tax न लगे।
Business के लिए: firms और LLP 30 percent देते हैं। Companies section 115BAA में 22 percent चुन सकती हैं। Foreign companies 35 percent देती हैं।
एक और बात। 1 April 2026 से नया Income-tax Act 2025 शुरू होता है, tax year concept के साथ। लेकिन exam के सवाल 1961 के section numbers use करते हैं।
Trap: rebate tax को कम करता है, income को नहीं। और new regime में 80C, HRA और self-occupied house के home loan interest का benefit नहीं मिलता।`
});

NEW('p2u10', { h: 'Exempt incomes (Sec 10) and agricultural income', hy: 1, html: `
<p>Exempt income is not included in total income at all (Chapter III, Sec 10). Expenses incurred to earn it are disallowed (Sec 14A).</p>
<table><tr><th>Clause</th><th>Exempt income</th><th>Key condition / limit</th></tr>
<tr><td>10(1)</td><td>Agricultural income</td><td>Land in India; used for rate (partial integration)</td></tr>
<tr><td>10(2)</td><td>Share from HUF income</td><td>Member of the HUF</td></tr>
<tr><td>10(2A)</td><td>Partner's share of firm's profit</td><td>Firm is taxed; share exempt (salary/interest from firm is taxable)</td></tr>
<tr><td>10(5)</td><td>Leave Travel Concession</td><td>Travel in India; 2 journeys in a block of 4 calendar years; old regime</td></tr>
<tr><td>10(10)</td><td>Gratuity</td><td>Govt fully; others up to ₹20 lakh by formula</td></tr>
<tr><td>10(10A)</td><td>Commuted pension</td><td>Govt fully; others 1/3 or 1/2 of full value</td></tr>
<tr><td>10(10AA)</td><td>Leave encashment on retirement</td><td>Govt fully; others up to ₹25 lakh</td></tr>
<tr><td>10(10B)</td><td>Retrenchment compensation</td><td>Up to ₹5 lakh</td></tr>
<tr><td>10(10C)</td><td>VRS compensation</td><td>Up to ₹5 lakh</td></tr>
<tr><td>10(10D)</td><td>Life insurance maturity</td><td>Premium ≤ 10% of sum assured (policies from 1-4-2012); not if annual premium > ₹5 lakh (non-ULIP issued from 1-4-2023) or > ₹2.5 lakh (ULIP from 1-2-2021); death claims always exempt</td></tr>
<tr><td>10(11), 10(12)</td><td>PPF / recognised PF</td><td>Interest on employee PF contribution above ₹2.5 lakh (₹5 lakh if no employer contribution) a year is taxable</td></tr>
<tr><td>10(13A)</td><td>House rent allowance</td><td>Least-of formula; old regime</td></tr>
<tr><td>10(14)</td><td>Special allowances</td><td>Children education ₹100 pm and hostel ₹300 pm per child (max 2); old regime</td></tr>
<tr><td>10(32)</td><td>Minor's clubbed income</td><td>₹1,500 per child</td></tr>
<tr><td>10(37)</td><td>Compensation on compulsory acquisition of urban agricultural land</td><td>Individual/HUF; land used for agriculture 2 years before</td></tr></table>
<p class="small">Dividends from Indian companies are no longer exempt (old 10(34) ended with DDT from AY 2021-22). Compensation received on account of a disaster is fully exempt.</p>
<h4>Agricultural income, Sec 2(1A)</h4>
<div class="vs"><div><h4>Agricultural income</h4><p class="small">Rent/revenue from agricultural land in India; income from cultivation and from processes that make the produce fit for market (e.g., threshing, drying of own crop); income from a farmhouse on or near the land; income from saplings/seedlings grown in a nursery.</p></div><div><h4>Not agricultural income</h4><p class="small">Income from land outside India; dairy, poultry, fishery, bee-keeping; income from a sugar mill or processed products (tea is split: 60% agricultural, 40% business, Rule 8); dividend from a company doing agriculture; interest on a loan to a farmer; income from grass, trees or bamboo that grow spontaneously without any basic operation on land (case law).</p></div></div>
<div class="box trick"><b>Partial integration: when does it apply?</b><p>Individual, HUF, AOP/BOI, artificial juridical person, when <b>(i) agricultural income > ₹5,000</b> AND <b>(ii) non-agricultural income > basic exemption limit</b> (₹4 lakh new regime; ₹2.5/3/5 lakh old regime).</p></div>
<div class="flow"><div>Step 1<small>Tax on (non-agri + agri) income</small></div><div>Step 2<small>Tax on (agri + basic exemption limit)</small></div><div>Step 3<small>Step 1 − Step 2</small></div><div>Step 4<small>Less 87A rebate (on total income), add surcharge, cess</small></div></div>
<div class="box ex"><b>Worked example: Ramesh, farmer-trader, age 45</b><p>Non-agricultural (shop) income ₹6,00,000; agricultural income ₹2,00,000.</p>
<table><tr><th>Step</th><th>Old regime</th><th>New regime</th></tr>
<tr><td>1. Tax on 8,00,000</td><td>12,500 + 60,000 = 72,500</td><td>20,000 + 0 = 20,000</td></tr>
<tr><td>2. Tax on 2,00,000 + exemption limit</td><td>on 4,50,000 = 10,000</td><td>on 6,00,000 = 10,000</td></tr>
<tr><td>3. Difference</td><td>62,500</td><td>10,000</td></tr>
<tr><td>4. Rebate 87A (total income 6 lakh)</td><td>Not available (> ₹5 lakh)</td><td>(10,000)</td></tr>
<tr><td>Tax + cess 4%</td><td><b>65,000</b></td><td><b>Nil</b></td></tr></table>
<p>Agricultural income itself is never taxed; it only pushes the shop income into a higher slab. Rebate is tested on total income (₹6 lakh), which excludes agricultural income.</p></div>
<div class="box pyq"><b>PYQ (Dec 2025)</b><p>Resident, 60, agricultural ₹5,00,000 + non-agricultural ₹3,80,000 (AY 2025-26): under the new regime the tax difference is ₹8,000, and since total income ₹3,80,000 qualifies for the 87A rebate, tax is <b>Nil</b>.</p></div>
` }, {
  ex: [
    ['Farmer\'s son with a job', 'Concept: partial integration. Situation: Ganesh works in Pune for ₹9,50,000 salary and the family\'s grape farm in Nashik gives him ₹1,50,000. In the new regime, his salary income after standard deduction (₹8,75,000) is above ₹4 lakh and agricultural income above ₹5,000, so integration applies; but total income ₹8,75,000 is below ₹12 lakh, so the 87A rebate still makes tax nil. It shows integration matters mainly once income is above the rebate limit.'],
    ['Dairy is not farming', 'Concept: meaning of agricultural income. Situation: Sunita sells milk from her cows and also sells wheat she grew. Wheat income is agricultural (exempt); milk income is business income (taxable), because dairy is not "cultivation of land". It shows the test is the basic operation on land.'],
    ['Partner\'s share', 'Concept: Sec 10(2A). Situation: Kiran gets ₹4 lakh as share of profit from her CA firm and ₹2 lakh as salary from the same firm. The ₹4 lakh share is exempt (the firm already paid tax), but the ₹2 lakh salary/remuneration is taxable as business income in her hands. It shows why share and remuneration are treated differently.']
  ],
  w: [
    ['Exempt income', 'Income that is not included in total income at all.'],
    ['Partial integration', 'Method of adding agricultural income only to find the tax rate on non-agricultural income.'],
    ['Basic exemption limit', 'Income up to which no tax is payable (₹4 lakh new regime; ₹2.5 lakh old regime below 60).'],
    ['Sec 14A', 'Rule that disallows expenses incurred to earn exempt income.'],
    ['Commuted pension', 'A lump sum taken in exchange for giving up part of future monthly pension.'],
    ['Retrenchment', 'Termination of a worker by the employer for reasons other than punishment.'],
    ['VRS', 'Voluntary Retirement Scheme: an employer\'s offer to leave early for compensation.'],
    ['Sum assured', 'The guaranteed amount payable under a life insurance policy.'],
    ['Rule 8', 'Rule splitting income from growing and manufacturing tea: 40% business, 60% agricultural.']
  ],
  en: `Some income is simply not counted. That is exempt income under section 10. The biggest one for India is agricultural income under section 10 one. Rent or revenue from agricultural land in India, income from growing crops, and from the basic processes that make the crop ready for market, like drying and threshing, are all agricultural income. But dairy, poultry, fishery and bee keeping are not, because they are not cultivation of land. And land must be in India.
Other famous exemptions. A member's share from HUF income, 10 two. A partner's share of profit from the firm, 10 two A, because the firm has already paid tax. Gratuity, commuted pension and leave encashment for government employees are fully exempt, and for others up to limits. VRS and retrenchment compensation up to 5 lakh rupees each. Life insurance maturity under 10 10D with premium conditions. PPF interest is fully exempt.
Now partial integration. Agricultural income is exempt, but the government does not want a rich farmer-trader to enjoy lower slabs on his shop income. So two conditions: agricultural income above 5,000 rupees, and non-agricultural income above the basic exemption limit. Then do three steps. Step one, tax on both incomes added together. Step two, tax on agricultural income plus the exemption limit. Step three, subtract. Simple.
Example. Shop income 6 lakh, farm income 2 lakh, old regime. Tax on 8 lakh is 72,500. Tax on 4.5 lakh is 10,000. Difference 62,500, plus cess, 65,000. In the new regime the difference is only 10,000 and the rebate makes it zero.
Trap: dividend is no longer exempt, and tea income is split 60 percent agricultural and 40 percent business.`,
  hi: `कुछ income गिनी ही नहीं जाती। वह है section 10 की exempt income. India के लिए सबसे बड़ी है section 10 one की agricultural income. India की agricultural land से rent या revenue, फसल उगाने से income, और drying, threshing जैसे basic processes जो फसल को market के लायक बनाते हैं, ये सब agricultural income हैं। लेकिन dairy, poultry, fishery और bee keeping नहीं, क्योंकि ये land की cultivation नहीं हैं। और land India में होनी चाहिए।
दूसरी famous exemptions. HUF की income से member का share, 10 two. Firm से partner का profit share, 10 two A, क्योंकि firm पहले ही tax दे चुकी है। Government employees के लिए gratuity, commuted pension और leave encashment पूरी तरह exempt, बाकी के लिए limits तक। VRS और retrenchment compensation 5-5 लाख रुपये तक। Life insurance maturity 10 10D में premium conditions के साथ। PPF interest पूरी तरह exempt.
अब partial integration. Agricultural income exempt है, लेकिन government नहीं चाहती कि अमीर farmer-trader अपनी shop income पर कम slab का फायदा ले। इसलिए दो conditions: agricultural income 5,000 रुपये से ज़्यादा, और non-agricultural income basic exemption limit से ज़्यादा। फिर तीन steps. Step one, दोनों incomes जोड़कर tax. Step two, agricultural income plus exemption limit पर tax. Step three, घटा दीजिए।
Example. Shop income 6 लाख, farm income 2 लाख, old regime. 8 लाख पर tax 72,500. साढ़े 4 लाख पर tax 10,000. Difference 62,500, cess के साथ 65,000. New regime में difference सिर्फ 10,000 और rebate से zero.
Trap: dividend अब exempt नहीं है, और tea income 60 percent agricultural और 40 percent business में split होती है।`
});

NEW('p2u10', { h: 'Salaries in depth: allowances, retirement benefits, perquisites', hy: 1, html: `
<p><b>Charge (Sec 15):</b> salary is taxed on due or receipt basis, whichever is earlier. An employer–employee relationship is essential. <b>Salary (Sec 17(1))</b> includes wages, pension, gratuity, fees, commission, perquisites, leave encashment, advance salary, employer's contribution to RPF above 12% of salary.</p>
<h4>Allowances (old regime exemptions)</h4>
<div class="formula">HRA exempt u/s 10(13A) = least of: (a) actual HRA received; (b) rent paid − 10% of salary; (c) 50% of salary (Mumbai, Delhi, Kolkata, Chennai) or 40% (other places, incl. Pune)</div>
<p class="small">Salary = basic + DA (if it forms part of retirement benefits) + commission at a fixed % of turnover, for the period of stay in the rented house. Not exempt if the employee lives in his own house or pays no rent. Under the new regime HRA is fully taxable.</p>
<div class="box ex"><b>HRA example</b><p>Basic ₹6,00,000; HRA ₹2,40,000; rent paid in Pune ₹20,000 pm (₹2,40,000). (a) 2,40,000; (b) 2,40,000 − 60,000 = 1,80,000; (c) 40% × 6,00,000 = 2,40,000. <b>Exempt ₹1,80,000; taxable ₹60,000.</b></p></div>
<table><tr><th>Allowance</th><th>Exemption (old regime)</th></tr>
<tr><td>LTA / LTC 10(5)</td><td>Actual fare for travel in India (economy air / AC first-class rail / by shortest route); 2 journeys in a block of 4 calendar years; one unused journey can be carried to the first year of the next block</td></tr>
<tr><td>Children education allowance</td><td>₹100 pm per child, max 2 children</td></tr>
<tr><td>Hostel expenditure allowance</td><td>₹300 pm per child, max 2 children</td></tr>
<tr><td>Entertainment allowance</td><td>Fully added to salary, then deduction u/s 16(ii) only for govt employees</td></tr>
<tr><td>Dearness, city compensatory, overtime, lunch allowance</td><td>Fully taxable</td></tr></table>
<h4>Retirement benefits</h4>
<table><tr><th>Benefit</th><th>Govt employee</th><th>Non-govt employee: exempt = least of</th></tr>
<tr><td>Gratuity, covered by Payment of Gratuity Act 1972</td><td>Fully exempt</td><td>Actual; ₹20 lakh; 15/26 × last drawn salary (basic + DA) × completed years (part above 6 months = full year)</td></tr>
<tr><td>Gratuity, not covered by the Act</td><td>Fully exempt</td><td>Actual; ₹20 lakh; ½ × average salary of 10 months before the month of retirement × completed years (fraction ignored)</td></tr>
<tr><td>Leave encashment on retirement 10(10AA)</td><td>Fully exempt</td><td>Actual; ₹25 lakh; 10 months' average salary; cash value of unavailed leave (max 30 days per completed year)</td></tr>
<tr><td>Commuted pension 10(10A)</td><td>Fully exempt</td><td>If gratuity also received: 1/3 of full commuted value; if not: 1/2</td></tr>
<tr><td>Uncommuted (monthly) pension</td><td>Taxable</td><td>Taxable (standard deduction applies)</td></tr>
<tr><td>VRS 10(10C)</td><td colspan="2">Up to ₹5 lakh (once in a lifetime); if claimed, no relief u/s 89 for that amount</td></tr>
<tr><td>Retrenchment 10(10B)</td><td colspan="2">Least of actual, ₹5 lakh, 15 days' average pay per completed year (or part above 6 months)</td></tr></table>
<p class="small">Leave encashment during service is fully taxable (relief u/s 89 possible). These retirement exemptions (gratuity, commuted pension, leave encashment, VRS) are available in both regimes.</p>
<div class="box ex"><b>Gratuity & pension examples</b><p><b>Gratuity:</b> Mr Sharma (covered by the Act) retires after 25 years 7 months; last basic + DA ₹60,000 pm; receives ₹10,00,000. Formula: 15/26 × 60,000 × 26 = ₹9,00,000. Exempt ₹9,00,000; taxable ₹1,00,000.<br><b>Commuted pension:</b> pension ₹30,000 pm; he commutes 40% and gets ₹12,00,000, so full commuted value = 12,00,000 ÷ 40% = ₹30,00,000. With gratuity: exempt 1/3 = ₹10,00,000, taxable ₹2,00,000. Without gratuity: exempt 1/2 = ₹15,00,000, so the whole ₹12,00,000 is exempt.</p></div>
<h4>Perquisites, Sec 17(2) & Rule 3</h4>
<div class="mini-grid">
<div><b>Rent-free accommodation (non-govt)</b>Owned by employer: 10% of salary (cities with population > 40 lakh, 2011 census), 7.5% (> 15 lakh to 40 lakh), 5% (others). Leased: lower of actual lease rent and 10% of salary. Less rent recovered from employee. Furniture: 10% p.a. of cost or actual hire charges.</div>
<div><b>RFA (govt)</b>Licence fee fixed by the government, less rent recovered.</div>
<div><b>Motor car</b>Used only for office (with records): not a perquisite. Used only for private purposes: actual running cost + 10% p.a. of cost as wear and tear. Mixed use: fixed monthly amounts in Rule 3 by engine size (plus extra for chauffeur).</div>
<div><b>ESOP / sweat equity</b>Perquisite = FMV on date of exercise − amount paid; taxed in year of allotment. On later sale, capital gains with cost = that FMV. Employees of eligible start-ups can defer the tax (to 14 days after the earliest of 48 months from end of AY, sale, or leaving the job).</div>
<div><b>Small exempt perks</b>Interest-free/concessional loans up to ₹2 lakh in aggregate; gifts/vouchers up to ₹5,000 a year; employer's contribution to RPF, NPS and superannuation together up to ₹7.5 lakh (excess is taxable).</div>
<div><b>Movable assets</b>Use of employer's movable assets (other than car, computers etc.): 10% p.a. of actual cost.</div>
</div>
<p><b>Profits in lieu of salary, Sec 17(3):</b> compensation on termination or modification of employment terms, payment from an unrecognised PF or superannuation fund, keyman insurance sums, and lump-sum received before joining or after leaving.</p>
<p><b>Deductions u/s 16:</b> 16(ia) standard deduction ₹75,000 (new) / ₹50,000 (old) or salary if lower; 16(ii) entertainment allowance (govt, old regime) least of ₹5,000, 1/5 of basic, actual; 16(iii) professional tax paid (constitutional max ₹2,500 a year; old regime only).</p>
<div class="box ex"><b>Full salary computation: Amit, Pune, private employer, FY 2025-26</b><p>Basic ₹50,000 pm; DA 10% of basic (part of retirement benefits); bonus ₹50,000; HRA ₹20,000 pm; rent paid ₹22,000 pm; children education allowance ₹150 pm each for 2 children; LTA ₹30,000 (spent ₹24,000 on an eligible trip); professional tax ₹2,500.</p>
<table><tr><th>Item</th><th>Old regime ₹</th><th>New regime ₹</th></tr>
<tr><td>Basic</td><td>6,00,000</td><td>6,00,000</td></tr>
<tr><td>DA</td><td>60,000</td><td>60,000</td></tr>
<tr><td>Bonus</td><td>50,000</td><td>50,000</td></tr>
<tr><td>HRA 2,40,000 − exempt 1,98,000*</td><td>42,000</td><td>2,40,000</td></tr>
<tr><td>CEA 3,600 − exempt 2,400</td><td>1,200</td><td>3,600</td></tr>
<tr><td>LTA 30,000 − exempt 24,000</td><td>6,000</td><td>30,000</td></tr>
<tr><td>Gross salary</td><td>7,59,200</td><td>9,83,600</td></tr>
<tr><td>Less 16(ia)</td><td>(50,000)</td><td>(75,000)</td></tr>
<tr><td>Less 16(iii) professional tax</td><td>(2,500)</td><td>—</td></tr>
<tr><td><b>Income from salary</b></td><td><b>7,06,700</b></td><td><b>9,08,600</b></td></tr></table>
<p>*Salary for HRA = 6,00,000 + 60,000 = 6,60,000. Least of (a) 2,40,000; (b) 2,64,000 − 66,000 = 1,98,000; (c) 40% × 6,60,000 = 2,64,000 → ₹1,98,000. CEA exempt = 100 × 12 × 2 = ₹2,400. In the new regime total income ₹9,08,600 ≤ ₹12 lakh → tax nil after rebate; in the old regime tax before Chapter VI-A would be 12,500 + 20% × 2,06,700 = ₹53,840.</p></div>
` }, {
  ex: [
    ['HRA in a Pune flat', 'Concept: least-of rule. Situation: Pooja (basic ₹6 lakh) gets HRA ₹2.4 lakh and pays ₹20,000 a month rent in Baner. Exempt HRA is the least of ₹2.4 lakh, ₹2.4 lakh − ₹60,000 = ₹1.8 lakh, and 40% of ₹6 lakh = ₹2.4 lakh, so ₹1.8 lakh. If she moves back to her parents\' house and pays no rent, the whole HRA becomes taxable. It shows "rent minus 10% of salary" usually decides the answer.'],
    ['Father\'s retirement cheque', 'Concept: gratuity for a covered employee. Situation: Mr Sharma retires from a Pune factory after 25 years 7 months with last basic + DA of ₹60,000 and gets ₹10 lakh gratuity. Service is rounded to 26 years; 15/26 × 60,000 × 26 = ₹9 lakh is exempt, ₹1 lakh taxable. It shows how the 15/26 formula works (26 working days in a month).'],
    ['ESOP of a tech employee', 'Concept: ESOP perquisite. Situation: Rohit exercises 1,000 ESOPs at ₹100 when the share\'s FMV is ₹600. Perquisite = (600 − 100) × 1,000 = ₹5 lakh, taxed as salary. If he later sells at ₹900, capital gain = (900 − 600) × 1,000 = ₹3 lakh. It shows ESOPs are taxed twice: once as salary, once as capital gain on growth.']
  ],
  w: [
    ['Allowance', 'A fixed cash amount paid by the employer for a specific purpose, e.g., HRA.'],
    ['Perquisite', 'A benefit in kind provided by the employer, e.g., a rent-free house or car.'],
    ['Gratuity', 'A lump sum paid by the employer for long service, usually at retirement.'],
    ['Commutation', 'Converting part of future pension into a lump sum now.'],
    ['Leave encashment', 'Cash paid for earned leave not taken.'],
    ['ESOP', 'Employee Stock Option Plan: right given to employees to buy company shares at a lower price.'],
    ['FMV', 'Fair Market Value: the price an asset would fetch in the open market.'],
    ['Profits in lieu of salary', 'Lump sums linked to employment that are not salary proper, e.g., termination compensation (Sec 17(3)).'],
    ['Professional tax', 'A state tax on employment, maximum ₹2,500 a year, deductible u/s 16(iii) in the old regime.'],
    ['Relief u/s 89', 'Relief when salary arrears or advance push income into a higher slab in one year.']
  ],
  en: `Salary is the head most of us know, but it is full of small rules. First, salary is taxed on due or receipt basis, whichever comes first, and there must be an employer and employee relationship.
Start with HRA, house rent allowance. The exemption is the least of three things. One, actual HRA received. Two, rent paid minus 10 percent of salary. Three, 50 percent of salary in Mumbai, Delhi, Kolkata and Chennai, or 40 percent in other cities, including Pune. Here salary means basic plus DA that counts for retirement. Example: basic 6 lakh, HRA 2.4 lakh, rent 2.4 lakh. Rent minus 10 percent of salary is 1.8 lakh, and that is the exemption. Remember, HRA, LTA and children allowance exemptions exist only in the old regime.
Next, retirement benefits. For government employees, gratuity, leave encashment and commuted pension are fully exempt. For others, gratuity covered by the Gratuity Act uses 15 by 26 times last salary times years, capped at 20 lakh rupees. Not covered uses half of average salary times completed years. Leave encashment is capped at 25 lakh rupees. Commuted pension is one third exempt if you also got gratuity, and half if you did not. VRS and retrenchment, 5 lakh rupees each.
Perquisites are perks in kind. Rent free house, car, ESOPs. For ESOP, the difference between fair market value on exercise and the price paid is salary. Later growth is capital gain.
Finally, section 16 deductions. Standard deduction 75 thousand new, 50 thousand old. Entertainment allowance for government staff only. Professional tax, maximum 2,500 rupees, old regime only.
Trap: in the gratuity formula for covered employees, more than 6 months counts as a full year. For not covered employees, fractions are ignored. Keep 15 by 26 and half separate.`,
  hi: `Salary वह head है जिसे हम सब जानते हैं, लेकिन इसमें छोटे-छोटे rules बहुत हैं। पहला, salary due या receipt basis पर, जो पहले हो, taxable है, और employer-employee relationship ज़रूरी है।
HRA से शुरू करते हैं, house rent allowance. Exemption तीन चीज़ों में से सबसे कम होती है। एक, actual HRA received. दो, rent paid minus salary का 10 percent. तीन, Mumbai, Delhi, Kolkata और Chennai में salary का 50 percent, बाकी cities में, Pune समेत, 40 percent. यहाँ salary मतलब basic plus वह DA जो retirement के लिए गिना जाता है। Example: basic 6 लाख, HRA 2.4 लाख, rent 2.4 लाख. Rent minus salary का 10 percent होता है 1.8 लाख, वही exemption है। याद रखिए, HRA, LTA और children allowance की exemptions सिर्फ old regime में हैं।
अब retirement benefits. Government employees के लिए gratuity, leave encashment और commuted pension पूरी तरह exempt. बाकी के लिए, Gratuity Act में covered हो तो 15 by 26 गुणा last salary गुणा years, 20 लाख रुपये की cap के साथ। Covered नहीं हो तो average salary का आधा गुणा completed years. Leave encashment की cap 25 लाख रुपये। Commuted pension, अगर gratuity भी मिली है तो one third exempt, नहीं मिली तो आधा। VRS और retrenchment, 5-5 लाख रुपये।
Perquisites यानी kind में perks. Rent free house, car, ESOP. ESOP में exercise के दिन की fair market value और दिए गए price का फर्क salary है। बाद की growth capital gain है।
आखिर में section 16 deductions. Standard deduction new में 75 हज़ार, old में 50 हज़ार। Entertainment allowance सिर्फ government staff के लिए। Professional tax, maximum 2,500 रुपये, सिर्फ old regime में।
Trap: covered employees के gratuity formula में 6 महीने से ज़्यादा को पूरा साल गिनते हैं। Not covered में fraction ignore करते हैं। 15 by 26 और half को अलग रखिए।`
});

NEW('p2u10', { h: 'House property in depth', hy: 1, html: `
<p><b>Charge (Sec 22):</b> annual value of a building or land appurtenant to it, owned by the assessee, other than the portion used for his own business or profession. Income is taxed even if the property earns no rent, because the charge is on its <b>potential</b> to earn.</p>
<div class="flow"><div>GAV<small>Sec 23(1)</small></div><div>− Municipal taxes<small>paid by owner in PY</small></div><div>= NAV</div><div>− 30% of NAV<small>Sec 24(a)</small></div><div>− Interest<small>Sec 24(b)</small></div><div>= Income / loss</div></div>
<div class="mini-grid">
<div><b>Expected rent (ER)</b>Higher of municipal value and fair rent, but not above standard rent (Rent Control Act).</div>
<div><b>GAV (let-out)</b>Higher of ER and actual rent received/receivable. If actual rent is lower than ER only because of vacancy, actual rent is taken.</div>
<div><b>Municipal taxes</b>Deducted only if borne and actually paid by the owner during the PY (any year's taxes).</div>
<div><b>Sec 24(a)</b>Flat 30% of NAV, whatever the actual repairs. Nothing else (no insurance, no repairs).</div>
<div><b>Sec 24(b)</b>Interest on loan for purchase, construction, repair or reconstruction, on accrual basis. Let-out: no limit. Processing fees and penal interest are not interest here.</div>
<div><b>Arrears & unrealised rent (25A)</b>Taxed in the year received, after deducting 30%, even if the person no longer owns the property.</div>
</div>
<table><tr><th>Point</th><th>Self-occupied (SOP)</th><th>Let-out (LOP)</th></tr>
<tr><td>Annual value</td><td>Nil, for up to 2 houses used for own residence or which cannot be occupied for any reason (Finance Act 2025 wording)</td><td>GAV − municipal taxes</td></tr>
<tr><td>30% deduction</td><td>Not applicable (NAV nil)</td><td>Yes</td></tr>
<tr><td>Interest 24(b)</td><td>Max ₹2,00,000 (loan on/after 1-4-1999 for purchase/construction completed within 5 years from end of FY of borrowing); else ₹30,000 (repairs, or late completion). Limit is for both SOPs together. Old regime only.</td><td>Actual, no limit (allowed in new regime too)</td></tr>
<tr><td>More than 2 SOPs</td><td colspan="2">Owner chooses any 2 as SOP; others are deemed let-out (taxed on ER)</td></tr></table>
<div class="box trick"><b>Pre-construction interest</b><p>Interest from date of borrowing up to 31 March before the year in which construction/purchase is completed is allowed in <b>5 equal instalments</b> from the year of completion (within the ₹2 lakh limit for SOP). E.g., loan taken 1 June 2022, house completed in FY 2024-25: pre-construction period = 1-6-2022 to 31-3-2024; if interest for it is ₹1,50,000, ₹30,000 a year is allowed for FY 2024-25 to 2028-29, along with that year's actual interest.</p></div>
<div class="box trap"><b>Loss from house property</b><p>Set-off against other heads (e.g., salary) is capped at <b>₹2,00,000</b> a year (Sec 71(3A)); the balance is carried forward <b>8 years</b> against house-property income only (no need to file return on time for this loss). Under the <b>new regime</b>, house-property loss cannot be set off against any other head at all.</p></div>
<div class="mini-grid"><div><b>Co-owners (26)</b>Each co-owner with a definite share is taxed on his share; each gets the full ₹2 lakh SOP interest limit separately.</div><div><b>Deemed owner (27)</b>E.g., transfer to spouse without adequate consideration (not under separation agreement) or to a minor child (not a married daughter); holder of an impartible estate; member of a co-op society; person in possession under part-performance; lease of 12 years or more.</div></div>
<div class="box ex"><b>Worked example: Mr Desai, FY 2025-26 (old regime)</b><p><b>Flat A (let-out, Pune):</b> municipal value ₹3,00,000; fair rent ₹3,60,000; actual rent ₹35,000 pm; municipal tax paid ₹20,000; loan interest ₹3,50,000.<br><b>Flat B (self-occupied):</b> loan for purchase taken 2021; interest ₹2,50,000.</p>
<table><tr><th>Flat A</th><th>₹</th></tr>
<tr><td>ER = higher of 3,00,000 and 3,60,000</td><td>3,60,000</td></tr>
<tr><td>Actual rent 35,000 × 12</td><td>4,20,000</td></tr>
<tr><td>GAV (higher)</td><td>4,20,000</td></tr>
<tr><td>Less municipal tax</td><td>(20,000)</td></tr>
<tr><td>NAV</td><td>4,00,000</td></tr>
<tr><td>Less 24(a) 30%</td><td>(1,20,000)</td></tr>
<tr><td>Less 24(b) interest</td><td>(3,50,000)</td></tr>
<tr><td>Income from Flat A</td><td>(70,000)</td></tr>
<tr><td>Flat B: NAV nil − interest limited to 2,00,000</td><td>(2,00,000)</td></tr>
<tr><td><b>Loss from house property</b></td><td><b>(2,70,000)</b></td></tr></table>
<p>Set off ₹2,00,000 against salary this year; carry forward ₹70,000 for 8 years. Under the new regime: Flat B interest not allowed; Flat A loss ₹70,000 cannot be set off against salary (only carried forward).</p></div>
<div class="box pyq"><b>PYQ (Dec 2024)</b><p>Order of Secs 23 to 27: annual value (23) → deductions (24) → interest not deductible where TDS not deducted (25) → arrears/unrealised rent (25A) → co-owners (26) → deemed owner (27).</p></div>
` }, {
  ex: [
    ['Rented flat in Kothrud', 'Concept: GAV to income. Situation: Mrs Gokhale lets out her flat for ₹25,000 a month (₹3 lakh a year), pays ₹10,000 property tax and has no loan. NAV = ₹2,90,000; 30% = ₹87,000; income = ₹2,03,000. She gets the 30% even if she spent nothing on repairs. It shows the 30% is a flat standard deduction.'],
    ['Home loan on your own flat', 'Concept: SOP interest limit. Situation: Akash lives in his own flat in Hinjewadi and pays ₹2,60,000 interest on his home loan. In the old regime only ₹2,00,000 is allowed, giving a loss of ₹2 lakh which reduces his salary income. In the new regime the interest gives no benefit. It shows why home-loan borrowers often compare regimes carefully.'],
    ['Two brothers own one house', 'Concept: co-ownership u/s 26. Situation: two brothers jointly buy and live in a house, each paying ₹2,00,000 interest on their share of the joint loan. Each can claim up to ₹2 lakh separately (old regime). It shows how co-ownership can double the benefit.']
  ],
  w: [
    ['Annual value', 'The rent a property can reasonably be expected to fetch in a year.'],
    ['Municipal value', 'Value fixed by the municipality for charging property tax.'],
    ['Fair rent', 'The rent a similar property in the same area would fetch.'],
    ['Standard rent', 'Maximum rent allowed under the Rent Control Act.'],
    ['GAV', 'Gross Annual Value: the starting point of house-property income.'],
    ['NAV', 'Net Annual Value: GAV minus municipal taxes paid by the owner.'],
    ['Pre-construction interest', 'Interest for the period before the house is completed; allowed in 5 equal parts.'],
    ['Deemed owner', 'A person treated as owner by law (Sec 27) though not the legal owner.'],
    ['Unrealised rent', 'Rent due from a tenant that could not be recovered.'],
    ['Appurtenant land', 'Land attached to a building, like a compound or garden.']
  ],
  en: `House property income is about the rent a building can earn, whether or not it actually earns it. So the law taxes the potential.
Follow a simple ladder. First, gross annual value. Find expected rent, which is the higher of municipal value and fair rent, but not more than standard rent. Compare it with the actual rent, and take the higher. If the actual rent is lower only because the flat was vacant, take actual rent.
Second, subtract municipal taxes, but only if the owner actually paid them during the year. That gives net annual value.
Third, take a flat 30 percent of net annual value under section 24 a, no bills needed. Fourth, subtract interest on the home loan under section 24 b.
Now, self-occupied versus let-out. For up to two self-occupied houses, the annual value is nil. Interest is capped at 2 lakh rupees in total, if the loan was for buying or building and the work was completed within 5 years. Otherwise the cap is 30 thousand rupees. For a let-out house, the full interest is allowed with no cap.
Interest before construction is finished is called pre-construction interest. It is allowed in five equal parts, starting from the year the house is completed.
And if there is a loss, only 2 lakh rupees can be set off against salary or other heads in a year. The rest is carried forward for 8 years, only against house property income.
In the new regime, there is no interest benefit on a self-occupied house, and house property loss cannot be set off against other heads at all.
Memory trick: G N 30 I. Gross, Net, 30 percent, Interest.
Trap: the 30 percent is on net annual value, not gross. And the 2 lakh limit is per person for all self-occupied houses together, not per house.`,
  hi: `House property की income उस rent की है जो building कमा सकती है, चाहे असल में कमाए या न कमाए। यानी law potential पर tax लगाता है।
एक simple सीढ़ी follow कीजिए। पहले gross annual value. Expected rent निकालिए, जो municipal value और fair rent में से ज़्यादा है, लेकिन standard rent से ज़्यादा नहीं। इसे actual rent से compare कीजिए और ज़्यादा वाला लीजिए। अगर actual rent सिर्फ vacancy की वजह से कम है, तो actual rent लीजिए।
दूसरा, municipal taxes घटाइए, लेकिन तभी जब owner ने साल में असल में pay किए हों। इससे net annual value मिलती है।
तीसरा, section 24 a के तहत net annual value का flat 30 percent, कोई bill नहीं चाहिए। चौथा, section 24 b के तहत home loan का interest घटाइए।
अब self-occupied और let-out. दो self-occupied houses तक annual value nil है। Interest कुल 2 लाख रुपये तक, अगर loan खरीदने या बनाने के लिए था और काम 5 साल में पूरा हुआ। नहीं तो cap 30 हज़ार रुपये। Let-out house में पूरा interest, कोई cap नहीं।
Construction पूरा होने से पहले का interest pre-construction interest कहलाता है। यह पाँच बराबर हिस्सों में मिलता है, completion वाले साल से शुरू।
और अगर loss है, तो साल में सिर्फ 2 लाख रुपये salary या दूसरे heads से set off हो सकते हैं। बाकी 8 साल तक carry forward, सिर्फ house property income के खिलाफ।
New regime में self-occupied house पर interest का benefit नहीं, और house property loss दूसरे heads से set off ही नहीं होता।
Memory trick: G N 30 I. Gross, Net, 30 percent, Interest.
Trap: 30 percent net annual value पर है, gross पर नहीं। और 2 लाख की limit हर person के लिए सभी self-occupied houses मिलाकर है, हर house के लिए नहीं।`
});

NEW('p2u10', { h: 'PGBP in depth: deductions, depreciation, disallowances, presumptive tax', hy: 1, html: `
<p><b>Charge (Sec 28):</b> profits of any business or profession, compensation on termination of agency, export incentives, value of perquisites from business, partner's salary/interest/commission (to the extent allowed to the firm), keyman insurance sums, etc. Computed under the method of accounting regularly employed (cash or mercantile, Sec 145), subject to ICDS.</p>
<table><tr><th>Section</th><th>Deduction allowed</th></tr>
<tr><td>30</td><td>Rent, rates, taxes, repairs (current) and insurance of buildings used for business</td></tr>
<tr><td>31</td><td>Current repairs and insurance of machinery, plant, furniture</td></tr>
<tr><td>32</td><td>Depreciation on tangible and intangible assets (block of assets)</td></tr>
<tr><td>35</td><td>Scientific research expenditure (revenue and capital, other than land)</td></tr>
<tr><td>35AD</td><td>100% of capital expenditure (other than land, goodwill, financial instruments) of specified businesses such as cold chains, warehousing for agri produce, hospitals, affordable housing</td></tr>
<tr><td>35CCD</td><td>100% of expenditure on notified skill-development projects (companies)</td></tr>
<tr><td>35D / 35DDA</td><td>Preliminary expenses / VRS payments: 1/5 each year for 5 years</td></tr>
<tr><td>36(1)</td><td>Insurance of stock, health insurance of employees (non-cash), bonus/commission to employees, interest on borrowed capital, employer's contribution to RPF/approved funds/NPS (up to 14% for NPS), employees' contribution if deposited by the due date under the PF/ESI law, bad debts written off 36(1)(vii), family-planning expenditure for employees (company: revenue fully; capital in 5 equal instalments) 36(1)(ix)</td></tr>
<tr><td>37(1)</td><td>General: any expenditure, not capital, not personal, laid out wholly and exclusively for the business. Not allowed: expenditure for an offence or prohibited by law (e.g., bribes, penalties), CSR expenditure (Expl. 2), advertisement in a political party's souvenir 37(2B)</td></tr></table>
<h4>Depreciation, Sec 32 (WDV, block of assets)</h4>
<table><tr><th>Block</th><th>Rate</th></tr>
<tr><td>Residential buildings (other than hotels)</td><td>5%</td></tr>
<tr><td>Other buildings (office, factory, hotels)</td><td>10%</td></tr>
<tr><td>Furniture and fittings</td><td>10%</td></tr>
<tr><td>Plant & machinery (general), motor cars (not for hire)</td><td>15%</td></tr>
<tr><td>Motor lorries/buses/taxis used in hiring business</td><td>30%</td></tr>
<tr><td>Computers incl. software</td><td>40%</td></tr>
<tr><td>Intangibles: know-how, patents, copyrights, trademarks, licences, franchises</td><td>25%</td></tr>
<tr><td>Goodwill of a business or profession</td><td>Not depreciable (from AY 2021-22)</td></tr></table>
<div class="mini-grid">
<div><b>Block mechanics</b>Opening WDV + actual cost of assets acquired − moneys receivable on assets sold (plus scrap). If the result is negative, or the block is empty, the surplus is short-term capital gain u/s 50 (even if assets were held for years).</div>
<div><b>180-day rule</b>Asset acquired and put to use for less than 180 days in the PY gets only 50% of the normal rate that year.</div>
<div><b>Additional depreciation 32(1)(iia)</b>20% of actual cost of new plant & machinery acquired and installed by a business of manufacturing/production or generation of power. Not for ships, aircraft, second-hand assets, office appliances, road vehicles, or assets in residential/guest-house premises. If used under 180 days: 10% now, balance 10% next year.</div>
<div><b>Points</b>Depreciation is compulsory (Expl. 5) whether or not claimed; no depreciation on land; assessee must own the asset (fully or partly) and use it for business. Not allowed with 115BAA/115BAB and under 115BAC for additional depreciation.</div>
</div>
<div class="box ex"><b>Depreciation example: P&M block @15%, manufacturer, FY 2025-26</b><p>Opening WDV ₹10,00,000; new machine A ₹4,00,000 put to use 1 June 2025 (more than 180 days); new machine B ₹2,00,000 put to use 15 December 2025 (less than 180 days); old machine sold for ₹1,50,000.<br>WDV before depreciation = 10,00,000 + 6,00,000 − 1,50,000 = ₹14,50,000.<br>Normal: 15% × 12,50,000 = 1,87,500; 7.5% × 2,00,000 = 15,000.<br>Additional: 20% × 4,00,000 = 80,000; 10% × 2,00,000 = 20,000 (another ₹20,000 in FY 2026-27).<br><b>Total depreciation ₹3,02,500; closing WDV ₹11,47,500.</b></p></div>
<h4>Disallowances you must know</h4>
<table><tr><th>Section</th><th>Rule</th></tr>
<tr><td>40(a)(i)</td><td>Payment to a non-resident without TDS (or not paid): 100% disallowed; allowed in the year TDS is paid</td></tr>
<tr><td>40(a)(ia)</td><td>Payment to a resident without TDS, or TDS not paid by the due date of return u/s 139(1): <b>30%</b> disallowed; allowed in the year TDS is paid</td></tr>
<tr><td>40(a)(ii)</td><td>Income-tax paid is never deductible</td></tr>
<tr><td>40(b)</td><td>Firm: interest to partners max 12% p.a. simple; remuneration to working partners within limit: on first ₹6 lakh of book profit (or loss) higher of ₹3,00,000 or 90%; balance 60% (from AY 2025-26)</td></tr>
<tr><td>40A(2)</td><td>Excessive or unreasonable payment to relatives/related persons: excess disallowed</td></tr>
<tr><td>40A(3)</td><td>Payment other than by account-payee cheque/draft/bank transfer/prescribed electronic mode exceeding <b>₹10,000</b> to a person in a day: 100% disallowed (₹35,000 for payment to transporters plying/hiring goods carriages). Exceptions in Rule 6DD (e.g., payments to banks, government, farmers for produce, in villages without a bank)</td></tr>
<tr><td>43B</td><td>Allowed only on actual payment (on or before the due date of return): taxes/duties/cess, employer's contribution to PF/gratuity/superannuation, bonus/commission to employees, interest on loans from banks, co-op banks, PFIs, NBFCs, leave encashment, dues to Indian Railways</td></tr>
<tr><td>43B(h)</td><td>Sum payable to a <b>micro or small enterprise</b> (registered supplier under MSMED Act; traders excluded) beyond the time in Sec 15 of that Act (15 days, or up to 45 days if agreed in writing): allowed only in the year of actual payment (from AY 2024-25; the due-date-of-return relief does not apply)</td></tr></table>
<p class="small">Cash receipt of ₹2 lakh or more from a person in a day/transaction/event is prohibited u/s 269ST (penalty equal to the amount, 271DA); loans/deposits in cash of ₹20,000 or more are prohibited u/s 269SS/269T.</p>
<h4>Tax audit and presumptive taxation</h4>
<table><tr><th>Provision</th><th>Who / limit</th><th>Income deemed</th></tr>
<tr><td>44AB tax audit</td><td>Business turnover > ₹1 crore (₹10 crore if cash receipts and cash payments each ≤ 5%); profession gross receipts > ₹50 lakh; also if income declared below presumptive rate and above exemption limit</td><td>Audit report (Form 3CA/3CB + 3CD) one month before the return due date (i.e., by 30 Sept); penalty 271B: 0.5% of turnover, max ₹1,50,000</td></tr>
<tr><td>44AD</td><td>Resident individual, HUF, partnership firm (not LLP); eligible business turnover ≤ ₹2 crore (₹3 crore if cash receipts ≤ 5%); not for commission/agency/brokerage or specified professions</td><td>8% of turnover; 6% of turnover received by account-payee cheque/bank/digital modes (by the due date of return)</td></tr>
<tr><td>44ADA</td><td>Resident individual or firm (not LLP) in a profession u/s 44AA(1) (legal, medical, engineering, architecture, accountancy, technical consultancy, interior decoration, notified ones like IT, film artist, company secretary); gross receipts ≤ ₹50 lakh (₹75 lakh if cash receipts ≤ 5%)</td><td>50% of gross receipts</td></tr>
<tr><td>44AE</td><td>Any assessee owning ≤ 10 goods carriages at any time in the PY</td><td>Heavy goods vehicle (> 12 MT gross weight): ₹1,000 per tonne of gross vehicle weight per month; others ₹7,500 per vehicle per month</td></tr></table>
<div class="box trick"><b>Presumptive rules common to 44AD/44ADA</b><p>All deductions u/s 30 to 38 (incl. depreciation) are deemed allowed; no books needed (44AA) and no audit if income is declared at or above the presumptive rate; advance tax may be paid in <b>one instalment by 15 March</b>. Under 44AD, if a person declares lower profit in any of the next 5 years after opting in, he cannot use 44AD for the next 5 years.</p></div>
<div class="box ex"><b>Worked example 1: Sunil's kirana shop in Pune (44AD)</b><p>Turnover FY 2025-26 ₹90,00,000: ₹60,00,000 by UPI/bank, ₹30,00,000 in cash. Presumptive income = 6% × 60,00,000 + 8% × 30,00,000 = 3,60,000 + 2,40,000 = <b>₹6,00,000</b>. No books, no audit; pay advance tax by 15 March. He may declare higher actual profit if it is more.</p></div>
<div class="box ex"><b>Worked example 2: adjusting book profit of a small manufacturing firm</b><table><tr><th>Item</th><th>₹</th></tr>
<tr><td>Net profit as per P&L</td><td>12,00,000</td></tr>
<tr><td>Add: cash payment to a supplier ₹25,000 in one day, 40A(3)</td><td>25,000</td></tr>
<tr><td>Add: 30% of rent ₹3,00,000 paid without TDS, 40(a)(ia)</td><td>90,000</td></tr>
<tr><td>Add: bonus unpaid till return due date, 43B</td><td>40,000</td></tr>
<tr><td>Add: dues to a micro-enterprise supplier unpaid beyond 45 days, 43B(h)</td><td>1,00,000</td></tr>
<tr><td>Add: income-tax debited, 40(a)(ii)</td><td>50,000</td></tr>
<tr><td>Add: book depreciation</td><td>2,50,000</td></tr>
<tr><td>Less: tax depreciation (as computed above)</td><td>(3,02,500)</td></tr>
<tr><td><b>Income from PGBP</b></td><td><b>14,52,500</b></td></tr></table></div>
<div class="box pyq"><b>PYQ hooks</b><p>35CCD = 100%; family-planning capital expenditure of ₹5 lakh → ₹1 lakh a year (1/5); 44AD/44ADA assessees pay 100% advance tax by 15 March; others 75% by 15 December.</p></div>
` }, {
  ex: [
    ['Kirana shop under 44AD', 'Concept: presumptive income. Situation: Sunil\'s kirana has turnover of ₹90 lakh, ₹60 lakh through UPI and ₹30 lakh in cash. His income is taken as 6% of 60 lakh plus 8% of 30 lakh = ₹6 lakh, with no books or audit. It shows how digital receipts lower the deemed profit rate.'],
    ['Freelance architect under 44ADA', 'Concept: 50% presumption. Situation: Tanvi, a freelance architect in Pune, receives ₹40 lakh in fees, almost all by bank transfer. Under 44ADA her income is ₹20 lakh; laptop, rent and travel are all deemed covered. She pays advance tax in one go by 15 March. It shows why small professionals love 44ADA.'],
    ['Cash payment trap', 'Concept: 40A(3). Situation: a sweet-shop owner pays ₹15,000 cash to a milk supplier (not a farmer) in one day for purchases. The whole ₹15,000 is disallowed. If he had paid by UPI, it would be fully allowed. It shows that above ₹10,000 a day, the mode of payment decides deductibility.']
  ],
  w: [
    ['PGBP', 'Profits and Gains of Business or Profession, the head for business income.'],
    ['Block of assets', 'A group of assets of the same class with the same depreciation rate.'],
    ['WDV', 'Written Down Value: cost of the block minus depreciation already allowed.'],
    ['Additional depreciation', 'An extra 20% in the first year on new plant and machinery of manufacturers.'],
    ['Presumptive taxation', 'A scheme where income is taken as a fixed percentage of turnover or receipts.'],
    ['Tax audit', 'Audit of books by a CA under Sec 44AB, reported in Form 3CD.'],
    ['Disallowance', 'An expense debited in accounts that the law does not allow as a deduction.'],
    ['Mercantile system', 'Accrual basis of accounting: income and expenses recorded when due, not when paid.'],
    ['MSE', 'Micro or Small Enterprise registered under the MSMED Act 2006.'],
    ['ICDS', 'Income Computation and Disclosure Standards: rules for computing business income.']
  ],
  en: `PGBP, profits and gains of business or profession, is the head every CA lives in. Think of it as starting with the accounting profit and then correcting it with tax rules.
First, what is allowed. Section 30 gives rent, repairs and insurance of buildings. Section 31 gives repairs and insurance of machinery. Section 32 gives depreciation. Section 35 gives scientific research, section 35CCD gives 100 percent for notified skill development, and section 36 gives things like bonus, interest, bad debts and family planning expenditure. Section 37 is the general rule: any expense that is not capital, not personal, and wholly and exclusively for business.
Depreciation uses blocks and written down value. Buildings 5 or 10 percent, furniture 10, plant and machinery 15, computers 40, intangibles 25 percent. Goodwill gets nothing now. If you use an asset for less than 180 days in the year, you get half the rate. A manufacturer buying new machinery gets additional depreciation of 20 percent.
Now the disallowances, the favourite area of examiners. If you don't deduct TDS on a payment to a resident, 30 percent is disallowed under section 40 a ia. Cash payment above 10 thousand rupees to a person in a day is fully disallowed under 40A 3. Section 43B allows taxes, bonus and bank interest only when actually paid. And the new 43B h says, if you don't pay a micro or small supplier within 45 days, you get the deduction only when you pay.
Tax audit under 44AB is needed above 1 crore turnover, or 10 crore if cash is 5 percent or less. Professionals above 50 lakh.
Presumptive schemes: 44AD, 8 percent or 6 percent for digital receipts, up to 2 crore or 3 crore. 44ADA, 50 percent for professionals, up to 50 or 75 lakh. 44AE for trucks.
Trap: 40 a ia disallows 30 percent, not 100 percent. 100 percent is for non-residents.`,
  hi: `PGBP, यानी profits and gains of business or profession, वह head है जिसमें हर CA रहता है। इसे ऐसे सोचिए, accounting profit से शुरू करो और tax rules से उसे correct करो।
पहले, क्या allowed है। Section 30 में buildings का rent, repairs और insurance. Section 31 में machinery के repairs और insurance. Section 32 में depreciation. Section 35 में scientific research, section 35CCD में notified skill development पर 100 percent, और section 36 में bonus, interest, bad debts और family planning expenditure जैसी चीज़ें। Section 37 general rule है: जो expense capital नहीं, personal नहीं, और पूरी तरह business के लिए है।
Depreciation blocks और written down value पर चलता है। Buildings 5 या 10 percent, furniture 10, plant and machinery 15, computers 40, intangibles 25 percent. Goodwill पर अब कुछ नहीं। अगर asset साल में 180 दिन से कम use हुआ, तो आधा rate. नई machinery खरीदने वाले manufacturer को 20 percent additional depreciation मिलता है।
अब disallowances, examiners का favourite area. Resident को payment पर TDS नहीं काटा, तो section 40 a ia में 30 percent disallow. एक दिन में एक person को 10 हज़ार रुपये से ज़्यादा cash payment, 40A 3 में पूरा disallow. Section 43B में taxes, bonus और bank interest तभी allowed जब असल में pay हों। और नया 43B h कहता है, micro या small supplier को 45 दिन में pay नहीं किया, तो deduction तभी मिलेगा जब pay करेंगे।
44AB tax audit 1 crore turnover से ऊपर ज़रूरी है, या 10 crore अगर cash 5 percent या कम है। Professionals के लिए 50 लाख से ऊपर।
Presumptive schemes: 44AD, 8 percent या digital receipts पर 6 percent, 2 crore या 3 crore तक। 44ADA, professionals के लिए 50 percent, 50 या 75 लाख तक। 44AE trucks के लिए।
Trap: 40 a ia में 30 percent disallow होता है, 100 percent नहीं। 100 percent non-residents के लिए है।`
});

NEW('p2u10', { h: 'Capital gains in depth (after 23 July 2024)', hy: 1, html: `
<div class="flow"><div>Capital asset?<small>Sec 2(14)</small></div><div>Transfer?<small>Sec 2(47)</small></div><div>STCA or LTCA?<small>Sec 2(42A)</small></div><div>FVC − expenses − cost − improvement<small>Sec 48</small></div><div>− Exemptions<small>54 to 54GB</small></div><div>Tax at 111A / 112 / 112A / slab</div></div>
<p class="small">Capital asset excludes stock-in-trade, personal effects (but jewellery, paintings, drawings, sculptures, archaeological collections are capital assets), rural agricultural land, and certain gold bonds/deposit schemes.</p>
<table><tr><th>Asset</th><th>Long-term if held more than</th></tr>
<tr><td>Listed securities (shares, bonds, debentures), units of equity-oriented MFs, UTI units, zero-coupon bonds, listed units of business trusts</td><td>12 months</td></tr>
<tr><td>All other assets: land, building, gold, unlisted shares, debt-fund units bought before 1-4-2023, etc.</td><td>24 months (36 months before 23-7-2024 for most)</td></tr>
<tr><td>Specified MF units (debt) bought on/after 1-4-2023, market-linked debentures, and unlisted bonds/debentures transferred on/after 23-7-2024 (Sec 50AA)</td><td>Always short-term, taxed at slab rates</td></tr></table>
<table><tr><th>Gain</th><th>Section</th><th>Rate (transfer on/after 23-7-2024)</th></tr>
<tr><td>STCG on listed equity shares, equity-MF units, business-trust units (STT paid)</td><td>111A</td><td>20% (15% earlier)</td></tr>
<tr><td>Other STCG</td><td>—</td><td>Normal slab rates</td></tr>
<tr><td>LTCG on listed equity shares, equity-MF units, business-trust units (STT paid)</td><td>112A</td><td>12.5% on gain above ₹1,25,000 a year (earlier 10% above ₹1 lakh); no indexation; cost grandfathered at FMV on 31-1-2018 for older holdings</td></tr>
<tr><td>Other LTCG (land, building, gold, unlisted shares…)</td><td>112</td><td>12.5% without indexation (earlier 20% with indexation)</td></tr></table>
<div class="box trap"><b>Indexation after 23 July 2024</b><p>Indexation is withdrawn for transfers on or after 23 July 2024. <b>One exception:</b> a <b>resident individual or HUF</b> transferring <b>land or building (or both) acquired before 23 July 2024</b> pays the <b>lower of</b> (a) 12.5% without indexation and (b) 20% with indexation. Residents can also use any unused basic exemption limit against STCG u/s 111A and LTCG u/s 112/112A.</p></div>
<div class="mini-grid">
<div><b>Cost of acquisition</b>Actual cost. For assets acquired before 1-4-2001: actual cost or FMV on 1-4-2001 (at option; for land/building, FMV capped at stamp duty value on that date).</div>
<div><b>Inherited/gifted asset (Sec 49)</b>Cost = cost to the previous owner; holding period includes the previous owner's period.</div>
<div><b>Cost of improvement</b>Capital expenditure making additions/alterations; only expenditure incurred after 1-4-2001 is counted.</div>
<div><b>Indexed cost</b>Cost × CII of year of transfer ÷ CII of year of acquisition (or 2001-02, if later). CII: 2001-02 = 100; 2012-13 = 200; 2024-25 = 363; 2025-26 = 376.</div>
<div><b>Sec 50C</b>For land/building, if stamp duty value exceeds actual consideration by more than 10%, stamp duty value is the full value of consideration.</div>
<div><b>Expenses on transfer</b>Brokerage, legal fees, stamp paper paid by seller are deductible. STT is not deductible.</div>
</div>
<table><tr><th>Exemption</th><th>Who / asset sold</th><th>Invest in / time</th><th>Limit, lock-in</th></tr>
<tr><td>54</td><td>Individual/HUF; LTCG on residential house</td><td>One residential house in India: buy 1 yr before or 2 yrs after, or construct within 3 yrs</td><td>Lower of LTCG and cost of new house; max ₹10 crore; option of 2 houses once in a lifetime if LTCG ≤ ₹2 crore; 3-year lock-in</td></tr>
<tr><td>54B</td><td>Individual/HUF; agricultural land used by him or parents (or HUF) for agriculture for 2 years before transfer (STCG or LTCG)</td><td>Other agricultural land within 2 yrs</td><td>Lower of gain and cost of new land; 3-year lock-in</td></tr>
<tr><td>54EC</td><td>Any assessee; LTCG on land or building or both</td><td>Specified bonds (NHAI, REC, PFC, IRFC, notified) within 6 months</td><td>Max ₹50 lakh in total in the FY of transfer and the next FY; 5-year lock-in</td></tr>
<tr><td>54F</td><td>Individual/HUF; LTCG on any asset other than a residential house</td><td>One residential house: 1 yr before / 2 yrs after / construct in 3 yrs</td><td>LTCG × cost of new house ÷ net consideration; must not own more than one other house on date of transfer; max ₹10 crore</td></tr></table>
<p class="small">Unutilised amount must be deposited in the Capital Gains Accounts Scheme before the due date of return. 54D: compulsory acquisition of industrial land/building; 54G/54GA: shifting of industrial undertaking.</p>
<div class="box ex"><b>Worked example: Meera sells an inherited flat in Pune</b><p>Her grandfather bought the flat in 1985; Meera inherited it in 1999. FMV on 1-4-2001: ₹15,00,000. She spent ₹5,00,000 on adding a room in FY 2012-13. She sells it on 10 October 2025 for ₹1,20,00,000 (stamp duty value ₹1,15,00,000, so actual price is used); brokerage 1% = ₹1,20,000. She is a resident individual and the flat was acquired before 23-7-2024, so she may choose the lower tax.</p>
<table><tr><th>Item</th><th>(a) 12.5%, no indexation</th><th>(b) 20%, with indexation</th></tr>
<tr><td>Sale price − brokerage</td><td>1,18,80,000</td><td>1,18,80,000</td></tr>
<tr><td>Cost (FMV 1-4-2001)</td><td>(15,00,000)</td><td>15,00,000 × 376/100 = (56,40,000)</td></tr>
<tr><td>Improvement 2012-13</td><td>(5,00,000)</td><td>5,00,000 × 376/200 = (9,40,000)</td></tr>
<tr><td>LTCG</td><td>98,80,000</td><td>53,00,000</td></tr>
<tr><td>Tax (before cess)</td><td>12,35,000</td><td><b>10,60,000</b></td></tr>
<tr><td>If ₹50 lakh put in 54EC bonds within 6 months</td><td>48,80,000 × 12.5% = 6,10,000</td><td><b>3,00,000 × 20% = 60,000</b></td></tr></table>
<p>She chooses (b). If instead she buys a new flat costing ₹60 lakh within 2 years, Sec 54 exempts the whole ₹53,00,000. Cess 4% is added to the tax.</p></div>
<div class="box ex"><b>Listed shares example (FY 2025-26)</b><p>Neha sells listed shares held 2 years, gain ₹3,00,000 (STT paid): taxable 3,00,000 − 1,25,000 = 1,75,000 × 12.5% = <b>₹21,875</b>. Shares held 6 months, gain ₹50,000: 20% = <b>₹10,000</b> (u/s 111A). Plus cess.</p></div>
<div class="box pyq"><b>PYQ (Jun 2024)</b><p>Sequence for capital gains: full value of consideration → less expenses on transfer → less (indexed) cost of acquisition → less (indexed) cost of improvement → less exemptions.</p></div>
` }, {
  ex: [
    ['Selling an inherited flat', 'Concept: inherited asset and the indexation option. Situation: Meera inherited a Pune flat in 1999 and sells it in October 2025 for ₹1.2 crore. As a resident individual selling land/building bought before 23 July 2024, she compares 12.5% without indexation (₹12.35 lakh tax) and 20% with indexation (₹10.6 lakh) and picks the lower. It shows the one place where indexation still survives.'],
    ['Mutual fund SIP gains', 'Concept: 112A exemption. Situation: Rahul redeems equity MF units held for 3 years with a gain of ₹1,10,000. Since LTCG under 112A up to ₹1,25,000 a year is not taxed, he pays nothing. Many investors "harvest" gains every year up to this limit. It shows how the ₹1.25 lakh threshold works.'],
    ['Farmer selling land near the city', 'Concept: 54B. Situation: Mr Pawar sells agricultural land his family farmed for years (in an urban area, so it is a capital asset) with a gain of ₹40 lakh and buys new farmland for ₹45 lakh within 2 years. The full ₹40 lakh is exempt u/s 54B. It shows exemptions reward reinvestment in the same type of asset.']
  ],
  w: [
    ['Capital asset', 'Property of any kind held by a person, except items like stock-in-trade and personal effects.'],
    ['Transfer', 'Sale, exchange, relinquishment, extinguishment of rights or compulsory acquisition of an asset (Sec 2(47)).'],
    ['STCG / LTCG', 'Short-term / long-term capital gain, depending on the period the asset is held.'],
    ['Indexation', 'Raising the cost of an asset by the inflation index (CII) to tax only the real gain.'],
    ['CII', 'Cost Inflation Index: a number notified each year by CBDT to measure inflation (2001-02 = 100).'],
    ['Full value of consideration', 'The total sale price received or receivable for the asset.'],
    ['Grandfathering', 'Protecting gains made before a cut-off date (31 Jan 2018 for listed shares) from new tax.'],
    ['STT', 'Securities Transaction Tax: a small tax on buying/selling listed shares on a stock exchange.'],
    ['Stamp duty value', 'Value fixed by the state for charging stamp duty on property.'],
    ['Lock-in', 'Minimum period you must hold the new asset to keep the exemption.']
  ],
  en: `Capital gains is the head where Budget 2024 changed almost everything, so learn the new picture from 23 July 2024.
First the steps. Is it a capital asset? Was there a transfer? Is it short-term or long-term? Then full value of consideration, minus expenses on transfer, minus cost of acquisition and cost of improvement, minus exemptions.
Holding period is now simple. Listed securities and equity mutual funds become long-term after 12 months. Everything else, land, building, gold, unlisted shares, after 24 months. Debt fund units bought after 1 April 2023 are always short-term.
Rates. Short-term gain on listed equity with STT is 20 percent under section 111A. Long-term gain on listed equity is 12.5 percent under section 112A, but only above 1.25 lakh rupees a year. All other long-term gains are 12.5 percent under section 112, without indexation.
Indexation is gone, with one exception. A resident individual or HUF selling land or building bought before 23 July 2024 can pay the lower of 12.5 percent without indexation or 20 percent with indexation.
Example. Meera sells an inherited flat for 1.2 crore. Without indexation the gain is about 98.8 lakh and tax 12.35 lakh. With indexation the gain is 53 lakh and tax 10.6 lakh. She picks the lower. For an inherited asset, the cost is the previous owner's cost, and the previous owner's holding period also counts.
Exemptions. Section 54, house to house, up to 10 crore. Section 54B, farm land to farm land. Section 54EC, land or building gain into specified bonds within 6 months, up to 50 lakh, 5 year lock-in. Section 54F, any other asset into a house, proportionately.
Trap: the 1.25 lakh exemption is only for section 112A, listed equity, not for property. And 54EC allows only 50 lakh rupees, with a 5 year lock-in, not 3.`,
  hi: `Capital gains वह head है जहाँ Budget 2024 ने लगभग सब कुछ बदल दिया, इसलिए 23 July 2024 के बाद की नई picture सीखिए।
पहले steps. Capital asset है क्या? Transfer हुआ क्या? Short-term है या long-term? फिर full value of consideration, minus transfer expenses, minus cost of acquisition और cost of improvement, minus exemptions.
Holding period अब simple है। Listed securities और equity mutual funds 12 महीने बाद long-term. बाकी सब, land, building, gold, unlisted shares, 24 महीने बाद। 1 April 2023 के बाद खरीदे गए debt fund units हमेशा short-term.
Rates. STT वाले listed equity पर short-term gain, section 111A में 20 percent. Listed equity पर long-term gain, section 112A में 12.5 percent, लेकिन साल में 1.25 लाख रुपये से ऊपर ही। बाकी सभी long-term gains section 112 में 12.5 percent, बिना indexation.
Indexation खत्म, एक exception के साथ। Resident individual या HUF अगर 23 July 2024 से पहले खरीदी land या building बेचे, तो 12.5 percent बिना indexation या 20 percent indexation के साथ, जो कम हो, वह दे सकता है।
Example. Meera एक inherited flat 1.2 crore में बेचती है। बिना indexation gain लगभग 98.8 लाख और tax 12.35 लाख. Indexation के साथ gain 53 लाख और tax 10.6 लाख. वह कम वाला चुनती है। Inherited asset में cost previous owner की cost होती है, और previous owner का holding period भी गिना जाता है।
Exemptions. Section 54, house से house, 10 crore तक। Section 54B, farm land से farm land. Section 54EC, land या building का gain 6 महीने में specified bonds में, 50 लाख तक, 5 साल lock-in. Section 54F, कोई और asset बेचकर house, proportionately.
Trap: 1.25 लाख की exemption सिर्फ section 112A, यानी listed equity के लिए है, property के लिए नहीं। और 54EC में सिर्फ 50 लाख रुपये, 5 साल lock-in के साथ, 3 नहीं।`
});

NEW('p2u10', { h: 'Income from other sources: gifts, winnings, interest, family pension', hy: 1, html: `
<p><b>Sec 56(1):</b> any income not chargeable under the other four heads (residuary head). <b>Sec 56(2)</b> specifically includes dividends, winnings from lotteries/crosswords/races/card games/gambling/betting, gifts u/s 56(2)(x), interest on securities (if not business income), letting of machinery/plant/furniture (if not business), interest on compensation u/s 56(2)(viii), and sums under keyman insurance, among others.</p>
<h4>Gifts, Sec 56(2)(x) (any person as recipient)</h4>
<table><tr><th>Received without / for inadequate consideration</th><th>Taxable when</th><th>Amount taxed</th></tr>
<tr><td>Money (cash, cheque, transfer)</td><td>Aggregate from all non-exempt sources in the year > ₹50,000</td><td>Whole aggregate amount</td></tr>
<tr><td>Immovable property without consideration</td><td>Stamp duty value > ₹50,000</td><td>Stamp duty value</td></tr>
<tr><td>Immovable property for inadequate consideration</td><td>SDV exceeds consideration by more than the higher of ₹50,000 and 10% of consideration</td><td>SDV − consideration</td></tr>
<tr><td>Movable property: shares, securities, jewellery, bullion, drawings, paintings, sculptures, archaeological collections, works of art, VDAs</td><td>Aggregate FMV > ₹50,000 (or FMV exceeds consideration by > ₹50,000)</td><td>FMV (or FMV − consideration)</td></tr></table>
<div class="box tip"><b>Not taxable (exceptions)</b><p>Received from a <b>relative</b>; on the occasion of the individual's <b>marriage</b>; under a <b>will or inheritance</b>; in contemplation of death of the payer; from a local authority; from a registered charitable trust/institution; by an HUF from its member and vice versa; under certain business reorganisations.</p></div>
<div class="mini-grid"><div><b>Relative (individual)</b>Spouse; brother or sister; brother or sister of the spouse; brother or sister of either parent; any lineal ascendant or descendant; lineal ascendant or descendant of the spouse; spouse of any of these persons.</div><div><b>Not relatives</b>Cousins, friends, colleagues, nephew/niece's spouse's family. A gift from a cousin above ₹50,000 is taxable.</div></div>
<div class="box ex"><b>Family gifts example (FY 2025-26)</b><p>Ankit (not his wedding year) receives: father ₹2,00,000; father's brother ₹1,00,000; cousin ₹30,000; college friend ₹25,000; gold chain from a neighbour FMV ₹20,000. Relatives (father, uncle) are exempt. Non-relative money = 30,000 + 25,000 = ₹55,000 > ₹50,000 → <b>₹55,000 taxable</b>. Movable property (chain) ₹20,000 ≤ ₹50,000 → not taxable. Had these gifts come at his wedding, nothing would be taxable. If Ankit later gifts ₹5 lakh to his wife, she pays nothing on the gift, but income from it is clubbed with Ankit u/s 64(1)(iv).</p></div>
<h4>Winnings, Sec 115BB</h4>
<p>Lottery, crossword puzzles, races incl. horse races, card games, gambling or betting of any form: flat <b>30%</b> (+ surcharge + 4% cess). No expense deduction (Sec 58(4)), no basic exemption limit, no Chapter VI-A deduction, no set-off of losses against it. Online games: 30% u/s 115BBJ. TDS 30% u/s 194B/194BB above ₹10,000 per transaction (194BA for online games). Gross-up: if a prize is ₹70,000 net after TDS, gross winnings = ₹1,00,000.</p>
<div class="mini-grid">
<div><b>Dividend</b>Taxable in shareholder's hands at slab rates; only deduction: interest on money borrowed to invest, up to 20% of dividend (Sec 57(i)); TDS 10% u/s 194 above ₹10,000 a year.</div>
<div><b>Interest</b>On savings, FDs, bonds, income-tax refund: taxed on accrual (or receipt if cash system). Deduction 80TTA (₹10,000 savings interest, non-seniors) / 80TTB (₹50,000 deposit interest, resident seniors) in old regime.</div>
<div><b>Family pension</b>Pension received by legal heirs after the employee's death: taxed here; deduction 57(iia) = lower of 1/3 and ₹15,000 (old) / ₹25,000 (new regime).</div>
<div><b>Interest on compensation</b>Taxed in year of receipt u/s 56(2)(viii); 50% deduction u/s 57(iv).</div>
</div>
<p><b>Sec 57 deductions:</b> (i) commission/remuneration for realising dividend or interest (not for dividend after 2020; only the 20% interest limit); (ia) employees' contributions received, if credited by due date; (ii) repairs, insurance and depreciation on let machinery/plant/furniture/building; (iia) family pension; (iii) any other revenue expenditure laid out wholly and exclusively for earning the income; (iv) 50% of interest on compensation. <b>Sec 58 (not allowed):</b> personal expenses, interest payable outside India without TDS, payments hit by Sec 40A, any expense against 115BB winnings.</p>
` }, {
  ex: [
    ['Family gifting money', 'Concept: relatives exception. Situation: on Diwali, Ankit gets ₹2 lakh from his father and ₹1 lakh from his uncle (father\'s brother), both exempt. A cousin and a friend give ₹30,000 and ₹25,000; together ₹55,000 crosses ₹50,000, so the full ₹55,000 is taxable. It shows that cousins are not "relatives" and that crossing ₹50,000 taxes the whole amount.'],
    ['Lottery win', 'Concept: Sec 115BB. Situation: Raju wins ₹1 lakh in a state lottery. The seller deducts 30% TDS and he gets ₹70,000. Even if his other income is below ₹4 lakh, the ₹1 lakh is taxed at 30% with no basic exemption or 80C deduction. It shows winnings are taxed at a flat rate.'],
    ['Widow\'s family pension', 'Concept: Sec 57(iia). Situation: after her husband\'s death, Mrs Joshi gets family pension of ₹20,000 a month (₹2.4 lakh a year). Under the new regime she deducts the lower of one-third (₹80,000) and ₹25,000, so ₹2,15,000 is taxable under other sources. It shows family pension is not salary because there is no employer–employee relationship.']
  ],
  w: [
    ['Residuary head', 'The head that taxes any income not covered by the other four heads.'],
    ['Inadequate consideration', 'Paying less than the property\'s real value, the difference being treated like a gift.'],
    ['Relative', 'Persons listed in Sec 56(2)(x) Explanation whose gifts are fully exempt.'],
    ['Lineal ascendant/descendant', 'Direct line of family: parents, grandparents (up); children, grandchildren (down).'],
    ['Casual income', 'Income that arises by chance, like lottery or game-show winnings.'],
    ['Family pension', 'Regular pension paid to the family of a deceased employee.'],
    ['Grossing up', 'Working out the gross amount from a net amount received after TDS.'],
    ['VDA', 'Virtual Digital Asset, such as crypto tokens and NFTs.']
  ],
  en: `Income from other sources is the leftover cupboard. If income does not fit in salary, house property, business or capital gains, it lands here. Dividends, interest, gifts, lottery winnings and family pension are the main items.
Let's start with gifts, the favourite family topic. Under section 56 2 x, if you receive money without consideration and the total for the year from non-exempt people crosses 50 thousand rupees, the whole amount is taxable, not just the excess. The same 50 thousand test applies to immovable property based on stamp duty value, and to movable items like shares, jewellery and paintings based on fair market value.
But gifts are fully exempt if they come from a relative, at your marriage, under a will or inheritance, or from a local authority or charitable trust. Relatives include spouse, brothers and sisters, brothers and sisters of your spouse or parents, all lineal ascendants and descendants, and their spouses. Cousins and friends are not relatives. That is the classic trap.
Next, winnings. Lottery, crossword, horse races, card games and betting are taxed at a flat 30 percent under section 115BB. No expenses, no basic exemption, no deductions. If you get 70 thousand after TDS, the gross is 1 lakh.
Dividends are taxed at slab rates, and the only deduction is interest on borrowing, up to 20 percent of the dividend. Interest on savings and deposits is taxed here too.
Family pension, which a widow or child gets after the employee's death, is taxed here because there is no employer. The deduction is one third or 25 thousand rupees in the new regime, 15 thousand in the old, whichever is lower.
Trap: gifts at marriage are exempt, but gifts on a birthday or anniversary are not. And the 50 thousand limit taxes the whole amount once crossed.`,
  hi: `Income from other sources बचा हुआ अलमारी का खाना है। जो income salary, house property, business या capital gains में fit नहीं होती, वह यहाँ आती है। Dividends, interest, gifts, lottery winnings और family pension मुख्य items हैं।
Gifts से शुरू करते हैं, family का favourite topic. Section 56 2 x में, अगर आपको बिना consideration के पैसा मिलता है और non-exempt लोगों से साल का total 50 हज़ार रुपये cross करता है, तो पूरा amount taxable है, सिर्फ excess नहीं। यही 50 हज़ार का test immovable property पर stamp duty value के हिसाब से, और shares, jewellery, paintings जैसी movable चीज़ों पर fair market value के हिसाब से लगता है।
लेकिन gifts पूरी तरह exempt हैं अगर relative से मिलें, आपकी शादी पर मिलें, will या inheritance से मिलें, या local authority या charitable trust से मिलें। Relatives में spouse, भाई-बहन, spouse या parents के भाई-बहन, सभी lineal ascendants और descendants, और उनके spouses आते हैं। Cousins और friends relatives नहीं हैं। यही classic trap है।
अब winnings. Lottery, crossword, horse races, card games और betting पर section 115BB में flat 30 percent. कोई expense नहीं, कोई basic exemption नहीं, कोई deduction नहीं। अगर TDS के बाद 70 हज़ार मिले, तो gross 1 लाख है।
Dividends slab rates पर taxable हैं, और एकमात्र deduction borrowing का interest, dividend के 20 percent तक। Savings और deposits का interest भी यहीं taxable है।
Family pension, जो employee की मृत्यु के बाद widow या बच्चे को मिलती है, यहाँ taxable है क्योंकि कोई employer नहीं है। Deduction है one third या new regime में 25 हज़ार रुपये, old में 15 हज़ार, जो कम हो।
Trap: शादी के gifts exempt हैं, लेकिन birthday या anniversary के gifts नहीं। और 50 हज़ार की limit cross होते ही पूरा amount taxable होता है।`
});

NEW('p2u10', { h: 'Set-off and carry-forward of losses', hy: 1, html: `
<div class="flow"><div>Intra-head set-off<small>Sec 70: within the same head</small></div><div>Inter-head set-off<small>Sec 71: against other heads</small></div><div>Carry forward<small>Secs 71B to 74A</small></div></div>
<table><tr><th>Loss</th><th>Set off in same year against</th><th>Carry forward against</th><th>Years</th></tr>
<tr><td>House property (71, 71B)</td><td>Any head, but max ₹2 lakh against other heads (old regime); none in new regime</td><td>House-property income only</td><td>8</td></tr>
<tr><td>Non-speculative business (72)</td><td>Any head except salary</td><td>Business income only</td><td>8</td></tr>
<tr><td>Speculation business (73)</td><td>Speculation income only</td><td>Speculation income only</td><td>4</td></tr>
<tr><td>Specified business u/s 35AD (73A)</td><td>Specified business income only</td><td>Specified business income only</td><td>No limit</td></tr>
<tr><td>Short-term capital loss (74)</td><td>STCG or LTCG</td><td>STCG or LTCG</td><td>8</td></tr>
<tr><td>Long-term capital loss (74)</td><td>LTCG only</td><td>LTCG only</td><td>8</td></tr>
<tr><td>Owning & maintaining race horses (74A)</td><td>Same activity only</td><td>Same activity only</td><td>4</td></tr>
<tr><td>Unabsorbed depreciation 32(2)</td><td>Any head except salary</td><td>Any head except salary</td><td>No limit</td></tr></table>
<div class="mini-grid">
<div><b>No set-off at all</b>Against winnings from lottery, races, gambling (115BB); against unexplained income (68 to 69D, taxed u/s 115BBE). Loss from lottery/betting cannot be set off.</div>
<div><b>Capital loss</b>Can never be set off against any other head, and no head can absorb it.</div>
<div><b>Return in time</b>Carry forward of business, speculation, 35AD, capital-gain and race-horse losses needs a loss return u/s 139(3) filed by the due date u/s 139(1). Not needed for house-property loss and unabsorbed depreciation.</div>
<div><b>Order</b>Current-year depreciation → brought-forward business loss → unabsorbed depreciation of earlier years.</div>
<div><b>Same person</b>Only the person who suffered the loss can carry it forward (exceptions: inheritance, amalgamation, Sec 79 limits for closely-held companies on change of 51% shareholding).</div>
<div><b>Exempt-income loss</b>Loss from an exempt source (e.g., agriculture) cannot be set off against taxable income.</div>
</div>
<div class="box ex"><b>Worked example: Mr Kale, FY 2025-26 (old regime)</b><p>Salary ₹10,00,000; loss from house property ₹2,50,000; business loss ₹1,50,000; STCG ₹50,000; LTCL ₹80,000.</p>
<table><tr><th>Step</th><th>₹</th></tr>
<tr><td>Salary</td><td>10,00,000</td></tr>
<tr><td>Less HP loss (capped)</td><td>(2,00,000)</td></tr>
<tr><td>Salary after set-off</td><td>8,00,000</td></tr>
<tr><td>STCG 50,000 − business loss 50,000 (business loss cannot touch salary)</td><td>Nil</td></tr>
<tr><td>LTCL 80,000 (cannot be set off against STCG)</td><td>—</td></tr>
<tr><td><b>Gross total income</b></td><td><b>8,00,000</b></td></tr></table>
<p>Carried forward (if return filed in time): HP loss ₹50,000 (8 yrs); business loss ₹1,00,000 (8 yrs); LTCL ₹80,000 (8 yrs). Under the new regime the whole ₹2,50,000 HP loss would be carried forward and salary would stay ₹10,00,000 before standard deduction.</p></div>
` }, {
  ex: [
    ['Share trader\'s losses', 'Concept: speculation vs capital loss. Situation: Vivek loses ₹60,000 in intraday trading (speculation) and ₹40,000 on delivery shares sold within 6 months (STCL). Intraday loss can only be adjusted against speculation profit for 4 years; the STCL can be adjusted against any capital gain for 8 years. It shows that the type of loss decides where it can go.'],
    ['Late return kills loss', 'Concept: Sec 80. Situation: a Pune café owner has a business loss of ₹2 lakh but files his return in December, after the 31 July due date. He cannot carry the loss forward, so next year\'s profit is taxed in full. It shows why a CA reminds loss-making clients to file on time.'],
    ['Home loan loss on a let-out flat', 'Concept: ₹2 lakh cap. Situation: Neeta has a let-out flat with a loss of ₹3 lakh (high interest). She sets off ₹2 lakh against salary this year and carries ₹1 lakh forward for 8 years against future rent. It shows the cap and the carry-forward working together.']
  ],
  w: [
    ['Intra-head set-off', 'Adjusting a loss from one source against income from another source in the same head.'],
    ['Inter-head set-off', 'Adjusting a loss under one head against income under another head.'],
    ['Carry forward', 'Taking an unadjusted loss to later years.'],
    ['Speculative transaction', 'A deal settled without actual delivery of goods or shares (Sec 43(5)).'],
    ['Loss return', 'A return filed u/s 139(3) to claim carry forward of losses.'],
    ['Unabsorbed depreciation', 'Depreciation that could not be adjusted against income; carried forward without limit.'],
    ['Specified business', 'Business eligible for 100% capital expenditure deduction u/s 35AD.'],
    ['Closely held company', 'A company in which the public is not substantially interested; Sec 79 limits its loss carry-forward.']
  ],
  en: `When a business makes a loss, the natural question is, can I use this loss to reduce my tax? The law answers in two steps. First, set off in the same year. Then, carry forward to future years.
Set-off first happens within the same head, which is called intra-head, under section 70. Then against other heads, which is inter-head, under section 71. But there are locks on some doors.
Lock one. Business loss can be set off against any head except salary. Lock two. House property loss can reduce other heads only up to 2 lakh rupees a year. Lock three. Capital loss never touches other heads. Short-term capital loss can go against short-term or long-term gain, but long-term capital loss only against long-term gain. Lock four. Speculation loss only against speculation income. And nothing can be set off against lottery winnings.
Now carry forward. House property loss, business loss and capital losses go for 8 years. Speculation loss and race horse loss for 4 years. Unabsorbed depreciation and 35AD loss have no limit at all. A trick: 8 for most, 4 for gamblers, forever for depreciation.
One big condition. To carry forward business, speculation and capital losses, you must file the return by the due date. House property loss and unabsorbed depreciation do not need that.
Example. Salary 10 lakh, house property loss 2.5 lakh, business loss 1.5 lakh, short-term gain 50 thousand, long-term loss 80 thousand. House loss reduces salary by 2 lakh. Business loss eats the 50 thousand short-term gain. Gross total income is 8 lakh. Carry forward 50 thousand house loss, 1 lakh business loss and 80 thousand long-term loss.
Trap: long-term capital loss cannot be set off against short-term gain. And in the new regime, house property loss cannot reduce salary at all.`,
  hi: `जब business में loss होता है, तो सवाल आता है, क्या इस loss से मेरा tax कम होगा? Law दो steps में जवाब देता है। पहले, उसी साल set off. फिर, आने वाले सालों में carry forward.
Set-off पहले उसी head के अंदर होता है, जिसे intra-head कहते हैं, section 70 में। फिर दूसरे heads के खिलाफ, inter-head, section 71 में। लेकिन कुछ दरवाज़ों पर ताले हैं।
ताला एक. Business loss salary के अलावा किसी भी head से set off हो सकता है। ताला दो. House property loss दूसरे heads को साल में सिर्फ 2 लाख रुपये तक कम कर सकता है। ताला तीन. Capital loss कभी दूसरे heads को नहीं छूता। Short-term capital loss short-term या long-term gain के खिलाफ, लेकिन long-term capital loss सिर्फ long-term gain के खिलाफ। ताला चार. Speculation loss सिर्फ speculation income के खिलाफ। और lottery winnings के खिलाफ कुछ भी set off नहीं होता।
अब carry forward. House property loss, business loss और capital losses 8 साल। Speculation loss और race horse loss 4 साल। Unabsorbed depreciation और 35AD loss की कोई limit नहीं। Trick: ज़्यादातर 8, जुआरियों के लिए 4, depreciation के लिए हमेशा।
एक बड़ी condition. Business, speculation और capital losses carry forward करने के लिए return due date तक file करना ज़रूरी है। House property loss और unabsorbed depreciation के लिए नहीं।
Example. Salary 10 लाख, house property loss 2.5 लाख, business loss 1.5 लाख, short-term gain 50 हज़ार, long-term loss 80 हज़ार. House loss salary को 2 लाख कम करता है। Business loss 50 हज़ार का short-term gain खा जाता है। Gross total income 8 लाख. Carry forward: 50 हज़ार house loss, 1 लाख business loss और 80 हज़ार long-term loss.
Trap: long-term capital loss short-term gain से set off नहीं होता। और new regime में house property loss salary को बिल्कुल कम नहीं कर सकता।`
});

NEW('p2u10', { h: 'Chapter VI-A deductions (80C to 80U)', hy: 1, html: `
<p>Deductions are allowed from <b>gross total income</b> (not from special-rate income such as STCG u/s 111A, LTCG u/s 112/112A or winnings u/s 115BB). Total deduction cannot exceed GTI. In the <b>new regime (115BAC)</b> only those marked ✓ are allowed.</p>
<table><tr><th>Section</th><th>For what</th><th>Limit (FY 2025-26)</th><th>New regime</th></tr>
<tr><td>80C</td><td>LIC premium, PPF, EPF (employee), ELSS, NSC, 5-year tax-saver FD, Sukanya Samriddhi, home-loan principal, stamp duty on house, tuition fees (max 2 children)</td><td>₹1,50,000 (individual/HUF)</td><td>✗</td></tr>
<tr><td>80CCC</td><td>Pension fund of LIC/other insurer</td><td>Within ₹1,50,000 (80CCE combined limit)</td><td>✗</td></tr>
<tr><td>80CCD(1)</td><td>Own contribution to NPS / Atal Pension Yojana</td><td>10% of salary (20% of GTI if self-employed), within ₹1,50,000 combined</td><td>✗</td></tr>
<tr><td>80CCD(1B)</td><td>Additional own NPS contribution</td><td>₹50,000 over and above ₹1.5 lakh</td><td>✗</td></tr>
<tr><td>80CCD(2)</td><td>Employer's contribution to employee's NPS</td><td>14% of salary (new regime, and govt employers); 10% (old regime, other employers)</td><td>✓</td></tr>
<tr><td>80CCH</td><td>Agnipath (Agniveer Corpus Fund) contribution</td><td>Full</td><td>✓</td></tr>
<tr><td>80D</td><td>Health insurance premium (not in cash), preventive check-up (₹5,000, within limit, cash allowed)</td><td>Self/family ₹25,000 (₹50,000 if senior) + parents ₹25,000 (₹50,000 if senior); medical expenditure of uninsured seniors within ₹50,000</td><td>✗</td></tr>
<tr><td>80DD</td><td>Maintenance/medical treatment of a dependant with disability</td><td>Flat ₹75,000; ₹1,25,000 for severe disability (80%+)</td><td>✗</td></tr>
<tr><td>80DDB</td><td>Treatment of specified diseases (cancer, neurological, AIDS…)</td><td>Actual up to ₹40,000; ₹1,00,000 for senior citizens</td><td>✗</td></tr>
<tr><td>80E</td><td>Interest on loan for higher education (self, spouse, children, student under guardianship)</td><td>Full interest, for 8 years from start of repayment</td><td>✗</td></tr>
<tr><td>80EEA</td><td>Interest on loan for first affordable house (loan sanctioned 1-4-2019 to 31-3-2022, stamp value ≤ ₹45 lakh)</td><td>₹1,50,000 over and above 24(b)</td><td>✗</td></tr>
<tr><td>80G</td><td>Donations to approved funds/institutions</td><td>100% or 50%, with or without 10%-of-adjusted-GTI qualifying limit; cash donations above ₹2,000 not allowed</td><td>✗</td></tr>
<tr><td>80GG</td><td>Rent paid by a person getting no HRA</td><td>Least of ₹5,000 pm, 25% of adjusted total income, rent − 10% of adjusted total income</td><td>✗</td></tr>
<tr><td>80GGC</td><td>Donation by a person to a political party (not in cash)</td><td>100%</td><td>✗</td></tr>
<tr><td>80TTA</td><td>Interest on savings accounts (not for resident seniors)</td><td>₹10,000</td><td>✗</td></tr>
<tr><td>80TTB</td><td>Interest on deposits (savings + FD) for resident senior citizens</td><td>₹50,000</td><td>✗</td></tr>
<tr><td>80U</td><td>Resident individual himself with disability</td><td>Flat ₹75,000; ₹1,25,000 if severe</td><td>✗</td></tr>
<tr><td>80JJAA</td><td>Employment of additional employees (business under 44AB audit)</td><td>30% of additional employee cost for 3 years</td><td>✓</td></tr></table>
<div class="box trick"><b>Memory hooks</b><p>80C family: <b>C + CCC + CCD(1) = 1.5 lakh</b> (80CCE), then <b>1B = 50k extra</b>. Disability: <b>DD = dependant, U = you</b>; both 75k / 1.25 lakh. Diseases: <b>DDB = 40k / 1 lakh</b>. Interest: <b>TTA 10k, TTB 50k</b>. Education loan: <b>80E, 8 years, no limit</b>.</p></div>
<div class="box ex"><b>Worked example: Mrs Rao, 45, Pune, old regime</b><p>GTI ₹11,00,000 (salary + bank interest). Paid: PPF ₹1,00,000, LIC ₹30,000, child's tuition ₹40,000, own NPS ₹70,000, health insurance (self & family) ₹22,000, parents' (both 68) policy ₹45,000, savings interest ₹14,000.</p>
<table><tr><th>Deduction</th><th>₹</th></tr>
<tr><td>80C: 1,00,000 + 30,000 + 40,000 = 1,70,000 → capped</td><td>1,50,000</td></tr>
<tr><td>80CCD(1B): NPS ₹70,000 (all of it unused in 80C) → capped</td><td>50,000</td></tr>
<tr><td>80D: self 22,000 + senior parents 45,000</td><td>67,000</td></tr>
<tr><td>80TTA: savings interest 14,000 → capped</td><td>10,000</td></tr>
<tr><td><b>Total Chapter VI-A</b></td><td><b>2,77,000</b></td></tr>
<tr><td>Total income = 11,00,000 − 2,77,000</td><td>8,23,000</td></tr></table>
<p>Tax (old): 12,500 + 20% × 3,23,000 = 77,100 + cess 3,084 = <b>₹80,184</b>. New regime: GTI would be ₹10,75,000 (standard deduction ₹75,000 instead of ₹50,000) and no deductions; ≤ ₹12 lakh → nil after rebate.</p></div>
<div class="box pyq"><b>PYQ (Dec 2025 / Jun 2025)</b><p>Ascending order and matching of sections: 80D (medical insurance) → 80DD (disabled dependant) → 80DDB (specified diseases) → 80E (education loan) → 80G (donations) → 80GG (rent) → 80U (self disability).</p></div>
` }, {
  ex: [
    ['Salaried saver in Pune', 'Concept: 80C + 80CCD(1B). Situation: Kedar puts ₹1.5 lakh in PPF and ELSS and another ₹50,000 in NPS. In the old regime he deducts ₹2 lakh, saving up to ₹62,400 tax at the 30% slab plus cess. In the new regime neither counts. It shows why big savers still compare regimes.'],
    ['Parents\' health policy', 'Concept: 80D. Situation: Sana pays ₹20,000 for her own family health cover and ₹48,000 for her senior-citizen parents\' cover. She can deduct ₹20,000 + ₹48,000 = ₹68,000 (limits ₹25,000 and ₹50,000). If she paid the premium in cash, nothing would be allowed. It shows the separate limits and the no-cash rule.'],
    ['Education loan', 'Concept: 80E. Situation: after an MBA, Rohan pays ₹1.2 lakh interest a year on his education loan. The whole interest is deductible for 8 years from when repayment starts, with no cap, but the principal gets nothing. It shows 80E is an interest-only deduction.']
  ],
  w: [
    ['Chapter VI-A', 'The chapter of the Act containing deductions from gross total income (Secs 80C to 80U).'],
    ['GTI', 'Gross Total Income: income under all heads after clubbing and set-off.'],
    ['80CCE', 'The combined ₹1.5 lakh cap for 80C, 80CCC and 80CCD(1).'],
    ['NPS', 'National Pension System, a government-backed retirement scheme.'],
    ['ELSS', 'Equity Linked Savings Scheme: tax-saving mutual fund with 3-year lock-in.'],
    ['Severe disability', 'Disability of 80% or more as certified by a medical authority.'],
    ['Qualifying limit', 'Cap of 10% of adjusted GTI on some 80G donations.'],
    ['Adjusted total income', 'Total income before the deduction being computed (used in 80GG/80G).']
  ],
  en: `Chapter 6 A is the deduction counter. After you find gross total income, you subtract these deductions to reach total income. But remember a key point. In the new regime, almost all of them are gone. Only employer's NPS contribution under 80CCD 2, Agniveer under 80CCH, and new jobs under 80JJAA survive.
The king is section 80C, 1.5 lakh rupees. LIC, PPF, EPF, ELSS, NSC, tax saver FD, Sukanya Samriddhi, home loan principal and children's tuition fees. 80CCC for pension plans and 80CCD 1 for your own NPS share the same 1.5 lakh limit. Then 80CCD 1B gives an extra 50 thousand for NPS.
Health. 80D gives 25 thousand for self and family, 50 thousand if senior, and another 25 or 50 thousand for parents. Don't pay in cash, except for a health check-up up to 5 thousand. 80DDB is for specified diseases like cancer, 40 thousand, or 1 lakh for seniors.
Disability. 80DD is for a disabled dependant, 80U is for yourself. Both give a flat 75 thousand, or 1.25 lakh if severe. Trick: DD means dependant, U means you.
Loans. 80E gives the full interest on an education loan for 8 years. 80EEA gave extra 1.5 lakh on affordable housing loans sanctioned between 2019 and 2022.
Others. 80G for donations, 80GG for rent when you get no HRA, up to 5 thousand a month. 80TTA gives 10 thousand on savings interest, and 80TTB gives 50 thousand on all deposit interest for seniors.
Trap: these deductions cannot reduce special rate income like share gains or lottery winnings. And in a match the following, 80DD and 80U both give 75 thousand but for different people.`,
  hi: `Chapter 6 A deduction का counter है। Gross total income निकालने के बाद ये deductions घटाकर total income मिलती है। लेकिन एक key point याद रखिए। New regime में लगभग सब खत्म हैं। सिर्फ 80CCD 2 में employer का NPS contribution, 80CCH में Agniveer, और 80JJAA में new jobs बचे हैं।
राजा है section 80C, 1.5 लाख रुपये। LIC, PPF, EPF, ELSS, NSC, tax saver FD, Sukanya Samriddhi, home loan principal और बच्चों की tuition fees. Pension plans के लिए 80CCC और अपने NPS के लिए 80CCD 1, यही 1.5 लाख की limit share करते हैं। फिर 80CCD 1B NPS के लिए extra 50 हज़ार देता है।
Health. 80D में self और family के लिए 25 हज़ार, senior हों तो 50 हज़ार, और parents के लिए और 25 या 50 हज़ार। Cash में pay मत कीजिए, सिर्फ 5 हज़ार तक health check-up में cash चलेगा। 80DDB cancer जैसी specified diseases के लिए है, 40 हज़ार, seniors के लिए 1 लाख।
Disability. 80DD disabled dependant के लिए, 80U आपके खुद के लिए। दोनों में flat 75 हज़ार, severe हो तो 1.25 लाख. Trick: DD मतलब dependant, U मतलब you.
Loans. 80E education loan का पूरा interest 8 साल तक देता है। 80EEA ने 2019 से 2022 के बीच sanctioned affordable housing loans पर extra 1.5 लाख दिया।
बाकी. 80G donations के लिए, 80GG rent के लिए जब HRA नहीं मिलता, 5 हज़ार महीना तक। 80TTA savings interest पर 10 हज़ार, और 80TTB seniors को सभी deposit interest पर 50 हज़ार।
Trap: ये deductions share gains या lottery winnings जैसी special rate income को कम नहीं कर सकते। और match the following में 80DD और 80U दोनों 75 हज़ार देते हैं, लेकिन अलग लोगों के लिए।`
});

NEW('p2u10', { h: 'Assessment and procedure: returns, interest, advance tax, assessments', hy: 1, html: `
<table><tr><th>Return</th><th>Section</th><th>Time limit (AY 2026-27)</th></tr>
<tr><td>Original return</td><td>139(1)</td><td>31 July 2026 for non-audit cases; 31 October 2026 for audit cases (companies, 44AB); 30 November 2026 for transfer-pricing cases (Form 3CEB). CBDT can extend dates.</td></tr>
<tr><td>Loss return</td><td>139(3)</td><td>Within 139(1) due date to carry forward losses</td></tr>
<tr><td>Belated return</td><td>139(4)</td><td>Up to 31 December 2026 (3 months before end of AY) or completion of assessment, whichever is earlier</td></tr>
<tr><td>Revised return</td><td>139(5)</td><td>Same limit as belated; to correct an omission or wrong statement</td></tr>
<tr><td>Defective return</td><td>139(9)</td><td>Defect to be removed within 15 days of intimation</td></tr>
<tr><td>Updated return</td><td>139(8A)</td><td>Within <b>48 months</b> from end of the AY (Finance Act 2025; earlier 24). Additional tax: 25% / 50% / 60% / 70% of tax + interest if filed within 12 / 24 / 36 / 48 months. Not allowed for a loss return, to reduce tax or increase refund, or where search/assessment is pending</td></tr></table>
<p class="small">A return must be verified (e-verification/ITR-V) within 30 days of uploading, otherwise it is treated as not filed.</p>
<div class="mini-grid">
<div><b>234F late fee</b>Return after 139(1) due date: ₹5,000; ₹1,000 if total income ≤ ₹5 lakh.</div>
<div><b>234A</b>Interest 1% per month (or part) on tax unpaid, for delay in filing the return beyond the due date.</div>
<div><b>234B</b>Interest 1% per month from 1 April of AY if advance tax paid is less than 90% of assessed tax.</div>
<div><b>234C</b>Interest 1% per month for deferment of an instalment (3 months for each of the first three shortfalls; 1 month for the last).</div>
<div><b>244A refund interest</b>0.5% per month on refund due to the assessee.</div>
<div><b>PAN & Aadhaar</b>PAN u/s 139A; Aadhaar must be quoted and linked (139AA), else PAN becomes inoperative; late-linking fee ₹1,000 (234H).</div>
</div>
<h4>Advance tax (Secs 207–211, 234B/C)</h4>
<table><tr><th>Due date</th><th>Normal assessee (cumulative)</th><th>44AD / 44ADA assessee</th></tr>
<tr><td>15 June</td><td>15%</td><td>—</td></tr>
<tr><td>15 September</td><td>45%</td><td>—</td></tr>
<tr><td>15 December</td><td>75%</td><td>—</td></tr>
<tr><td>15 March</td><td>100%</td><td>100% in one instalment</td></tr></table>
<p class="small">Liability arises if tax payable after TDS/TCS is ₹10,000 or more (Sec 208). A resident senior citizen (60+) with no business/professional income need not pay advance tax. No 234C interest if 12% is paid by 15 June and 36% by 15 September, or if the shortfall is due to capital gains/winnings arising later and paid in the remaining instalments.</p>
<div class="box ex"><b>Advance tax example: Kunal, freelancer (not under 44ADA)</b><p>Estimated tax for FY 2025-26 after TDS: ₹1,20,000. Pay by 15 June ₹18,000; by 15 Sept cumulative ₹54,000 (₹36,000 more); by 15 Dec cumulative ₹90,000 (₹36,000 more); by 15 March ₹1,20,000 (₹30,000 more). If he opts for 44ADA, he may pay ₹1,20,000 by 15 March alone.</p></div>
<h4>Types of assessment</h4>
<table><tr><th>Section</th><th>Type</th><th>Key point</th></tr>
<tr><td>143(1)</td><td>Summary assessment (processing)</td><td>By computer at CPC; only arithmetic errors, incorrect claims apparent from the return, mismatch with Form 26AS/16; intimation within 9 months from end of the FY in which return filed</td></tr>
<tr><td>143(2) → 143(3)</td><td>Scrutiny assessment</td><td>Notice u/s 143(2) within 3 months from end of FY in which return filed; order within 12 months from end of AY (Sec 153)</td></tr>
<tr><td>144</td><td>Best judgment assessment</td><td>If no return, or non-compliance with 142(1)/143(2) notices or special audit 142(2A); AO assesses on his best judgment after giving a show-cause notice</td></tr>
<tr><td>147/148 (with 148A)</td><td>Income escaping assessment (reassessment)</td><td>Notice generally within 3 years from end of AY; up to 5 years if escaped income is ₹50 lakh or more (from 1 Sept 2024); inquiry/hearing u/s 148A first</td></tr>
<tr><td>144B</td><td>Faceless assessment</td><td>Electronic, no physical interface, through the National Faceless Assessment Centre with automated allocation to units; scrutiny and best-judgment assessments are done this way</td></tr></table>
<div class="flow"><div>File return<small>139</small></div><div>E-verify<small>30 days</small></div><div>Processing<small>143(1)</small></div><div>Scrutiny?<small>143(2)/(3), 144B</small></div><div>Refund / demand<small>244A / 156</small></div></div>
<p><b>E-filing steps (PYQ Dec 2019):</b> register on the portal → select the correct ITR form → fill and upload → verify (Aadhaar OTP, net banking, or ITR-V by post).</p>
` }, {
  ex: [
    ['Missed 31 July', 'Concept: belated return and 234F. Situation: Snehal, salaried with total income ₹9 lakh, files her FY 2025-26 return on 20 September 2026. It is a belated return u/s 139(4), she pays late fee ₹5,000 (income above ₹5 lakh), and 234A interest only if some tax was still unpaid. It shows small delays cost a fixed fee.'],
    ['Forgot FD interest', 'Concept: updated return u/s 139(8A). Situation: two years after filing, Mohan notices he forgot ₹80,000 FD interest. He can file an updated return (within 48 months from end of the AY), paying the tax, interest and additional tax of 50% of that (since it is within 24 months). It shows the law offers a paid door to correct mistakes.'],
    ['A notice from the department', 'Concept: 143(1) vs 143(3). Situation: Arjun gets an intimation u/s 143(1) because his return claimed TDS that is not in Form 26AS. That is a computer adjustment. If he later gets a notice u/s 143(2), his case is picked for scrutiny, handled faceless u/s 144B through the portal. It shows the two levels of checking.']
  ],
  w: [
    ['Assessment', 'The process of checking a return and fixing the correct income and tax.'],
    ['Belated return', 'A return filed after the due date u/s 139(1) but within the time allowed u/s 139(4).'],
    ['Revised return', 'A corrected return filed u/s 139(5) after discovering an error.'],
    ['Updated return', 'A return filed u/s 139(8A) to report extra income later, with additional tax.'],
    ['Intimation', 'A computer-generated communication after processing a return u/s 143(1).'],
    ['Scrutiny', 'A detailed examination of a return by the AO after a 143(2) notice.'],
    ['Best judgment', 'Assessment by the AO on available material when the assessee does not cooperate (Sec 144).'],
    ['Reassessment', 'Re-opening an assessment for income that escaped tax (Sec 147).'],
    ['Faceless assessment', 'Fully electronic assessment without meeting the officer (Sec 144B).'],
    ['CPC', 'Centralised Processing Centre in Bengaluru that processes returns.']
  ],
  en: `Now the procedure, the calendar side of tax. First, returns. The original return is under section 139 1. For a normal salaried person or small business without audit, the due date is 31 July. For audit cases and companies, 31 October. For transfer pricing cases, 30 November.
Missed the date? You can file a belated return under 139 4 till 31 December of the assessment year, but you pay a late fee under section 234F, 5 thousand rupees, or only 1 thousand if total income is up to 5 lakh. Made a mistake? File a revised return under 139 5 within the same 31 December limit. Forgot income for years? Use the updated return under 139 8A, now allowed within 48 months from the end of the assessment year, with extra tax of 25 to 70 percent.
Then interest. 234A for late filing, 234B for paying less than 90 percent advance tax, and 234C for delaying instalments. All at 1 percent a month. If the government owes you a refund, it pays half a percent a month under 244A.
Advance tax dates: 15 June 15 percent, 15 September 45 percent, 15 December 75 percent, 15 March 100 percent. Trick: 15, 45, 75, 100. But presumptive 44AD and 44ADA people pay everything by 15 March. A senior citizen with no business income need not pay advance tax.
Finally assessments. 143 1 is summary processing by computer. 143 3 is scrutiny after a 143 2 notice. 144 is best judgment when you do not cooperate. 147 and 148 reopen escaped income, usually within 3 years, or 5 years if 50 lakh or more. And 144B makes it all faceless.
Trap: 75 percent by 15 December is for normal taxpayers. 100 percent by 15 March is for 44AD and 44ADA.`,
  hi: `अब procedure, tax का calendar वाला हिस्सा। पहले returns. Original return section 139 1 में है। बिना audit वाले normal salaried person या छोटे business के लिए due date 31 July. Audit cases और companies के लिए 31 October. Transfer pricing cases के लिए 30 November.
Date miss हो गई? 139 4 में assessment year के 31 December तक belated return file कर सकते हैं, लेकिन section 234F का late fee, 5 हज़ार रुपये, या total income 5 लाख तक हो तो सिर्फ 1 हज़ार। गलती हुई? 139 5 में revised return, उसी 31 December limit के अंदर। सालों तक कोई income भूल गए? 139 8A का updated return, अब assessment year खत्म होने से 48 महीने तक, 25 से 70 percent extra tax के साथ।
फिर interest. 234A late filing के लिए, 234B अगर 90 percent से कम advance tax दिया, और 234C instalments में देरी के लिए। सभी 1 percent महीना। अगर government को आपको refund देना है, तो 244A में आधा percent महीना।
Advance tax dates: 15 June 15 percent, 15 September 45 percent, 15 December 75 percent, 15 March 100 percent. Trick: 15, 45, 75, 100. लेकिन presumptive 44AD और 44ADA वाले सब कुछ 15 March तक देते हैं। बिना business income वाले senior citizen को advance tax नहीं देना।
आखिर में assessments. 143 1 computer से summary processing है। 143 3, 143 2 notice के बाद scrutiny. 144 best judgment, जब आप cooperate नहीं करते। 147 और 148 escaped income को reopen करते हैं, आमतौर पर 3 साल में, या 50 लाख या ज़्यादा हो तो 5 साल। और 144B सब कुछ faceless बनाता है।
Trap: 15 December तक 75 percent normal taxpayers के लिए है। 15 March तक 100 percent 44AD और 44ADA के लिए है।`
});

NEW('p2u10', { h: 'TDS/TCS thresholds for FY 2025-26 (Finance Act 2025)', hy: 0, html: `
<p>Finance Act 2025 raised most TDS thresholds from <b>1 April 2025</b>. Rates below are the usual rates for residents with PAN (without PAN: generally 20% u/s 206AA). Higher TDS/TCS for non-filers (206AB/206CCA) was removed from 1 April 2025.</p>
<table><tr><th>Section</th><th>Payment</th><th>Threshold</th><th>Rate</th></tr>
<tr><td>192</td><td>Salary</td><td>Above exemption limit</td><td>Slab (average rate)</td></tr>
<tr><td>193</td><td>Interest on securities</td><td>₹10,000</td><td>10%</td></tr>
<tr><td>194</td><td>Dividend</td><td>₹10,000 a year (was ₹5,000)</td><td>10%</td></tr>
<tr><td>194A</td><td>Interest by banks/co-op banks/post office</td><td>₹50,000 (₹1,00,000 for senior citizens); others ₹10,000</td><td>10%</td></tr>
<tr><td>194B / 194BB</td><td>Lottery, crossword / horse-race winnings</td><td>Above ₹10,000 per single transaction</td><td>30%</td></tr>
<tr><td>194C</td><td>Contractors</td><td>₹30,000 single / ₹1,00,000 aggregate</td><td>1% (individual/HUF), 2% (others)</td></tr>

<tr><td>194H</td><td>Commission or brokerage</td><td>₹20,000</td><td>2%</td></tr>
<tr><td>194-I</td><td>Rent</td><td>₹50,000 per month or part of a month</td><td>2% P&M / 10% land, building, furniture</td></tr>
<tr><td>194-IA</td><td>Purchase of immovable property (non-agricultural)</td><td>₹50 lakh or more</td><td>1%</td></tr>
<tr><td>194-IB</td><td>Rent paid by individuals/HUF not under audit</td><td>₹50,000 per month</td><td>2%</td></tr>
<tr><td>194J</td><td>Professional fees / technical fees, royalty</td><td>₹50,000 each (was ₹30,000); director's fees: no threshold</td><td>10% / 2%</td></tr>
<tr><td>194K</td><td>Income from mutual-fund units</td><td>₹10,000</td><td>10%</td></tr>
<tr><td>194LA</td><td>Compensation on compulsory acquisition</td><td>₹5,00,000</td><td>10%</td></tr>
<tr><td>194N</td><td>Cash withdrawal from bank</td><td>Above ₹1 crore a year (filers)</td><td>2%</td></tr>
<tr><td>194Q</td><td>Purchase of goods (buyer turnover > ₹10 crore)</td><td>Above ₹50 lakh a year from a seller</td><td>0.1%</td></tr>

<tr><td>194T (new)</td><td>Salary, remuneration, interest, bonus, commission paid by a firm to its partner</td><td>₹20,000 a year</td><td>10%</td></tr></table>
<table><tr><th>TCS</th><th>Item</th><th>Rate / note</th></tr>
<tr><td>206C(1)</td><td>Liquor, tendu leaves, timber, scrap, minerals (coal, lignite, iron ore)</td><td>1% to 5% by item</td></tr>
<tr><td>206C(1F)</td><td>Motor vehicle sale above ₹10 lakh</td><td>1%</td></tr>
<tr><td>206C(1G)</td><td>Foreign remittance under LRS / overseas tour packages</td><td>Threshold raised to ₹10 lakh (was ₹7 lakh); no TCS on education remittance financed by a loan from a financial institution</td></tr>
<tr><td>206C(1H)</td><td>Sale of goods above ₹50 lakh</td><td>Omitted from 1 April 2025 (194Q TDS continues)</td></tr></table>
<div class="box trap"><b>Watch the year</b><p>Older PYQs (e.g., FY 2023-24 questions) use old thresholds: 194J ₹30,000, 194-I ₹2.4 lakh a year, 194H ₹15,000 at 5%, 194-IB 5%. Answer with the law of the year asked.</p></div>
` }, {
  ex: [
    ['Senior citizen\'s FD', 'Concept: 194A threshold. Situation: Mr Kulkarni (67) earns ₹90,000 FD interest from one bank in FY 2025-26. Since the senior-citizen threshold is now ₹1 lakh, the bank deducts no TDS. Last year, with a ₹50,000 limit, TDS would have been cut. It shows how Finance Act 2025 helped retirees\' cash flow.'],
    ['Freelancer\'s invoice', 'Concept: 194J threshold. Situation: a Pune startup pays a freelance designer ₹45,000 in a year for professional work. As it is below ₹50,000, no TDS is needed; if it pays ₹60,000, it must deduct 10% (₹6,000). It shows TDS depends on crossing a limit.'],
    ['Paying rent for your flat', 'Concept: 194-IB. Situation: Aniket, a salaried tenant, pays ₹55,000 a month rent in Koregaon Park. Since rent exceeds ₹50,000 a month, he must deduct 2% TDS and issue Form 16C to the landlord. It shows even individuals sometimes act as tax deductors.']
  ],
  w: [
    ['Deductor', 'The person who pays and must deduct TDS.'],
    ['Deductee', 'The person whose payment is subject to TDS.'],
    ['Collector', 'The seller who collects TCS from the buyer.'],
    ['LRS', 'Liberalised Remittance Scheme: RBI scheme letting residents send money abroad.'],
    ['Aggregate threshold', 'Total payments to one person in a year, above which TDS applies.'],
    ['Sec 206AA', 'Rule requiring higher TDS (generally 20%) when the deductee has no PAN.'],
    ['Form 16C', 'TDS certificate issued by an individual tenant deducting under 194-IB.']
  ],
  en: `This is a quick table for the TDS and TCS limits of financial year 2025 to 26. Finance Act 2025 raised many thresholds from 1 April 2025, so small payments now escape TDS.
Interest from a bank. TDS starts above 50 thousand rupees for normal people and above 1 lakh rupees for senior citizens. The rate is 10 percent. Dividend, TDS above 10 thousand rupees, at 10 percent. Mutual fund income under 194K, also above 10 thousand.
Rent under 194-I. Earlier the limit was 2.4 lakh a year. Now it is 50 thousand rupees per month. Rent paid by an individual under 194-IB, also 50 thousand a month, at 2 percent.
Professional fees under 194J, threshold up from 30 thousand to 50 thousand, rate 10 percent, and 2 percent for technical services. Commission under 194H, 20 thousand, 2 percent. Contractors under 194C, unchanged, 30 thousand single or 1 lakh in the year, 1 or 2 percent.
Lottery winnings above 10 thousand rupees in a single transaction, 30 percent. And a brand new section, 194T, from 1 April 2025. A firm paying salary, interest or commission to its partner above 20 thousand a year must deduct 10 percent.
TCS side. Cars above 10 lakh, 1 percent. Foreign remittances under LRS now have a threshold of 10 lakh rupees. And TCS on sale of goods under 206C 1H was removed, because 194Q TDS already covers it.
Trap: old question papers use old limits. A December 2023 question on rent of 6.55 lakh used the older rules. Always read which year is asked, and answer with that year's law.`,
  hi: `यह financial year 2025-26 की TDS और TCS limits की quick table है। Finance Act 2025 ने 1 April 2025 से कई thresholds बढ़ाए, इसलिए छोटे payments अब TDS से बच जाते हैं।
Bank का interest. Normal लोगों के लिए 50 हज़ार रुपये से ऊपर और senior citizens के लिए 1 लाख रुपये से ऊपर TDS. Rate 10 percent. Dividend पर 10 हज़ार रुपये से ऊपर, 10 percent. 194K में mutual fund income पर भी 10 हज़ार से ऊपर।
194-I में rent. पहले limit 2.4 लाख साल था। अब 50 हज़ार रुपये महीना। 194-IB में individual द्वारा दिया rent, यह भी 50 हज़ार महीना, 2 percent पर।
194J में professional fees, threshold 30 हज़ार से बढ़कर 50 हज़ार, rate 10 percent, और technical services पर 2 percent. 194H में commission, 20 हज़ार, 2 percent. 194C में contractors, कोई बदलाव नहीं, single 30 हज़ार या साल में 1 लाख, 1 या 2 percent.
Single transaction में 10 हज़ार रुपये से ऊपर lottery winnings, 30 percent. और एक बिल्कुल नया section, 194T, 1 April 2025 से। Firm अगर partner को साल में 20 हज़ार से ज़्यादा salary, interest या commission देती है, तो 10 percent काटना होगा।
TCS side. 10 लाख से ऊपर की car पर 1 percent. LRS के तहत foreign remittance का threshold अब 10 लाख रुपये। और 206C 1H का sale of goods पर TCS हटा दिया गया, क्योंकि 194Q का TDS पहले से है।
Trap: पुराने question papers पुरानी limits use करते हैं। December 2023 का 6.55 लाख rent वाला सवाल पुराने rules पर था। हमेशा देखिए कौन सा year पूछा है, और उसी year के law से जवाब दीजिए।`
});
