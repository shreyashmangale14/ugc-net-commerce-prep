/* x2 add-ons for p2u7 — gap-fill sections (Banking & Financial Institutions) */

NEW('p2u7', { h: 'Classification of banks: scheduled vs non-scheduled, functional types, co-operative credit structure', hy: 1, html: `
<div class="vs"><div><h4>Scheduled bank</h4><p class="small">Listed in the <b>Second Schedule of the RBI Act 1934</b> (section 42(6)). Conditions: paid-up capital + reserves of at least <b>₹5 lakh</b>, affairs not run against depositors' interest, and it is a company, corporation or co-operative society. Keeps CRR with RBI, sends regular returns, and in turn can borrow from RBI (LAF, refinance) and join clearing.</p></div><div><h4>Non-scheduled bank</h4><p class="small">A bank under the Banking Regulation Act 1949 that is <b>not</b> in the Second Schedule (capital + reserves below ₹5 lakh, or not included by RBI). Keeps its cash reserve under the BR Act, usually has no regular access to RBI's lending windows. Among commercial banks they are very few (some local area banks); many urban co-operative banks are non-scheduled.</p></div></div>
<p><b>Scheduled banks</b> = scheduled commercial banks (public sector, private sector, foreign, RRBs, small finance banks, payments banks) + scheduled co-operative banks (scheduled UCBs and State Co-operative Banks).</p>
<table><tr><th>Functional type</th><th>What it does</th><th>Indian example</th></tr>
<tr><td><b>Commercial bank</b></td><td>Accepts demand and time deposits, gives mainly short-term (working-capital) loans, creates credit. Also called "cheque-deposit banks"</td><td>SBI, PNB, HDFC Bank</td></tr>
<tr><td><b>Exchange bank</b></td><td>Finances foreign trade and deals in foreign exchange; historically mostly foreign banks</td><td>Foreign banks' Indian branches</td></tr>
<tr><td><b>Industrial / development bank</b></td><td>Medium and long-term loans to industry, underwriting of shares and debentures</td><td>IFCI, old IDBI, SIDBI, SFCs</td></tr>
<tr><td><b>Agricultural bank</b></td><td>Short-term crop loans and long-term land-improvement loans</td><td>PACS, RRBs, land development banks, NABARD (apex)</td></tr>
<tr><td><b>Savings bank</b></td><td>Collects small savings of the public</td><td>Post Office Savings Bank, India Post Payments Bank</td></tr>
<tr><td><b>Indigenous bankers</b></td><td>Family firms that lend and deal in hundis; outside regulation</td><td>Shroffs, Multani, Chettiar, Marwari bankers</td></tr>
<tr><td><b>Central bank</b></td><td>Apex monetary authority; bank of issue and bankers' bank</td><td>RBI</td></tr></table>
<p><b>Co-operative credit structure</b> (federal, member-owned, "one member, one vote"):</p>
<div class="flow"><div>State Co-operative Bank (StCB)<small>apex, state level</small></div><div>District Central Co-operative Bank (DCCB)<small>district level</small></div><div>Primary Agricultural Credit Society (PACS)<small>village level, lends to farmers</small></div></div>
<table><tr><th>Arm</th><th>Structure</th><th>Supervision</th></tr>
<tr><td>Short-term rural credit</td><td>StCB, DCCB, PACS (three-tier; two-tier in some states)</td><td>RBI regulates StCBs and DCCBs; NABARD supervises them; PACS are not banks (they are societies)</td></tr>
<tr><td>Long-term rural credit</td><td>SCARDB (state) and PCARDB (primary), the old "land development banks"</td><td>State co-operative law, NABARD refinance</td></tr>
<tr><td>Urban co-operative banks (UCBs)</td><td>Single tier, in towns; four-tier regulatory framework by size (Tier 1 to 4) since 2022</td><td>RBI (banking functions) + Registrar of Co-operative Societies (management); multi-state ones under the Central Registrar</td></tr></table>
<div class="mini-grid"><div><b>Universal bank</b>One group offers banking, insurance, MF, investment banking (concept accepted after Khan Working Group 1997–98)</div><div><b>Narrow bank</b>Invests deposits only in safe liquid assets like G-secs (Narasimham II idea for weak banks)</div><div><b>Retail vs wholesale banking</b>Small individual customers vs large corporates, governments, other banks</div><div><b>Local Area Bank</b>Small private bank for 3 contiguous districts (1996 scheme); only a couple survive</div></div>
<div class="box trap"><b>Traps</b><p>(1) Scheduled status comes from the <b>RBI Act 1934</b> (Second Schedule), not from the Banking Regulation Act. (2) RRBs, small finance banks and payments banks are <b>scheduled commercial banks</b>. (3) PACS are societies, not banks, and are outside the BR Act definition of a co-operative bank. (4) The ₹5 lakh figure is capital <b>plus reserves</b>.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Statement questions: "Scheduled banks are those included in the Second Schedule of the RBI Act" (true); "Land development banks give short-term credit" (false, they give long-term credit); match DCCB with district level, StCB with state level.</p></div>` }, {
  ex: [
    ['Club membership card', 'A cricket club lets only listed members use the practice nets and borrow kit. A scheduled bank is like a listed member of RBI\'s club: it pays its dues (keeps CRR with RBI, files returns) and in return can borrow from RBI when short of cash. A non-scheduled bank is outside the list, so it cannot use those nets.'],
    ['Farmer\'s three-step ladder', 'Ramesh, a farmer in Nashik, takes a ₹50,000 crop loan from the village PACS. The PACS borrows from the District Central Co-operative Bank, which in turn borrows from the State Co-operative Bank, which gets refinance from NABARD. Money comes down the ladder: state, district, village.'],
    ['One mall, many shops', 'In one HDFC or ICICI branch you can open an account, buy a term policy and invest in a mutual fund. That is universal banking: one group, many financial products, through subsidiaries.']
  ],
  w: [
    ['Second Schedule', 'The list attached to the RBI Act 1934 naming the banks that are scheduled banks.'],
    ['Scheduled bank', 'A bank in the Second Schedule, with capital plus reserves of at least ₹5 lakh, that keeps CRR with RBI and can borrow from it.'],
    ['Non-scheduled bank', 'A bank not in the Second Schedule; no regular access to RBI borrowing windows.'],
    ['PACS', 'Primary Agricultural Credit Society: village-level co-operative giving crop loans.'],
    ['DCCB', 'District Central Co-operative Bank: middle tier of rural co-operative credit.'],
    ['StCB', 'State Co-operative Bank: apex co-operative bank of a state.'],
    ['SCARDB / PCARDB', 'State and Primary Co-operative Agriculture and Rural Development Banks, giving long-term farm loans.'],
    ['Indigenous banker', 'Traditional family moneylender-cum-banker dealing in hundis, like shroffs and Chettiars.'],
    ['Universal banking', 'One financial group offering banking, insurance, investment and other services.'],
    ['Narrow banking', 'Bank that puts its deposits only in very safe, liquid assets such as government securities.']
  ],
  en: `Today let us sort banks into boxes, because UGC loves classification questions.
First box, by law. A scheduled bank is one whose name appears in the Second Schedule of the RBI Act of 1934. To get in, its paid up capital plus reserves must be at least five lakh rupees, and RBI must be satisfied that it is not run against depositors' interest. Think of it as membership of RBI's club. Members keep their cash reserve ratio with RBI and send regular returns, and in return they can borrow from RBI when they are short of money. A non scheduled bank is outside this list. Today almost all commercial banks are scheduled, including RRBs, small finance banks and payments banks. Many small urban co operative banks are non scheduled.
Second box, by function. Commercial banks take deposits and give mostly short term loans. Exchange banks finance foreign trade. Industrial or development banks give long term loans to industry. Agricultural banks serve farmers. Savings banks, like the Post Office, collect small savings. Indigenous bankers are the old shroffs and Chettiars who deal in hundis. And the central bank, RBI, sits on top.
Third box, the co operative ladder. For short term farm credit, think state, district, village. State Co operative Bank at the top, District Central Co operative Bank in the middle, and the Primary Agricultural Credit Society in the village. For long term farm credit there are the old land development banks, now called SCARDB and PCARDB. Urban co operative banks work in towns and face dual control, RBI for banking and the Registrar for management.
Memory trick: S D V, state, district, village, like a staircase.
What does UGC ask? Which Act contains the Second Schedule. The answer is the RBI Act 1934, not the Banking Regulation Act. That is the trap. Another trap: land development banks give long term loans, not short term loans.`,
  hi: `आज banks को अलग अलग डिब्बों में बाँटते हैं, क्योंकि UGC को classification वाले सवाल बहुत पसंद हैं।
पहला डिब्बा, law के हिसाब से. Scheduled bank वह है जिसका नाम RBI Act 1934 की Second Schedule में है। इसमें आने के लिए paid up capital और reserves मिलाकर कम से कम पाँच लाख रुपये होने चाहिए, और RBI को भरोसा होना चाहिए कि bank depositors के हित के ख़िलाफ़ नहीं चल रहा। इसे RBI के club की membership समझिए। Members अपना CRR RBI के पास रखते हैं और returns भेजते हैं, बदले में ज़रूरत पड़ने पर RBI से उधार ले सकते हैं। Non scheduled bank इस list से बाहर है। आज लगभग सभी commercial banks scheduled हैं, RRBs, small finance banks और payments banks भी। कई छोटे urban co operative banks non scheduled हैं।
दूसरा डिब्बा, function के हिसाब से. Commercial banks deposits लेते हैं और ज़्यादातर short term loans देते हैं। Exchange banks foreign trade को finance करते हैं। Industrial या development banks industry को long term loan देते हैं। Agricultural banks किसानों के लिए हैं। Savings banks, जैसे Post Office, छोटी बचत इकट्ठा करते हैं। Indigenous bankers पुराने शराफ़ और चेट्टियार हैं जो हुंडी का काम करते हैं। और सबसे ऊपर central bank, यानी RBI.
तीसरा डिब्बा, co operative सीढ़ी. Short term खेती के loan के लिए याद रखिए, राज्य, ज़िला, गाँव. सबसे ऊपर State Co operative Bank, बीच में District Central Co operative Bank, और गाँव में Primary Agricultural Credit Society यानी PACS. Long term खेती के loan के लिए पुराने land development banks हैं, जिन्हें अब SCARDB और PCARDB कहते हैं। Urban co operative banks शहरों में हैं और उन पर dual control है, banking के लिए RBI और management के लिए Registrar.
Memory trick: S D V, state, district, village, एक सीढ़ी की तरह।
UGC क्या पूछता है? Second Schedule किस Act में है. जवाब है RBI Act 1934, Banking Regulation Act नहीं. यही trap है। दूसरा trap: land development banks long term loan देते हैं, short term नहीं.`
});

NEW('p2u7', { h: 'Credit creation by banks and the lending-rate regimes (PLR to EBLR)', hy: 1, html: `
<p>A commercial bank keeps only a fraction of each deposit as reserve and lends the rest. The loan is spent, lands in another bank as a new deposit, and is lent again. So one <b>primary deposit</b> (cash actually brought in) gives rise to many <b>derivative deposits</b> (deposits created by loans). Hence the saying "loans create deposits".</p>
<div class="formula">Credit (deposit) multiplier = 1 ÷ r &nbsp;&nbsp;|&nbsp;&nbsp; Total deposits = Primary deposit × 1 ÷ r &nbsp;&nbsp;|&nbsp;&nbsp; Credit created = Total deposits − Primary deposit</div>
<table><tr><th>Round</th><th>Deposit (₹)</th><th>Reserve kept at r = 10% (₹)</th><th>Loan given (₹)</th></tr>
<tr><td>Bank A</td><td>1,000</td><td>100</td><td>900</td></tr>
<tr><td>Bank B</td><td>900</td><td>90</td><td>810</td></tr>
<tr><td>Bank C</td><td>810</td><td>81</td><td>729</td></tr>
<tr><td>… all banks</td><td><b>10,000</b></td><td>1,000</td><td><b>9,000</b></td></tr></table>
<p>So with a 10% reserve ratio, ₹1,000 of fresh cash becomes ₹10,000 of deposits and ₹9,000 of new credit. A higher reserve ratio means a smaller multiplier.</p>
<div class="mini-grid"><div><b>Limits on credit creation</b>CRR and SLR set by RBI; banks' extra cash holding</div><div><b>Cash leakage</b>People keep some loan money as cash instead of re-depositing</div><div><b>Demand for loans</b>Banks cannot lend if borrowers do not want credit</div><div><b>Collateral and policy</b>Availability of good security, RBI's credit controls, business conditions</div></div>
<p><b>How banks price loans: the benchmark regimes</b></p>
<div class="flow"><div>PLR<small>1994, freed lending rates above ₹2 lakh</small></div><div>BPLR<small>2003, benchmark PLR; opaque, much lending below it</small></div><div>Base Rate<small>1 July 2010; floor based on cost of funds</small></div><div>MCLR<small>1 April 2016; marginal cost of funds based</small></div><div>EBLR<small>1 Oct 2019; external benchmark</small></div></div>
<table><tr><th>Regime</th><th>Key feature</th></tr>
<tr><td><b>MCLR</b></td><td>Internal benchmark from the bank's <b>marginal</b> cost of funds, negative carry on CRR, operating cost and tenor premium; reset periodically (e.g. yearly). Still used for many corporate loans</td></tr>
<tr><td><b>EBLR</b></td><td>Since 1 October 2019 all new <b>floating-rate</b> loans to individuals (housing, auto, personal) and to MSEs must be linked to an <b>external benchmark</b>: RBI's policy repo rate, or a 3-month / 6-month T-bill yield (FBIL), or another FBIL benchmark. Reset at least once in three months. Faster transmission of repo changes</td></tr>
<tr><td><b>Spread</b></td><td>Lending rate = benchmark + spread (credit risk premium + operating cost); spread can change only on a change in the borrower's credit profile</td></tr></table>
<div class="box trick"><b>Memory trick</b><p>"<b>P</b>lease <b>B</b>ring <b>B</b>ig <b>M</b>angoes <b>E</b>arly": PLR, BPLR, Base rate, MCLR, EBLR, in time order. Most home loans today follow the <b>repo-linked</b> EBLR.</p></div>
<div class="box trap"><b>Traps</b><p>(1) Multiplier uses the reserve ratio, so a <b>cut</b> in CRR <b>raises</b> credit creation. (2) Credit is created from <b>derivative</b> deposits, not primary ones. (3) MCLR is an <b>internal</b> benchmark; EBLR is <b>external</b>. (4) MCLR came in 2016, EBLR in 2019, not the other way round.</p></div>` }, {
  ex: [
    ['Wedding shagun going round', 'Your uncle deposits ₹1,000 shagun money in SBI. SBI keeps ₹100 and lends ₹900 to a tailor, who pays a cloth supplier, who deposits it in PNB. PNB keeps ₹90 and lends ₹810 to someone else. The same ₹1,000 of cash keeps going round until bank deposits total ₹10,000. That is credit creation with a multiplier of 10.'],
    ['Why your home-loan EMI moved quickly', 'Priya has a repo-linked home loan at repo plus 2.75 percent. When the MPC cut the repo rate during 2025, her bank had to reset her rate within three months, so her EMI fell (or the tenure shortened). Her colleague on an old MCLR loan saw the cut much later, because MCLR follows the bank\'s own cost of funds.'],
    ['Leakage at the chai stall', 'If the tailor keeps ₹300 of his ₹900 loan as cash in his gulla instead of depositing it, only ₹600 comes back to the banks. Such cash leakages make actual credit creation smaller than the textbook multiplier.']
  ],
  w: [
    ['Primary deposit', 'Cash actually deposited by a customer in a bank.'],
    ['Derivative deposit', 'A deposit created when a bank loan is credited to an account or re-deposited.'],
    ['Credit multiplier', 'The number of times total deposits can expand for each rupee of reserves: 1 divided by the reserve ratio.'],
    ['Cash leakage', 'Part of loan money held as cash by the public and not re-deposited, reducing credit creation.'],
    ['PLR', 'Prime Lending Rate: rate a bank charged its best borrowers (from 1994).'],
    ['Base Rate', 'Minimum lending rate below which banks could not lend (2010 to 2016 system).'],
    ['MCLR', 'Marginal Cost of Funds based Lending Rate: internal benchmark from April 2016.'],
    ['EBLR', 'External Benchmark Lending Rate: loan rate linked to repo or T-bill yield, from October 2019.'],
    ['Monetary transmission', 'How quickly a change in RBI\'s policy rate reaches bank loan and deposit rates.'],
    ['FBIL', 'Financial Benchmarks India Ltd, which publishes T-bill and other benchmark rates.']
  ],
  en: `Let us see how banks create money out of thin air, legally.
Suppose your uncle deposits one thousand rupees in cash. This is a primary deposit. The bank knows not everyone withdraws at once, so it keeps a part as reserve, say ten percent, that is one hundred rupees, and lends nine hundred. The borrower spends it, and the shopkeeper deposits it in another bank. That bank keeps ninety and lends eight hundred and ten. This goes on and on. At the end, total deposits in the system become ten thousand rupees. The formula is simple: one divided by the reserve ratio. One divided by ten percent is ten. So the multiplier is ten, and new credit created is nine thousand rupees. These loan-made deposits are called derivative deposits.
Memory trick: lower reserve, bigger multiplier. If RBI cuts CRR, banks can create more credit.
But real life has brakes. People keep some cash at home, which is cash leakage. Borrowers may not want loans. Banks need good security. And RBI's controls also limit lending.
Now the second part: how banks fix the loan rate. Remember the order, P B B M E. Prime Lending Rate in 1994. Benchmark PLR in 2003. Base Rate in July 2010. MCLR, the marginal cost of funds based lending rate, from April 2016. And EBLR, the external benchmark, from October 2019. Under EBLR, new floating loans to individuals and small businesses must be linked to an outside benchmark like the repo rate or a treasury bill yield, and reset at least every three months. That is why repo rate cuts reach home loan EMIs much faster now.
What does UGC ask? The credit multiplier formula, the meaning of derivative deposits, and the sequence of lending rate systems. The trap is calling MCLR an external benchmark. MCLR is internal, based on the bank's own costs. EBLR is external.`,
  hi: `चलिए देखते हैं कि bank बिना छापे पैसा कैसे बनाते हैं, पूरी तरह क़ानूनी तरीक़े से।
मान लीजिए आपके चाचा ने एक हज़ार रुपये cash जमा किए। यह primary deposit है। Bank जानता है कि सब लोग एक साथ पैसा नहीं निकालेंगे, इसलिए वह एक हिस्सा reserve में रखता है, मान लीजिए दस percent, यानी सौ रुपये, और नौ सौ रुपये loan दे देता है। Borrower वह पैसा ख़र्च करता है, और दुकानदार उसे दूसरे bank में जमा कर देता है। वह bank नब्बे रखता है और आठ सौ दस loan देता है। यह सिलसिला चलता रहता है। आख़िर में system में कुल deposits दस हज़ार रुपये हो जाते हैं। Formula आसान है: एक भाग reserve ratio. एक भाग दस percent बराबर दस. यानी multiplier दस है, और नया credit नौ हज़ार रुपये बना। Loan से बने इन deposits को derivative deposits कहते हैं।
Memory trick: reserve कम, multiplier बड़ा. अगर RBI CRR घटाता है, तो banks ज़्यादा credit बना सकते हैं।
लेकिन असल ज़िंदगी में brakes भी हैं। लोग कुछ cash घर में रखते हैं, यह cash leakage है। Borrowers को loan की ज़रूरत न हो। Bank को अच्छी security चाहिए। और RBI के controls भी lending को सीमित करते हैं।
अब दूसरा हिस्सा: bank loan rate कैसे तय करते हैं. Order याद रखिए, P B B M E. Prime Lending Rate 1994 में। Benchmark PLR 2003 में। Base Rate July 2010 में। MCLR, यानी marginal cost of funds based lending rate, April 2016 से। और EBLR, external benchmark, October 2019 से। EBLR में individuals और छोटे business के नए floating loans को किसी बाहरी benchmark से जोड़ना ज़रूरी है, जैसे repo rate या treasury bill yield, और कम से कम हर तीन महीने में reset करना होता है। इसीलिए अब repo rate घटने का असर home loan EMI पर जल्दी आता है।
UGC क्या पूछता है? Credit multiplier का formula, derivative deposit का मतलब, और lending rate systems का क्रम. Trap है MCLR को external benchmark कहना. MCLR internal है, bank की अपनी cost पर आधारित. EBLR external है।`
});

NEW('p2u7', { h: 'Financial sector reforms since 1991 (banking, capital market, insurance) and the Banking Laws (Amendment) Act 2025', hy: 1, html: `
<p><b>Why reform?</b> Before 1991 the system suffered from <b>financial repression</b>: very high pre-emption of bank funds by Government (SLR 38.5% and CRR 15% around 1991), administered interest rates, directed credit, weak capital and hidden NPAs, and little competition. Aims of reform: an efficient, profitable, competitive and stable financial sector with operational autonomy, opened to the world in a calibrated way.</p>
<table><tr><th>Area</th><th>Main reforms (1991 onwards)</th></tr>
<tr><td><b>Banking</b> (Narasimham I, 1991)</td><td>Gradual cut in SLR (towards 25%) and CRR; deregulation of deposit and lending rates; <b>prudential norms</b>: income recognition, asset classification and provisioning (IRAC, 1992–93); capital adequacy (Basel I, 8%); entry of new private banks (1993 guidelines) and more foreign banks; DRTs (1993); Board for Financial Supervision in RBI (1994); move from cash credit to loan system</td></tr>
<tr><td><b>Banking</b> (Narasimham II, 1998)</td><td>Higher CRAR (to 10%), stricter NPA norms (90-day rule adopted 2004), mergers of strong banks, narrow banking for weak banks, ARCs and SARFAESI (2002), more autonomy for PSB boards</td></tr>
<tr><td><b>Capital market</b></td><td>SEBI made statutory (1992); Controller of Capital Issues abolished (1992), free pricing of issues; FIIs allowed (1992); NSE screen-based trading (1994); NSDL and dematerialisation (Depositories Act 1996); derivatives trading (2000); rolling settlement, now T+1</td></tr>
<tr><td><b>Money / G-sec / forex</b></td><td>Auction of G-secs at market rates (1992); end of automatic monetisation (ad hoc T-bills ended 1997); LAF (2000); rupee convertible on current account (1994); FEMA 1999 replaced FERA</td></tr>
<tr><td><b>Insurance</b></td><td>Malhotra Committee (1993) → IRDA Act 1999 → private and foreign insurers allowed (FDI cap now raised to 100% as per Budget 2025)</td></tr>
<tr><td><b>Recent</b></td><td>IBC 2016; PSB recapitalisation and mega-mergers (2019–20); PCA framework; scale-based NBFC regulation (2022); co-operative banks under fuller RBI control (BR Amendment 2020)</td></tr></table>
<div class="box tip"><b>Banking Laws (Amendment) Act 2025</b><p>Amends the RBI Act, BR Act, SBI Act and the Banking Companies (Acquisition) Acts; provisions brought into force in phases during 2025.</p>
<ul><li>A depositor can name <b>up to four nominees</b> for deposits (simultaneous or successive); successive only for lockers and safe-custody articles.</li>
<li>"<b>Substantial interest</b>" threshold for a person's shareholding raised from ₹5 lakh (fixed in 1968) to <b>₹2 crore</b>.</li>
<li>Tenure of directors (other than chairman and whole-time directors) of co-operative banks raised from 8 to <b>10 years</b>.</li>
<li>Unclaimed dividends, shares, interest and bond redemption amounts of PSBs can go to the <b>IEPF</b>.</li>
<li>PSBs get freedom to decide statutory auditors' pay; reporting dates for banks to RBI become the 15th and last day of the month (instead of alternate Fridays).</li></ul></div>
<div class="box trap"><b>Traps</b><p>(1) Narasimham I (1991) = <b>first-generation</b> reforms; Narasimham II (1998) = <b>second-generation</b>. (2) IRAC prudential norms and Basel I came under Narasimham I. (3) Abolition of the Controller of Capital Issues and SEBI's statutory status are both 1992. (4) The 4-nominee rule is from the 2025 amendment; earlier only one nominee was allowed.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Chronology of Acts and reforms (SEBI Act 1992, Depositories Act 1996, IRDA Act 1999, FEMA 1999, SARFAESI 2002, PFRDA Act 2013, IBC 2016) and "which is not a feature of banking reforms" type questions.</p></div>` }, {
  ex: [
    ['From a strict joint family to freedom', 'Before 1991 a bank was like a son who had to hand most of his salary to the head of the family: about half of every ₹100 of deposits went into CRR and SLR, and interest rates were fixed for him. Reforms let him keep more, decide his own rates and compete with new private brothers like HDFC Bank and ICICI Bank.'],
    ['Four nominees for one FD', 'Sunita has a ₹10 lakh FD. Under the 2025 amendment she can name her husband 40 percent, son 30 percent, daughter 20 percent and mother 10 percent as simultaneous nominees. Earlier only one person could be the nominee and family members often had to run to court.'],
    ['Paper shares to demat', 'Your grandfather kept share certificates in a steel trunk and once lost one in a flood. After the Depositories Act 1996 and NSDL, your shares sit in a demat account like money in a bank account, and settlement has moved to T plus 1.']
  ],
  w: [
    ['Financial repression', 'Government policies that hold down interest rates and force banks to fund it, harming efficiency.'],
    ['Pre-emption of resources', 'Part of bank deposits locked compulsorily in CRR and SLR.'],
    ['Prudential norms', 'Rules on income recognition, asset classification, provisioning and capital to keep banks safe.'],
    ['IRAC', 'Income Recognition and Asset Classification norms introduced in 1992-93.'],
    ['Deregulation of interest rates', 'Letting banks fix their own deposit and lending rates instead of RBI fixing them.'],
    ['Controller of Capital Issues', 'Pre-1992 government office that approved and priced share issues; abolished in 1992.'],
    ['Dematerialisation', 'Turning paper share certificates into electronic holdings in a demat account.'],
    ['Substantial interest', 'Shareholding in a company above a set limit, now ₹2 crore, that triggers restrictions under the BR Act.'],
    ['Successive nomination', 'Nominees who get the money one after another in a stated order.'],
    ['IEPF', 'Investor Education and Protection Fund, which receives unclaimed dividends and shares.']
  ],
  en: `Imagine the Indian financial system before 1991 as a strict joint family. The head, the Government, took most of the bank's earnings. Around 1991, the SLR was about thirty eight and a half percent and the CRR about fifteen percent. So roughly half of every deposit was locked up. Interest rates were fixed from above, and bad loans were hidden. Economists call this financial repression.
Then came the 1991 crisis and the Narasimham Committee. Its first report, in 1991, gave the first generation reforms. SLR and CRR were cut step by step. Interest rates were freed. Prudential norms came in, meaning income recognition, asset classification and provisioning, so banks had to show bad loans honestly. Capital adequacy of eight percent under Basel One. New private banks were allowed from 1993, and debt recovery tribunals were set up.
The second Narasimham report in 1998 gave second generation reforms: higher capital adequacy, stricter NPA rules, mergers of strong banks, and the idea of narrow banking for weak banks. Later came SARFAESI in 2002 and IBC in 2016.
The capital market changed too. SEBI became statutory in 1992, and the Controller of Capital Issues was abolished the same year, so companies could price their own issues. NSE brought screen trading, NSDL brought demat, and derivatives started in 2000. Insurance opened after the Malhotra Committee and the IRDA Act of 1999.
Now a current update. The Banking Laws Amendment Act of 2025 lets a depositor name up to four nominees. It raised the substantial interest limit from five lakh to two crore rupees, and extended co operative bank directors' tenure from eight to ten years. Unclaimed PSB dividends and shares can go to the IEPF.
UGC asks which committee gave first generation reforms. The answer is Narasimham One, 1991. The trap is mixing up the two Narasimham reports, and forgetting that SEBI became statutory in 1992.`,
  hi: `1991 से पहले के Indian financial system को एक सख़्त joint family समझिए। मुखिया, यानी Government, bank की ज़्यादातर कमाई ले लेता था। 1991 के आसपास SLR लगभग साढ़े अड़तीस percent और CRR लगभग पंद्रह percent था। यानी हर deposit का लगभग आधा हिस्सा बंद पड़ा रहता था। Interest rates ऊपर से तय होते थे, और bad loans छिपाए जाते थे। Economists इसे financial repression कहते हैं।
फिर आया 1991 का crisis और Narasimham Committee. उसकी पहली report, 1991 में, first generation reforms लेकर आई। SLR और CRR धीरे धीरे घटाए गए। Interest rates आज़ाद किए गए। Prudential norms आए, यानी income recognition, asset classification और provisioning, ताकि banks bad loans ईमानदारी से दिखाएँ। Basel One के तहत आठ percent capital adequacy. 1993 से नए private banks को अनुमति मिली, और debt recovery tribunals बने।
1998 की दूसरी Narasimham report ने second generation reforms दिए: ज़्यादा capital adequacy, सख़्त NPA नियम, मज़बूत banks का merger, और कमज़ोर banks के लिए narrow banking का idea. बाद में 2002 में SARFAESI और 2016 में IBC आए।
Capital market भी बदला। SEBI 1992 में statutory बना, और उसी साल Controller of Capital Issues ख़त्म हुआ, ताकि companies अपने issue का price ख़ुद तय करें। NSE ने screen trading दी, NSDL ने demat, और 2000 में derivatives शुरू हुए। Malhotra Committee और IRDA Act 1999 के बाद insurance खुला।
अब एक current update. Banking Laws Amendment Act 2025 के तहत depositor चार nominees तक रख सकता है। Substantial interest की सीमा पाँच लाख से बढ़ाकर दो करोड़ रुपये की गई, और co operative bank directors का tenure आठ से दस साल हुआ। PSBs के unclaimed dividends और shares IEPF में जा सकते हैं।
UGC पूछता है कि first generation reforms किस committee ने दिए. जवाब है Narasimham One, 1991. Trap है दोनों Narasimham reports को मिला देना, और यह भूल जाना कि SEBI 1992 में statutory बना।`
});

NEW('p2u7', { h: 'Financial inclusion delivery: Lead Bank Scheme, SHG-bank linkage, BCs, KCC, PMJDY, FI-Index', hy: 1, html: `
<p>Financial inclusion needs a <b>channel</b> (how the bank reaches the village), a <b>product</b> (basic account, small credit, insurance, pension) and <b>usage</b>. India built these step by step.</p>
<table><tr><th>Initiative</th><th>Year</th><th>Key point</th></tr>
<tr><td><b>Lead Bank Scheme</b></td><td>1969</td><td>Gadgil Study Group idea, worked out by the Nariman Committee: one bank leads credit planning in each district (District Consultative Committee, district credit plan)</td></tr>
<tr><td><b>Priority sector lending</b></td><td>1972 (formal)</td><td>Agriculture, MSEs, education, housing, weaker sections etc.; target 40% of adjusted net bank credit for domestic banks (verify current sub-targets)</td></tr>
<tr><td><b>SHG-Bank Linkage Programme</b></td><td>1992</td><td>NABARD pilot: banks lend to Self-Help Groups (10–20 members, mostly women) without collateral, using group guarantee and peer pressure</td></tr>
<tr><td><b>Kisan Credit Card</b></td><td>1998</td><td>R.V. Gupta Committee; revolving crop credit; extended to animal husbandry and fisheries (2018–19); interest subvention for prompt repayment</td></tr>
<tr><td><b>No-frills / BSBD account</b></td><td>2005 / 2012</td><td>Basic Savings Bank Deposit Account: zero minimum balance, free basic services</td></tr>
<tr><td><b>Business Correspondent model</b></td><td>2006</td><td>Khan Committee: agents (kirana owners, retired staff, CSCs) do banking at doorstep for the bank ("bank mitra"); Business Facilitators only refer customers</td></tr>
<tr><td><b>PMJDY</b></td><td>28 Aug 2014</td><td>Zero-balance account, RuPay debit card, accident cover ₹2 lakh (for accounts opened after 28 Aug 2018), overdraft up to ₹10,000; base for DBT</td></tr>
<tr><td><b>JAM trinity</b></td><td>2015 on</td><td>Jan Dhan + Aadhaar + Mobile → Direct Benefit Transfer, AePS, UPI</td></tr>
<tr><td><b>Social security trio</b></td><td>9 May 2015</td><td>PMSBY (accident cover ₹2 lakh, ₹20 a year), PMJJBY (life cover ₹2 lakh, ₹436 a year), APY (pension ₹1,000 to ₹5,000 a month after 60)</td></tr>
<tr><td><b>NSFI</b></td><td>2019–24</td><td>National Strategy for Financial Inclusion by RBI (with FSDC sub-committee)</td></tr>
<tr><td><b>FI-Index</b></td><td>Aug 2021</td><td>RBI's annual index, 0 to 100; three parameters: <b>Access 35%, Usage 45%, Quality 20%</b>; published each July for the year to March (value about 67 for March 2025, verify)</td></tr></table>
<div class="box trick"><b>Memory trick</b><p>FI-Index weights "<b>A-U-Q = 35-45-20</b>": usage carries the most weight, because an account that is never used does not include anyone. Quality covers financial literacy, consumer protection and service gaps.</p></div>
<div class="box trap"><b>Traps</b><p>(1) The Lead Bank Scheme (1969) is older than RRBs (1975). (2) SHG-bank linkage was started by <b>NABARD</b>, not RBI or SIDBI. (3) BCs can open accounts and handle cash for the bank; BFs cannot handle cash. (4) Rangarajan Committee (2008) defined financial inclusion; Khan Committee (2005–06) recommended BCs.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Match schemes with years (PMJDY 2014, MUDRA 2015, Stand-Up India 2016, PMVVY 2017) and the definition of financial inclusion ("access to appropriate financial products at affordable cost for weaker sections and low-income groups").</p></div>` }, {
  ex: [
    ['The kirana bank mitra', 'In a village near Sitapur, the local kirana owner is a Business Correspondent of Bank of Baroda. With a biometric device he lets Kamla Devi withdraw ₹2,000 of her PM-Kisan money using her Aadhaar thumbprint, without travelling 15 km to the branch. That is the BC model plus AePS.'],
    ['Women\'s SHG and the sewing machines', 'Twelve women in a Kerala village save ₹100 each per month for a year, so the group has about ₹14,400. Seeing their regular savings and repayments, the bank lends the group ₹1.5 lakh without collateral. They buy sewing machines; peer pressure keeps repayment above 95 percent.'],
    ['Usage counts more than opening', 'If a family opens a Jan Dhan account but never puts a rupee in it, they are on paper but not really included. That is why RBI\'s FI-Index gives the biggest weight, 45 percent, to usage.']
  ],
  w: [
    ['Lead Bank Scheme', 'Scheme (1969) giving one bank the lead role in credit planning for each district.'],
    ['Self-Help Group (SHG)', 'Small group of 10 to 20 people, mostly women, who save together and borrow from banks as a group.'],
    ['Business Correspondent (BC)', 'Agent appointed by a bank to provide basic banking services at the customer\'s doorstep.'],
    ['Business Facilitator', 'Agent who only refers customers and helps with paperwork; cannot handle cash.'],
    ['Kisan Credit Card', 'Revolving credit card-type loan facility for farmers\' crop and allied needs.'],
    ['BSBD account', 'Basic Savings Bank Deposit Account with no minimum balance.'],
    ['JAM trinity', 'Jan Dhan accounts, Aadhaar and Mobile phones used together for direct benefit transfer.'],
    ['Direct Benefit Transfer', 'Government subsidies paid straight into beneficiaries\' bank accounts.'],
    ['FI-Index', 'RBI\'s 0 to 100 index of financial inclusion based on access, usage and quality.'],
    ['Overdraft', 'Permission to withdraw more than the account balance, up to a limit.']
  ],
  en: `Financial inclusion means bringing the bank to people who were left out, like a small farmer, a daily wage worker or a housewife in a village. The idea is affordable access to basic financial services. Let us see how India built the road, step by step.
It began with the Lead Bank Scheme in 1969, right after bank nationalisation. Each district got one lead bank to plan credit for that area. In 1972 priority sector lending was formalised, so banks had to lend to farmers, small businesses and weaker sections. Today the target for domestic banks is forty percent of adjusted net bank credit.
In 1992 NABARD started the SHG bank linkage programme. A group of ten to twenty women save together, and the bank lends to the group without collateral. The group itself acts as the guarantee. In 1998 came the Kisan Credit Card for farmers.
But branches cannot reach every village. So in 2006, on the Khan Committee's advice, RBI allowed Business Correspondents. The local kirana owner becomes a bank mitra and lets you deposit and withdraw cash at his shop.
Then the big push. Pradhan Mantri Jan Dhan Yojana on the twenty eighth of August 2014 gave zero balance accounts, a RuPay card, accident cover and a small overdraft. With Aadhaar and mobile phones, this became the JAM trinity, used for direct benefit transfer. In 2015 came the three social security schemes, PMSBY, PMJJBY and Atal Pension Yojana.
How do we measure progress? RBI's Financial Inclusion Index, started in 2021, from zero to one hundred. It has three parts: access thirty five percent, usage forty five percent, quality twenty percent. Trick: A U Q, thirty five, forty five, twenty.
What does UGC ask? Which body started SHG bank linkage. The answer is NABARD. And the trap: the Lead Bank Scheme of 1969 is older than RRBs of 1975. Also, usage, not access, has the highest weight in the index.`,
  hi: `Financial inclusion का मतलब है bank को उन लोगों तक पहुँचाना जो छूट गए थे, जैसे छोटा किसान, दिहाड़ी मज़दूर या गाँव की गृहिणी. मूल idea है basic financial services तक सस्ती पहुँच. चलिए देखते हैं भारत ने यह सड़क क़दम दर क़दम कैसे बनाई।
शुरुआत हुई 1969 की Lead Bank Scheme से, bank nationalisation के ठीक बाद. हर ज़िले को एक lead bank मिला जो उस इलाक़े के credit की planning करे। 1972 में priority sector lending औपचारिक हुआ, ताकि banks किसानों, छोटे business और कमज़ोर वर्गों को loan दें। आज domestic banks के लिए target है adjusted net bank credit का चालीस percent.
1992 में NABARD ने SHG bank linkage programme शुरू किया। दस से बीस महिलाओं का group साथ में बचत करता है, और bank बिना collateral के group को loan देता है। Group ख़ुद guarantee का काम करता है। 1998 में किसानों के लिए Kisan Credit Card आया।
लेकिन हर गाँव में branch नहीं खुल सकती. इसलिए 2006 में Khan Committee की सलाह पर RBI ने Business Correspondents की अनुमति दी। गाँव का किराना वाला bank mitra बन जाता है और अपनी दुकान पर cash जमा और निकासी करवाता है।
फिर आया बड़ा push. अट्ठाईस August 2014 को प्रधानमंत्री जन धन योजना ने zero balance account, RuPay card, accident cover और छोटा overdraft दिया। Aadhaar और mobile के साथ यह बना JAM trinity, जिससे direct benefit transfer होता है। 2015 में तीन social security schemes आईं, PMSBY, PMJJBY और Atal Pension Yojana.
Progress कैसे नापें? RBI का Financial Inclusion Index, 2021 से, शून्य से सौ तक. इसके तीन हिस्से हैं: access पैंतीस percent, usage पैंतालीस percent, quality बीस percent. Trick: A U Q, पैंतीस, पैंतालीस, बीस.
UGC क्या पूछता है? SHG bank linkage किसने शुरू किया. जवाब है NABARD. और trap: 1969 की Lead Bank Scheme 1975 के RRBs से पुरानी है। साथ ही index में सबसे ज़्यादा weight usage का है, access का नहीं।`
});

NEW('p2u7', { h: 'Internet and mobile banking, and newer digital rails (CTS, BBPS, *99#, UPI Lite, Account Aggregator)', hy: 0, html: `
<p><b>Internet (online / e-) banking</b> lets customers use bank services through the bank's website or app, without visiting a branch. RBI classifies internet banking at three levels:</p>
<table><tr><th>Level</th><th>What the customer can do</th></tr>
<tr><td><b>Informational</b></td><td>Only read: product details, interest rates, branch list (lowest risk)</td></tr>
<tr><td><b>Communicative</b></td><td>Limited interaction: see balance and statements, send requests or e-mail; no money moves</td></tr>
<tr><td><b>Transactional</b></td><td>Full: fund transfer, bill payment, FD opening, loan application (highest risk, strongest security)</td></tr></table>
<div class="vs"><div><h4>Advantages</h4><p class="small">24×7 access from anywhere; lower cost per transaction for the bank; faster transfers (NEFT and RTGS both run 24×7 since Dec 2019 / Dec 2020); easy tracking; online-only (neo) banks can offer better rates.</p></div><div><h4>Disadvantages</h4><p class="small">Cyber fraud (phishing, vishing, SIM swap, malware); needs internet and digital literacy; no face-to-face help for complex issues; outages; elderly and rural users left behind.</p></div></div>
<p><b>Mobile banking</b> = banking through a phone: app-based, SMS, or <b>USSD (*99#)</b> that works even on a basic feature phone without internet.</p>
<table><tr><th>Rail / product</th><th>Fact</th></tr>
<tr><td><b>CTS</b> (Cheque Truncation System)</td><td>Image of the cheque travels instead of the paper; started in Delhi (2008); <b>continuous clearing</b> with settlement on realisation introduced in phases from <b>4 October 2025</b>, so cheques clear within hours instead of next day</td></tr>
<tr><td><b>Positive Pay</b></td><td>Customer pre-confirms key details of big cheques (₹50,000 and above) to stop fraud (2021)</td></tr>
<tr><td><b>BBPS</b> (Bharat Bill Payment System)</td><td>NPCI's interoperable bill-payment system (electricity, water, DTH, loan EMI)</td></tr>
<tr><td><b>AePS</b></td><td>Aadhaar-enabled payment system: cash withdrawal and balance check with fingerprint at a BC point</td></tr>
<tr><td><b>UPI Lite / UPI 123PAY</b></td><td>UPI Lite: small-value payments from an on-device wallet without PIN; UPI 123PAY: UPI for feature phones (IVR, missed call, sound)</td></tr>
<tr><td><b>Account Aggregator</b></td><td>RBI-regulated NBFC-AA (framework 2016, live September 2021) that moves your financial data from one institution to another <b>only with your consent</b>; it cannot see or store the data</td></tr>
<tr><td><b>Digital Banking Units</b></td><td>75 DBUs in 75 districts launched in October 2022 for self-service digital banking</td></tr>
<tr><td><b>Digital Lending Directions</b></td><td>RBI rules (2022, consolidated 2025): loans disbursed and repaid directly between bank / NBFC and the borrower, Key Fact Statement, cooling-off period</td></tr></table>
<div class="box tip"><b>Legal and safety frame</b><p>Payment systems are authorised and supervised by RBI under the <b>Payment and Settlement Systems Act 2007</b>; NPCI (2008) is an umbrella body promoted by RBI and IBA. Customer liability rules: report an unauthorised electronic transaction within <b>3 working days</b> and your liability is zero if the fault is the bank's or a third party's. Cyber fraud can be reported on the national helpline <b>1930</b>.</p></div>
<div class="box trap"><b>Traps</b><p>(1) *99# (USSD) works <b>without internet</b>. (2) Account Aggregators are <b>NBFCs regulated by RBI</b>, not SEBI, and are data-blind. (3) NPCI is not a government department; it is a not-for-profit company (section 8). (4) The lowest level of internet banking is informational, the highest transactional.</p></div>` }, {
  ex: [
    ['Three levels like a shop window', 'Looking through a sweet shop\'s glass at the price list is informational banking. Asking the shopkeeper whether your order is ready is communicative. Actually paying and taking the box home is transactional, where money moves and the most security is needed.'],
    ['Account Aggregator for a home loan', 'Rohit applies for a ₹30 lakh home loan. Instead of printing six months of bank statements and his MF and EPF details, he approves a consent request on an Account Aggregator app. The data flows from his bank and fund house to the lender for that one purpose and time, and the AA itself cannot read it.'],
    ['Feature phone, no internet', 'Shyamlal in a hill village has a basic phone. He dials *99# or uses UPI 123PAY by calling a number, and sends ₹500 to his son in Delhi without any smartphone or data pack.']
  ],
  w: [
    ['Internet banking', 'Using a bank\'s services through its website or app.'],
    ['Transactional internet banking', 'The level of online banking where funds can actually be transferred.'],
    ['USSD', 'Unstructured Supplementary Service Data: menu-based service via codes like *99#, works without internet.'],
    ['Cheque truncation', 'Stopping the physical cheque at the presenting bank and sending only its electronic image.'],
    ['Positive Pay', 'Fraud-check system where the issuer confirms big cheque details in advance.'],
    ['BBPS', 'Bharat Bill Payment System: one network for paying all kinds of bills.'],
    ['Account Aggregator', 'RBI-licensed NBFC that transfers a person\'s financial data with consent.'],
    ['Phishing', 'Fake e-mails, messages or websites that trick people into giving passwords or OTPs.'],
    ['SIM swap', 'Fraud where a criminal gets a duplicate of your SIM to receive your OTPs.'],
    ['PSS Act 2007', 'Payment and Settlement Systems Act, under which RBI regulates payment systems.']
  ],
  en: `Think of how a sweet shop works, and you will understand the three levels of internet banking. Looking at the price list through the glass is informational. You only read about products and rates. Asking the shopkeeper whether your order is ready is communicative. You can check your balance or send a request, but no money moves. Actually paying and taking the box is transactional. Here money moves, so security must be the strongest. Trick: I C T, informational, communicative, transactional, from lowest to highest.
Internet banking gives twenty four by seven access, lower cost and speed. NEFT and RTGS both work round the clock now. But the risks are phishing, fake calls, SIM swap fraud and malware, and many elderly or rural users still struggle.
Mobile banking can be through an app, SMS, or USSD, the star ninety nine hash code, which works on a basic phone without internet. UPI 123PAY also brings UPI to feature phones, and UPI Lite handles small payments without a PIN.
Some newer rails are worth knowing. Cheque truncation means only the image of the cheque travels. From October 2025 RBI moved to continuous clearing, so cheques clear in a few hours. Positive Pay asks you to confirm big cheque details in advance. BBPS lets you pay any bill on one network. AePS lets you withdraw cash with your fingerprint at a bank mitra. And the Account Aggregator, live since 2021, is an RBI regulated NBFC that carries your financial data from one place to another only with your consent, and it cannot read the data itself.
All these payment systems are regulated by RBI under the Payment and Settlement Systems Act of 2007.
What does UGC ask? The types of cyber attacks in mobile banking, the challenges of digital banking, and who regulates payment systems. The trap is saying Account Aggregators are regulated by SEBI. They are NBFCs under RBI.`,
  hi: `एक मिठाई की दुकान के बारे में सोचिए, तो internet banking के तीन levels समझ आ जाएँगे। शीशे से price list देखना informational है। आप सिर्फ़ products और rates पढ़ते हैं। दुकानदार से पूछना कि आपका order तैयार है या नहीं, communicative है। आप balance देख सकते हैं या request भेज सकते हैं, पर पैसा नहीं हिलता। असल में पैसे देकर डिब्बा ले जाना transactional है। यहाँ पैसा चलता है, इसलिए security सबसे मज़बूत चाहिए। Trick: I C T, informational, communicative, transactional, नीचे से ऊपर.
Internet banking चौबीसों घंटे सुविधा, कम cost और speed देता है। NEFT और RTGS दोनों अब round the clock चलते हैं। लेकिन ख़तरे हैं phishing, fake calls, SIM swap fraud और malware, और कई बुज़ुर्ग या गाँव के लोग अभी भी परेशान होते हैं।
Mobile banking app से, SMS से, या USSD से हो सकती है, यानी star निन्यानवे hash code, जो बिना internet के साधारण phone पर चलता है। UPI 123PAY feature phones पर UPI लाता है, और UPI Lite छोटे payments बिना PIN के करता है।
कुछ नई rails भी जानिए। Cheque truncation में सिर्फ़ cheque की image जाती है। October 2025 से RBI ने continuous clearing शुरू की, जिससे cheque कुछ घंटों में clear होता है। Positive Pay में बड़े cheque की details पहले से confirm करनी होती हैं। BBPS से एक ही network पर हर bill भर सकते हैं। AePS से bank mitra के पास fingerprint से cash निकाल सकते हैं। और Account Aggregator, जो 2021 से live है, RBI regulated NBFC है जो आपकी consent से ही आपका financial data एक जगह से दूसरी जगह ले जाता है, और ख़ुद data पढ़ नहीं सकता।
ये सभी payment systems RBI, Payment and Settlement Systems Act 2007 के तहत regulate करता है।
UGC क्या पूछता है? Mobile banking में cyber attacks के प्रकार, digital banking की चुनौतियाँ, और payment systems को कौन regulate करता है. Trap है यह कहना कि Account Aggregators SEBI के अधीन हैं. वे RBI के अधीन NBFCs हैं।`
});

NEW('p2u7', { h: 'Risk classification, risk management and insurability of risk (with reinsurance types)', hy: 1, html: `
<p><b>Risk</b> = uncertainty about a loss. <b>Peril</b> = the cause of loss (fire, theft, flood). <b>Hazard</b> = a condition that raises the chance or size of loss.</p>
<table><tr><th>Basis</th><th>Type A</th><th>Type B</th></tr>
<tr><td>Outcome</td><td><b>Pure risk</b>: only loss or no loss (fire, death, theft) — insurable</td><td><b>Speculative risk</b>: loss, no loss or gain (betting, share trading, new business) — not insurable</td></tr>
<tr><td>Change in economy</td><td><b>Static risk</b>: arises even in an unchanging economy (fire, dishonesty)</td><td><b>Dynamic risk</b>: from changes in tastes, technology, prices</td></tr>
<tr><td>Who is affected</td><td><b>Fundamental risk</b>: hits large groups at once (war, inflation, earthquake) — usually Govt / social schemes</td><td><b>Particular risk</b>: hits individuals (car theft, house fire) — commonly insured</td></tr>
<tr><td>Measurability</td><td><b>Financial risk</b>: loss can be measured in money</td><td><b>Non-financial risk</b>: cannot be measured in money (sentimental loss)</td></tr></table>
<div class="mini-grid"><div><b>Physical hazard</b>Tangible condition: wet floor, faulty wiring</div><div><b>Moral hazard</b>Dishonesty: deliberately causing or inflating a loss</div><div><b>Morale hazard</b>Carelessness because one is insured</div><div><b>Adverse selection</b>Higher-risk people are more likely to buy cover</div></div>
<p><b>Risk management process</b></p>
<div class="flow"><div>Identify<small>list exposures</small></div><div>Measure<small>frequency and severity</small></div><div>Choose technique<small>avoid, reduce, retain, transfer</small></div><div>Implement<small>buy cover, install controls</small></div><div>Monitor<small>review regularly</small></div></div>
<table><tr><th>Technique</th><th>Best when</th><th>Example</th></tr>
<tr><td><b>Avoidance</b></td><td>High frequency, high severity</td><td>Not starting a fireworks godown</td></tr>
<tr><td><b>Reduction / control</b></td><td>High frequency, low severity</td><td>Fire extinguishers, CCTV, safe driving</td></tr>
<tr><td><b>Retention</b> (self-insurance)</td><td>Low frequency, low severity</td><td>Bearing a broken phone screen yourself, deductibles</td></tr>
<tr><td><b>Transfer</b> (insurance, hedging, contracts)</td><td>Low frequency, high severity</td><td>Fire policy on a factory, term insurance</td></tr></table>
<div class="box tip"><b>Requisites of an insurable risk</b><ul>
<li>Large number of similar (homogeneous) exposure units, so the law of large numbers works</li>
<li>Loss must be <b>accidental and unintentional</b> (otherwise moral hazard)</li>
<li>Loss must be <b>definite and measurable</b> in money (time, place, cause, amount)</li>
<li>Chance of loss must be <b>calculable</b>; loss not too predictable (wear and tear, inherent vice like fruit rotting are excluded)</li>
<li>Loss should not be <b>catastrophic</b> to the insurer (too many units hit at once)</li>
<li>Premium must be <b>economically affordable</b></li></ul></div>
<table><tr><th>Reinsurance type</th><th>Meaning</th></tr>
<tr><td><b>Facultative</b></td><td>Risk-by-risk; reinsurer may accept or reject each one</td></tr>
<tr><td><b>Treaty</b></td><td>Standing agreement covering a whole class of business automatically</td></tr>
<tr><td><b>Proportional</b> (quota share, surplus)</td><td>Premium and losses shared in a fixed ratio</td></tr>
<tr><td><b>Non-proportional</b> (excess of loss, stop loss)</td><td>Reinsurer pays only losses above a set limit</td></tr>
<tr><td><b>Retrocession</b></td><td>A reinsurer reinsuring part of its own risk</td></tr></table>
<p>The insurer passing on risk is the <b>ceding company (cedant)</b>; the share kept is its <b>retention</b>. In India, insurers must cede a set share of general business to the national reinsurer <b>GIC Re</b> (obligatory cession; rate fixed yearly by IRDAI, verify).</p>
<div class="box trap"><b>Traps</b><p>(1) Only <b>pure</b> risks are insurable; speculative risks are not. (2) Moral hazard = dishonesty; <b>morale</b> hazard = carelessness. (3) War and nuclear risks are fundamental and usually excluded. (4) Reinsurance (insurer to reinsurer) is different from co-insurance (several insurers share one risk with the insured).</p></div>
<div class="box pyq"><b>PYQ angle</b><p>"Which risk is not insurable?" (speculative risk, gambling loss); "Insurance for insurers is called…" (reinsurance); match facultative with risk-by-risk and treaty with automatic.</p></div>` }, {
  ex: [
    ['Phone screen vs house fire', 'A cracked phone screen costs ₹3,000 and you can bear it yourself, so you retain the risk. A fire that destroys your ₹40 lakh flat is rare but ruinous, so you transfer it by buying a home insurance policy. Low severity: retain; high severity, low frequency: transfer.'],
    ['Shares are not insurable', 'Buying Infosys shares may give you a profit or a loss. This is a speculative risk, so no insurer will cover your trading loss. But your scooter being stolen can only bring a loss, which is a pure risk, so motor insurance covers it.'],
    ['Big insurer, bigger umbrella', 'An insurer covers a ₹2,000 crore refinery. It keeps ₹200 crore of the risk and passes the rest to GIC Re and foreign reinsurers. If the refinery burns, the reinsurers pay their shares. That is reinsurance, insurance for the insurer.']
  ],
  w: [
    ['Pure risk', 'Risk with only two outcomes, loss or no loss; insurable.'],
    ['Speculative risk', 'Risk that can bring loss, no change or gain, like trading or gambling; not insurable.'],
    ['Fundamental risk', 'Risk that affects a whole society at once, like war or inflation.'],
    ['Particular risk', 'Risk that affects an individual, like theft of your car.'],
    ['Peril', 'The actual cause of a loss, such as fire or flood.'],
    ['Moral hazard', 'Dishonest behaviour that increases loss, like setting fire to one\'s own shop.'],
    ['Morale hazard', 'Careless behaviour because one is insured, like leaving the car unlocked.'],
    ['Inherent vice', 'A quality of goods that makes them decay on their own, like fruit rotting; not insurable.'],
    ['Ceding company', 'The insurer that passes part of its risk to a reinsurer.'],
    ['Retrocession', 'Reinsurance bought by a reinsurer for its own accepted risks.'],
    ['Facultative reinsurance', 'Reinsurance arranged separately for each individual risk.'],
    ['Treaty reinsurance', 'Standing agreement under which a whole class of risks is automatically reinsured.']
  ],
  en: `Let us talk about risk, the raw material of insurance. Risk simply means uncertainty about a loss. The cause of the loss, like fire or theft, is called a peril. A condition that makes loss more likely is called a hazard.
Now the most important split. Pure risk has only two outcomes, loss or no loss. Your house may burn or it may not. You never gain. Speculative risk has three outcomes, loss, no change or gain, like buying shares or betting on a cricket match. Insurance covers only pure risk. Nobody will insure your share trading loss.
Other splits. Static risks happen even in a steady economy, like fire. Dynamic risks come from change, like new technology. Fundamental risks hit everybody together, like war or inflation. Particular risks hit one person, like your scooter being stolen.
Hazards have three flavours. Physical hazard is a wet floor. Moral hazard is dishonesty, like burning your own shop for the claim. Morale hazard is carelessness, like not locking the car because it is insured. Remember, moral with one L is about morals, dishonesty.
How do we manage risk? Four tools. Avoid it, reduce it, retain it, or transfer it. Small and frequent losses, reduce or retain. Rare but huge losses, transfer through insurance.
When is a risk insurable? There must be many similar units, the loss must be accidental, definite and measurable, the chance must be calculable, it should not be a catastrophe hitting everyone at once, and the premium must be affordable. Wear and tear, or fruit rotting by itself, called inherent vice, are not insurable.
Finally, reinsurance is insurance for insurers. The insurer that passes the risk is the ceding company. Facultative means risk by risk. Treaty means automatic for a whole class.
UGC asks which risk is not insurable. The answer is speculative risk. The trap is confusing moral hazard with morale hazard.`,
  hi: `चलिए risk की बात करते हैं, जो insurance का कच्चा माल है। Risk का मतलब है loss को लेकर अनिश्चितता. Loss का कारण, जैसे आग या चोरी, peril कहलाता है। जो हालत loss की संभावना बढ़ाए, उसे hazard कहते हैं।
अब सबसे ज़रूरी बँटवारा. Pure risk के सिर्फ़ दो नतीजे हैं, loss या no loss. आपका घर जल सकता है या नहीं जलेगा. आपको कभी फ़ायदा नहीं होता। Speculative risk के तीन नतीजे हैं, loss, कोई बदलाव नहीं, या gain, जैसे shares ख़रीदना या cricket match पर सट्टा. Insurance सिर्फ़ pure risk को cover करता है। आपके share trading के नुक़सान का कोई insurance नहीं करेगा।
दूसरे बँटवारे. Static risk स्थिर economy में भी होता है, जैसे आग. Dynamic risk बदलाव से आता है, जैसे नई technology. Fundamental risk सबको एक साथ लगता है, जैसे युद्ध या महँगाई. Particular risk एक व्यक्ति को लगता है, जैसे आपका scooter चोरी होना.
Hazard के तीन रूप हैं। Physical hazard है गीला फ़र्श. Moral hazard है बेईमानी, जैसे claim के लिए अपनी दुकान में आग लगाना. Morale hazard है लापरवाही, जैसे insured है तो गाड़ी lock न करना. याद रखिए, moral एक L वाला, यानी नैतिकता, बेईमानी.
Risk को manage कैसे करें? चार तरीक़े. Avoid करें, reduce करें, retain करें, या transfer करें. छोटे और बार बार होने वाले loss, reduce या retain. कभी कभार लेकिन बहुत बड़े loss, insurance से transfer.
Risk कब insurable है? बहुत सारी मिलती जुलती units हों, loss accidental हो, definite और measurable हो, संभावना calculate हो सके, ऐसी तबाही न हो जो सबको एक साथ लगे, और premium सस्ता हो। Wear and tear, या फल का अपने आप सड़ना, जिसे inherent vice कहते हैं, insurable नहीं हैं।
आख़िर में, reinsurance यानी insurers का insurance. जो insurer risk आगे देता है, वह ceding company है। Facultative यानी हर risk अलग से. Treaty यानी पूरी class के लिए automatic.
UGC पूछता है कौन सा risk insurable नहीं है. जवाब है speculative risk. Trap है moral hazard और morale hazard को मिला देना.`
});
