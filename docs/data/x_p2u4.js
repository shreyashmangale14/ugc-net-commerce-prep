/* add-ons for p2u4 Business Finance */

X('p2u4:0', {
  ex: [
    ['Wealth maximisation at a chai stall', 'Raju can sell cheap, low-quality chai this month and show a big profit, but customers will stop coming. If he uses good milk and builds loyal customers, his stall becomes worth more over the years. Chasing this month\'s profit is profit maximisation; building the long-term value of the stall is wealth maximisation, the accepted goal.'],
    ['Sources of finance for a kirana shop', 'For a new fridge (long-term), the owner uses his own savings (equity) or a 5-year bank loan. For Diwali stock (short-term), he takes 30 days credit from the wholesaler (trade credit) or uses a bank overdraft. Matching long needs with long money and short needs with short money is the basic rule.'],
    ['Securitisation like selling EMI receivables', 'A two-wheeler finance company has given 10,000 small loans. It pools them, sells them to a trust (SPV), and the trust issues pass-through certificates to investors. The company gets cash today and can lend again, while investors receive the EMIs. That is asset securitisation.']
  ],
  w: [
    ['Profit maximisation', 'Trying to earn the highest profit, usually short-term, ignoring timing and risk.'],
    ['Wealth maximisation', 'Trying to raise the market value of shares, i.e. maximise NPV for owners.'],
    ['Trade credit', 'Time given by a supplier to pay for goods bought, e.g. 30 days.'],
    ['Commercial paper (CP)', 'Short-term unsecured promissory note issued by strong companies.'],
    ['Factoring', 'Selling your receivables (debtors) to a factor for immediate cash.'],
    ['Rights issue', 'New shares offered first to existing shareholders in proportion to holding.'],
    ['Private placement', 'Shares or bonds sold directly to a few selected investors, not the public.'],
    ['Book building', 'Price discovery method in an IPO where investors bid within a price band.'],
    ['SPV', 'Special Purpose Vehicle: a separate entity created to hold pooled assets.'],
    ['Sale and lease-back', 'Selling your own asset to a lessor and renting it back to release cash.']
  ],
  en: `Let us begin with the big picture of business finance. Every finance manager takes three main decisions. First, where to invest, which is capital budgeting. Second, how to raise the money, which is the financing or capital structure decision. Third, how much profit to give back to owners, which is the dividend decision. Working capital, the day to day money, sits alongside.
Now the objective. Profit maximisation sounds nice but it has three problems. It ignores timing, because one lakh today and one lakh after five years are treated the same. It ignores risk. And the word profit itself is vague. So the accepted goal is wealth maximisation, meaning raise the market value of shares, or in simple words, choose projects with positive NPV.
Think of a chai stall. Selling watery chai may give a big profit this week, but the stall loses customers. Good chai builds the value of the stall for years. That is wealth maximisation.
Next, sources. Long term money comes from equity shares, preference shares, debentures, term loans and retained earnings. Medium term money comes from lease, hire purchase and public deposits. Short term money comes from trade credit, commercial paper, certificates of deposit, bank overdraft and factoring. Venture capital gives equity plus expertise to start ups.
Ways to issue new shares are public issue, offer for sale, rights issue, private placement and book building. Remember, a bonus issue raises no new money, it only converts reserves into shares.
Memory trick: I F D, invest, finance, divide.
In the exam, UGC likes to ask why wealth maximisation is superior, the main advantage of venture capital, which is expertise and guidance, and the concern with green bonds, which is a limited, niche investor base. The trap is thinking a bonus issue brings in cash. It does not.`,
  hi: `चलिए business finance की big picture से शुरू करते हैं। हर finance manager तीन main decisions लेता है। पहला, पैसा कहाँ लगाना है, यानी investment decision या capital budgeting। दूसरा, पैसा कहाँ से लाना है, यानी financing decision या capital structure। तीसरा, profit में से कितना owners को देना है, यानी dividend decision। साथ में working capital, यानी रोज़ का पैसा, भी manage करना होता है।
अब objective की बात। Profit maximisation सुनने में अच्छा लगता है, पर इसमें तीन problems हैं। यह timing ignore करता है, आज का एक लाख और पाँच साल बाद का एक लाख इसके लिए बराबर है। यह risk ignore करता है। और profit शब्द ही vague है। इसलिए accepted goal है wealth maximisation, यानी shares की market value बढ़ाना, simple words में positive NPV वाले projects चुनना।
एक chai stall सोचिए। पानी वाली chai से इस हफ्ते profit ज़्यादा होगा, पर customers चले जाएँगे। अच्छी chai से stall की value सालों तक बढ़ती है। यही wealth maximisation है।
अब sources। Long term पैसा आता है equity shares, preference shares, debentures, term loans और retained earnings से। Medium term में lease, hire purchase और public deposits। Short term में trade credit, commercial paper, certificate of deposit, bank overdraft और factoring। Venture capital start ups को equity के साथ expertise भी देता है।
New shares issue करने के तरीके हैं public issue, offer for sale, rights issue, private placement और book building। याद रखिए, bonus issue से कोई नया पैसा नहीं आता, सिर्फ reserves shares में बदलते हैं।
Memory trick: I F D, invest, finance, dividend।
Exam में UGC पूछता है कि wealth maximisation बेहतर क्यों है, venture capital का main advantage क्या है, जवाब है expertise और guidance, और green bonds की concern क्या है, जवाब है limited niche investor demand। Trap यह है कि bonus issue से cash आता है। नहीं आता।`
});

X('p2u4:1', {
  ex: [
    ['FD growth (future value)', 'You put ₹1,00,000 in a bank FD at 7% compounded yearly for 5 years. FV = 1,00,000 × (1.07)⁵ = ₹1,40,255. Your money grew because it earned interest on interest, which is compounding.'],
    ['FD vs SIP (lump sum vs annuity)', 'An FD is one lump sum, so you use FV = PV(1 + r)ⁿ. A SIP of ₹5,000 every month is a series of equal payments, i.e. an annuity, so you use the FVIFA (annuity) factor. Same idea of compounding, different formula because the cash flow pattern is different.'],
    ['Home loan EMI is an annuity', 'A ₹20 lakh home loan at 9% a year for 20 years gives an EMI of about ₹17,995 (monthly rate 0.75%, 240 months). The bank\'s ₹20 lakh today = PV of 240 equal EMIs. Total paid is about ₹43.2 lakh, the extra is the time value of money the bank charges.'],
    ['Rule of 72', 'At 8% a year, money doubles in about 72 ÷ 8 = 9 years. Handy to check whether a "double your money in 3 years" scheme (needs 24% a year) is too good to be true.']
  ],
  w: [
    ['Time value of money', 'Idea that ₹1 today is worth more than ₹1 in the future.'],
    ['Present value (PV)', 'Today\'s worth of a future amount, found by discounting.'],
    ['Future value (FV)', 'What today\'s money will grow to after earning interest.'],
    ['Compounding', 'Earning interest on interest; moving money forward in time.'],
    ['Discounting', 'Reverse of compounding; bringing future money back to today.'],
    ['Annuity', 'A fixed number of equal payments at equal intervals, e.g. EMI, SIP.'],
    ['Annuity due', 'Annuity paid at the start of each period, e.g. rent paid in advance.'],
    ['Perpetuity', 'Equal payments that go on forever; PV = CF ÷ r.'],
    ['Effective annual rate', 'True yearly rate after compounding more than once a year.'],
    ['Fisher effect', 'Real return ≈ nominal return minus inflation; exactly (1+n)/(1+i) − 1.']
  ],
  en: `Here is the simplest idea in finance. A rupee today is worth more than a rupee tomorrow. Why? Three reasons. You can invest it and earn interest. Inflation eats its value. And the future is uncertain. This is called the time value of money.
Two moves. Compounding takes money forward. Future value equals present value multiplied by one plus r, raised to the power n. Put one lakh in an FD at seven percent for five years and it becomes about one lakh forty thousand two hundred and fifty five rupees. Discounting takes money backward. Present value equals future value divided by one plus r to the power n.
Now cash flow patterns. A single lump sum, like an FD, uses the simple formula. A series of equal payments is an annuity, like a SIP or a home loan EMI. If the payment comes at the end of each period, it is an ordinary annuity. If it comes at the start, like rent paid in advance, it is an annuity due, and its value is higher. If payments go on forever, it is a perpetuity, and its present value is simply cash flow divided by r. A growing perpetuity is next year's cash flow divided by r minus g.
Think of a home loan. The bank gives twenty lakh today. You repay two hundred and forty equal EMIs. The twenty lakh is exactly the present value of all those EMIs.
Two tricks. Rule of seventy two: divide seventy two by the rate to get doubling years. At eight percent, nine years. And the effective annual rate rises when interest is compounded more often.
UGC often asks you to match present value, future value, future value of annuity and present value of annuity with their formulas, and real return using Fisher. The trap: real return is not simply nominal minus inflation. Twelve point five and three point five gives eight point seven percent, not nine.`,
  hi: `Finance का सबसे simple idea यह है। आज का एक रुपया कल के एक रुपये से ज़्यादा valuable है। क्यों? तीन कारण। आप उसे invest करके interest कमा सकते हैं। Inflation उसकी value खा जाती है। और future uncertain है, यानी risk। इसे कहते हैं time value of money।
दो moves याद रखिए। Compounding पैसे को आगे ले जाती है। Future value बराबर present value गुणा one plus r की power n। एक लाख रुपये FD में सात percent पर पाँच साल रखिए, तो लगभग एक लाख चालीस हज़ार दो सौ पचपन रुपये बनते हैं। Discounting पैसे को पीछे लाती है। Present value बराबर future value भाग one plus r की power n।
अब cash flow के patterns। एक lump sum, जैसे FD, simple formula से। Equal payments की series annuity कहलाती है, जैसे SIP या home loan की EMI। अगर payment हर period के end में हो तो ordinary annuity, और start में हो, जैसे advance rent, तो annuity due, जिसकी value ज़्यादा होती है। अगर payments हमेशा चलें तो perpetuity, जिसका present value है cash flow भाग r। Growing perpetuity में अगले साल का cash flow भाग r minus g।
Home loan सोचिए। Bank आज बीस लाख देता है, आप दो सौ चालीस equal EMIs देते हैं। वो बीस लाख उन सारी EMIs का present value ही है।
दो tricks। Rule of seventy two: बहत्तर को rate से divide कीजिए, doubling के साल मिल जाएँगे। आठ percent पर नौ साल। और interest जितनी बार ज़्यादा compound होगा, effective annual rate उतना बढ़ेगा।
UGC अक्सर present value, future value, future value of annuity और present value of annuity को formulas से match करवाता है, और Fisher से real return पूछता है। Trap: real return सिर्फ nominal minus inflation नहीं है। साढ़े बारह और साढ़े तीन से आठ दशमलव सात percent आता है, नौ नहीं।`
});

X('p2u4:2', {
  ex: [
    ['After-tax cost of a loan', 'A shop owner borrows at 10% interest. Interest is tax-deductible and his tax rate is 30%, so every ₹100 interest saves ₹30 tax. Real cost = 10% × (1 − 0.30) = 7%. That is why debt is usually the cheapest source.'],
    ['Cost of equity is the owner\'s expectation', 'Your uncle invests in your startup instead of a mutual fund that could earn him 12%. Even if you pay him no fixed interest, his money "costs" you at least 12%, because that is what he gave up. Equity has an opportunity cost, and it is higher than debt because owners bear more risk.'],
    ['WACC like a family\'s average loan rate', 'A family has ₹6 lakh home loan at 8% and ₹4 lakh personal loan at 14%. Weighted average = 0.6 × 8 + 0.4 × 14 = 10.4%. Any new use of money must earn more than 10.4% to be worth it. A firm\'s WACC works the same way.']
  ],
  w: [
    ['Cost of capital', 'Minimum return a firm must earn to satisfy its investors; the hurdle rate.'],
    ['Kd', 'Cost of debt; after-tax because interest is tax-deductible.'],
    ['Kp', 'Cost of preference capital = preference dividend ÷ net proceeds.'],
    ['Ke', 'Cost of equity; return equity shareholders expect.'],
    ['CAPM', 'Capital Asset Pricing Model: Ke = Rf + β(Rm − Rf).'],
    ['Beta (β)', 'Sensitivity of a share\'s return to market return; systematic risk.'],
    ['Flotation cost', 'Cost of issuing securities (underwriting, brokerage, legal); raises cost of new equity.'],
    ['WACC', 'Weighted average cost of capital across all sources.'],
    ['Net proceeds (NP)', 'Amount actually received from issue after discount and costs.'],
    ['Marginal cost of capital', 'Cost of raising the next rupee of new capital.']
  ],
  en: `Cost of capital is simply the minimum return a company must earn so that its investors stay happy. Think of it as the hurdle in a race. A project must jump over it to be accepted.
Start with debt. Interest is tax deductible, so the true cost is lower. Cost of debt equals interest into one minus tax rate, divided by net proceeds. A ten percent loan with a thirty percent tax rate really costs seven percent. That is why debt is usually the cheapest.
For redeemable debt, add the yearly share of any discount or premium, and divide by the average of redemption value and net proceeds.
Preference capital: dividend divided by net proceeds, with no tax adjustment, because preference dividend is not tax deductible. A ten percent preference share issued at ninety five gives ten point five three percent.
Equity is trickier because there is no fixed payment. Two ways. The dividend growth model says Ke equals next year's dividend divided by current price, plus growth. CAPM says Ke equals risk free rate plus beta into market return minus risk free rate. Six plus one point five into ten minus six gives twelve percent.
Retained earnings are not free. Owners could have invested that money elsewhere, so their cost equals Ke, just without flotation cost. That is why new equity is costlier than retained earnings.
Finally WACC, the weighted average of all these costs, using book or market value weights. Like a family with a cheap home loan and an expensive personal loan, the average tells you the real cost of money.
Memory trick: debt gets the tax shield, preference and equity do not.
UGC loves small numericals: perpetual debt at a premium, preference at a discount, a bond at par, and CAPM. The trap is forgetting the tax adjustment for debt, or wrongly applying it to preference dividend.`,
  hi: `Cost of capital का मतलब है वो minimum return जो company को कमाना ही चाहिए ताकि उसके investors खुश रहें। इसे race की hurdle समझिए। Project को accept होने के लिए इसके ऊपर से कूदना पड़ता है।
पहले debt। Interest tax deductible है, इसलिए असली cost कम होती है। Cost of debt बराबर interest गुणा one minus tax rate, भाग net proceeds। दस percent का loan और तीस percent tax हो तो असली cost सात percent। इसीलिए debt आमतौर पर सबसे सस्ता source है।
Redeemable debt में discount या premium का yearly हिस्सा जोड़ते हैं, और redemption value और net proceeds के average से divide करते हैं।
Preference capital: dividend भाग net proceeds, कोई tax adjustment नहीं, क्योंकि preference dividend tax deductible नहीं है। दस percent preference share पंचानवे पर issue हो तो दस दशमलव पाँच तीन percent।
Equity थोड़ी tricky है, क्योंकि कोई fixed payment नहीं। दो तरीके। Dividend growth model कहता है Ke बराबर अगले साल का dividend भाग current price, plus growth। CAPM कहता है Ke बराबर risk free rate plus beta गुणा market return minus risk free rate। छह plus डेढ़ गुणा दस minus छह, यानी बारह percent।
Retained earnings free नहीं हैं। Owners यह पैसा कहीं और invest कर सकते थे, इसलिए इनकी cost Ke के बराबर है, बस flotation cost नहीं लगती। इसलिए new equity retained earnings से महँगी है।
आखिर में WACC, यानी सारी costs का weighted average, book या market value weights से। जैसे एक family का सस्ता home loan और महँगा personal loan, average बताता है पैसे की असली cost।
Memory trick: tax shield सिर्फ debt को मिलता है, preference और equity को नहीं।
UGC छोटे numericals पूछता है: premium पर perpetual debt, discount पर preference, par पर bond, और CAPM। Trap है debt में tax adjustment भूल जाना, या गलती से preference dividend पर tax लगा देना।`
});

X('p2u4:3', {
  ex: [
    ['Operating leverage at a chai stall', 'Raju sells 1,000 cups at ₹15 (sales ₹15,000), variable cost ₹5 a cup (₹5,000), so contribution is ₹10,000. Rent and salary (fixed) are ₹6,000, so EBIT is ₹4,000. DOL = 10,000 ÷ 4,000 = 2.5. If cup sales rise 10%, contribution becomes ₹11,000 and EBIT ₹5,000, a 25% jump (2.5 × 10%). Fixed costs magnify the effect of sales.'],
    ['Financial leverage with a loan', 'If Raju also pays ₹2,000 interest on a loan, EBT = ₹2,000 and DFL = 4,000 ÷ 2,000 = 2. A 25% rise in EBIT now gives a 50% rise in his own earnings. Debt works like a magnifier, both ways: in a bad month his losses grow faster too.'],
    ['Pecking order in a family', 'When a family needs money for a new bike, it first uses its own savings, then borrows from a bank, and only as a last resort asks a relative to become a "partner". Firms behave similarly: internal funds first, then debt, then new equity.']
  ],
  w: [
    ['Leverage', 'Use of fixed costs or fixed charges to magnify returns.'],
    ['Operating leverage (DOL)', 'Contribution ÷ EBIT; effect of fixed operating costs.'],
    ['Financial leverage (DFL)', 'EBIT ÷ EBT; effect of fixed interest.'],
    ['Combined leverage (DCL)', 'DOL × DFL = Contribution ÷ EBT.'],
    ['EBIT', 'Earnings before interest and tax; operating profit.'],
    ['Capital structure', 'Mix of long-term sources: equity, preference, debentures, long-term loans.'],
    ['Arbitrage (MM)', 'Investors switching between firms to remove price differences; keeps values equal.'],
    ['Home-made leverage', 'Investors borrowing personally to copy a firm\'s debt level.'],
    ['Financial distress', 'Costs and risks when a firm struggles to pay debt, including bankruptcy.'],
    ['Indifference point', 'EBIT level at which two financing plans give the same EPS.']
  ],
  en: `Leverage means using something fixed to magnify a result. Like a lever that lets you lift a heavy stone with a small push.
There are two kinds. Operating leverage comes from fixed operating costs like rent and salaries. Degree of operating leverage equals contribution divided by EBIT. Financial leverage comes from fixed interest. Degree of financial leverage equals EBIT divided by EBT. Multiply the two and you get combined leverage, which is contribution divided by EBT.
Take Raju's chai stall. Contribution ten thousand, fixed rent and salary six thousand, so EBIT four thousand. DOL is two point five. If sales go up ten percent, EBIT goes up twenty five percent. But remember, the magnifier works both ways. If sales fall, profit falls faster.
Now capital structure, which means the mix of long term sources only. Many theories ask whether this mix changes firm value. Net income approach says more debt lowers WACC and raises value. Net operating income approach says WACC is constant, so structure does not matter. The traditional approach says there is an optimal mix, and WACC is U shaped. Modigliani and Miller in nineteen fifty eight said, with no taxes, structure is irrelevant, thanks to arbitrage and home made leverage. In nineteen sixty three, with taxes, they said value rises with debt because of the tax shield. The trade off theory says borrow until the tax benefit equals the cost of financial distress. Pecking order theory by Myers and Majluf says firms use internal funds first, then debt, and equity last.
Memory trick: N I says debt is good, N O I says nothing matters.
UGC asks DOL numericals, matching theories with authors, and the meaning of capital structure. The trap: short term loans and creditors are not part of capital structure.`,
  hi: `Leverage का मतलब है किसी fixed चीज़ से result को magnify करना। जैसे एक lever, जिससे छोटे से push में भारी पत्थर उठ जाता है।
दो types हैं। Operating leverage आती है fixed operating costs से, जैसे rent और salary। Degree of operating leverage बराबर contribution भाग EBIT। Financial leverage आती है fixed interest से। Degree of financial leverage बराबर EBIT भाग EBT। दोनों को multiply कीजिए तो combined leverage, यानी contribution भाग EBT।
Raju का chai stall लीजिए। Contribution दस हज़ार, fixed rent और salary छह हज़ार, तो EBIT चार हज़ार। DOL हुआ ढाई। अगर sales दस percent बढ़े, तो EBIT पच्चीस percent बढ़ेगा। पर याद रखिए, magnifier दोनों तरफ काम करता है। Sales गिरे तो profit और तेज़ी से गिरता है।
अब capital structure, यानी सिर्फ long term sources का mix। कई theories पूछती हैं कि क्या यह mix firm की value बदलता है। Net income approach कहता है ज़्यादा debt से WACC घटता है और value बढ़ती है। Net operating income approach कहता है WACC constant है, structure से कोई फर्क नहीं। Traditional approach कहता है एक optimal mix होता है, WACC U shaped है। Modigliani और Miller ने उन्नीस सौ अट्ठावन में कहा, बिना taxes के structure irrelevant है, arbitrage और home made leverage की वजह से। उन्नीस सौ तिरसठ में taxes के साथ कहा कि debt से value बढ़ती है, tax shield के कारण। Trade off theory कहती है तब तक borrow करो जब तक tax benefit financial distress की cost के बराबर न हो जाए। Myers और Majluf की pecking order theory कहती है पहले internal funds, फिर debt, और equity सबसे last।
Memory trick: N I कहता है debt अच्छा है, N O I कहता है कुछ फर्क नहीं पड़ता।
UGC DOL के numericals, theories और authors की matching, और capital structure का meaning पूछता है। Trap: short term loans और creditors capital structure का हिस्सा नहीं हैं।`
});

X('p2u4:4', {
  ex: [
    ['Payback for an auto-rickshaw', 'Ramesh buys an auto-rickshaw for ₹2,00,000 and earns ₹60,000 a year after costs. Payback = 2,00,000 ÷ 60,000 = 3.33 years. Simple and useful for liquidity, but it ignores what he earns after year 3 and the time value of money.'],
    ['NPV of a photocopy machine', 'A stationery shop buys a machine for ₹1,00,000 that brings ₹60,000 each year for 2 years. At 10%, PV of inflows = 60,000 × 1.7355 = ₹1,04,132. NPV = +₹4,132, so the machine adds to the owner\'s wealth: accept.'],
    ['IRR like the "true interest" of a deal', 'If a friend asks for ₹10,000 and promises ₹11,000 after one year, the IRR is 10%, the rate at which PV of what you get equals what you give. Accept if IRR is more than your cost of money (say your FD rate).']
  ],
  w: [
    ['Capital budgeting', 'Process of deciding which long-term investments to make.'],
    ['Payback period', 'Time taken to recover the initial investment from cash inflows.'],
    ['ARR', 'Accounting rate of return: average profit ÷ average investment.'],
    ['NPV', 'Net present value: PV of inflows minus PV of outflows.'],
    ['IRR', 'Internal rate of return: discount rate at which NPV is zero.'],
    ['MIRR', 'Modified IRR: assumes reinvestment at the cost of capital.'],
    ['Profitability index', 'PV of inflows ÷ PV of outflows; accept if more than 1.'],
    ['Capital rationing', 'Limited funds, so not all good projects can be taken.'],
    ['Terminal cash flow', 'Cash in the final year: salvage value and working capital released.'],
    ['Certainty equivalent', 'Risky cash flow converted into a smaller "sure" amount before discounting.']
  ],
  en: `Capital budgeting is deciding which big, long term investments to make. A new machine, a new factory, a new branch. Money goes out today, benefits come for many years, so mistakes are costly.
The process has five steps. Generate ideas, screen them, evaluate in detail, select and implement, and finally review with a post audit.
Now the methods. Two traditional ones ignore the time value of money. Payback period tells how fast you recover your money. An auto rickshaw costing two lakh that earns sixty thousand a year pays back in three point three three years. It is about liquidity, but it ignores cash after the payback and ignores timing. Accounting rate of return uses accounting profit, not cash, and also ignores time value.
The discounted methods are better. NPV is present value of inflows minus present value of outflows. Positive NPV means the project adds to shareholders' wealth, so accept it. NPV is additive, you can add NPVs of projects. IRR is the rate at which NPV becomes zero. Accept if IRR is more than cost of capital. But IRR assumes reinvestment at the IRR itself, it can give multiple answers for odd cash flows, and it is not additive. MIRR fixes the reinvestment problem by assuming reinvestment at cost of capital. Profitability index is present value of inflows divided by outflows, accept if more than one, very handy under capital rationing.
For risk, use sensitivity, scenario, decision tree, certainty equivalent, risk adjusted discount rate or simulation.
Memory trick: NPV is king, IRR is the popular prince with some flaws.
UGC asks payback numericals with uneven cash flows, the features of each method, and steps in order. The trap: payback focuses on recovery and liquidity, not profitability, and NPV, not IRR, is the best measure of wealth.`,
  hi: `Capital budgeting का मतलब है बड़े, long term investments का decision। नई machine, नई factory, नई branch। पैसा आज जाता है, benefit कई साल तक आता है, इसलिए गलती महँगी पड़ती है।
Process के पाँच steps हैं। Ideas generate करना, screening, detailed evaluation, selection और implementation, और आखिर में post audit से review।
अब methods। दो traditional methods time value of money ignore करते हैं। Payback period बताता है पैसा कितनी जल्दी वापस आता है। दो लाख का auto rickshaw जो साल का साठ हज़ार कमाए, तीन दशमलव तीन तीन साल में payback देता है। यह liquidity के बारे में है, पर payback के बाद का cash और timing ignore करता है। Accounting rate of return accounting profit use करता है, cash नहीं, और time value भी ignore करता है।
Discounted methods बेहतर हैं। NPV बराबर inflows का present value minus outflows का present value। Positive NPV मतलब project shareholders की wealth बढ़ाता है, accept कीजिए। NPV additive है, projects के NPV जोड़ सकते हैं। IRR वो rate है जिस पर NPV zero हो जाता है। IRR cost of capital से ज़्यादा हो तो accept। पर IRR मानता है कि reinvestment IRR पर ही होगा, odd cash flows में multiple answers दे सकता है, और additive नहीं है। MIRR reinvestment को cost of capital पर मानकर यह problem fix करता है। Profitability index बराबर inflows का present value भाग outflows, एक से ज़्यादा हो तो accept, capital rationing में बहुत काम का।
Risk के लिए sensitivity, scenario, decision tree, certainty equivalent, risk adjusted discount rate या simulation use करते हैं।
Memory trick: NPV राजा है, IRR popular राजकुमार है जिसमें कुछ कमियाँ हैं।
UGC uneven cash flows वाले payback numericals, हर method के features, और steps का सही order पूछता है। Trap: payback recovery और liquidity पर focus करता है, profitability पर नहीं, और wealth का best measure NPV है, IRR नहीं।`
});

X('p2u4:5', {
  ex: [
    ['Family budget as working capital', 'A family keeps some cash for daily milk and vegetables, groceries stocked for the month, and money owed by a tenant, while it owes the milkman and the society maintenance. Current assets minus these short-term dues is the family\'s net working capital. Too little and bills bounce; too much and money sits idle instead of earning in an FD.'],
    ['Kirana shop operating cycle', 'Stock stays on the shelf for 20 days, regular customers pay their udhaar after 10 days, and the wholesaler gives 15 days credit. Operating (cash) cycle = 20 + 10 − 15 = 15 days. The shop must finance only these 15 days from its own money.'],
    ['Seasonal (temporary) working capital', 'A rakhi and sweets shop needs huge stock in August and at Diwali, but much less in other months. The minimum all-year stock is permanent working capital (finance it long-term); the festival peak is temporary working capital (finance it short-term, e.g. bank overdraft).']
  ],
  w: [
    ['Gross working capital', 'Total current assets.'],
    ['Net working capital', 'Current assets minus current liabilities.'],
    ['Operating cycle', 'Time from buying raw material to collecting cash from customers.'],
    ['Payables deferral', 'Days of credit enjoyed from suppliers; reduces the cycle.'],
    ['Permanent working capital', 'Minimum level of current assets always needed.'],
    ['Baumol model', 'Cash management model using EOQ logic, assuming certain cash flows.'],
    ['Miller–Orr model', 'Cash model for uncertain flows with upper limit, lower limit and return point.'],
    ['EOQ', 'Economic order quantity √(2AO/C) that minimises ordering plus carrying cost.'],
    ['VED analysis', 'Classifies spares as Vital, Essential, Desirable.'],
    ['Forfaiting', 'Exporter sells medium-term export receivables without recourse for cash.']
  ],
  en: `Working capital is the money a business needs to run day to day. Think of your family budget. Cash for milk and vegetables, groceries for the month, rent the tenant still owes you, and on the other side the bills you must pay to the milkman. That balancing act is working capital management.
Two definitions. Gross working capital is total current assets. Net working capital is current assets minus current liabilities.
The heart of this topic is the operating cycle. It is the time from buying raw material to getting cash from customers. Add raw material period, work in progress period, finished goods period and debtors period, then subtract the creditors period. In a kirana shop, stock stays twenty days, customers pay after ten days, and the wholesaler gives fifteen days credit. So the cycle is fifteen days. The longer the cycle, the more money you need.
Next, permanent versus temporary working capital. The minimum level needed all year is permanent. The extra needed at festival time is temporary. Finance the permanent part with long term money and the temporary part with short term money.
For cash, Baumol's model applies the EOQ idea and assumes certainty. Miller and Orr allow uncertain cash flows, with an upper limit, a lower limit and a return point. For inventory, use EOQ, which is the square root of two A O by C, plus ABC, VED and just in time. For receivables, set credit standards, terms and collection policy, or use factoring and, for exports, forfaiting.
Bank finance norms came from the Tandon committee in nineteen seventy five, Chore in nineteen seventy nine and Nayak in nineteen ninety two for small industries.
UGC asks operating cycle numericals and committee years. The trap is adding the creditors period instead of subtracting it.`,
  hi: `Working capital वो पैसा है जो business को रोज़ चलाने के लिए चाहिए। अपनी family का budget सोचिए। दूध और सब्ज़ी के लिए cash, महीने का राशन, tenant से आने वाला किराया, और दूसरी तरफ दूधवाले का bill जो देना है। यही balance working capital management है।
दो definitions। Gross working capital मतलब total current assets। Net working capital मतलब current assets minus current liabilities।
इस topic का दिल है operating cycle। यानी raw material खरीदने से लेकर customer से cash मिलने तक का time। Raw material period, work in progress period, finished goods period और debtors period जोड़िए, फिर creditors period घटाइए। Kirana shop में stock बीस दिन रहता है, customers दस दिन बाद उधार चुकाते हैं, और wholesaler पंद्रह दिन का credit देता है। तो cycle पंद्रह दिन। Cycle जितना लंबा, उतना ज़्यादा पैसा चाहिए।
अब permanent और temporary working capital। पूरे साल जो minimum level चाहिए वो permanent है। त्योहार के समय जो extra चाहिए वो temporary। Permanent हिस्से को long term पैसे से और temporary को short term पैसे से finance कीजिए।
Cash के लिए Baumol model EOQ का idea use करता है और certainty मानता है। Miller और Orr uncertain cash flows मानते हैं, upper limit, lower limit और return point के साथ। Inventory के लिए EOQ, यानी square root of two A O by C, साथ में ABC, VED और just in time। Receivables के लिए credit standards, terms और collection policy, या factoring और exports में forfaiting।
Bank finance के norms आए Tandon committee से उन्नीस सौ पचहत्तर में, Chore से उन्नीस सौ उन्यासी में, और Nayak से उन्नीस सौ बानवे में small industries के लिए।
UGC operating cycle के numericals और committees के years पूछता है। Trap है creditors period को घटाने की बजाय जोड़ देना।`
});

X('p2u4:6', {
  ex: [
    ['Walter: retain if you can earn more', 'If a cousin running a fast-growing bakery earns 20% on money kept in the business while you could earn only 12% elsewhere (r > k), you would rather he keeps the profit and grows the bakery. If he earns only 8% (r < k), you would want all profit paid out. That is Walter\'s logic: growth firm, 0% payout; declining firm, 100% payout.'],
    ['Gordon\'s "bird in hand"', 'A sure ₹100 dividend today feels better than a promised ₹120 of future growth, like a bird in hand being worth two in the bush. Gordon argues investors value present dividends more because the future is uncertain.'],
    ['Lintner: smoothing like pocket money', 'Parents rarely cut a child\'s pocket money suddenly when one month is tight, and raise it only when they are sure income has gone up for good. Companies similarly keep dividends stable and move slowly towards a target payout.']
  ],
  w: [
    ['Dividend payout ratio', 'Dividend per share ÷ earnings per share.'],
    ['Retention ratio (b)', 'Share of earnings kept in the business = 1 − payout.'],
    ['r', 'Internal rate of return the firm earns on retained profits.'],
    ['k', 'Cost of capital or the shareholders\' required return.'],
    ['Relevance theory', 'View that dividend policy affects share value (Walter, Gordon).'],
    ['Irrelevance theory', 'View that dividend policy does not affect value (MM 1961).'],
    ['Bird-in-hand', 'Argument that investors prefer certain dividends today over uncertain gains.'],
    ['Buy-back', 'Company repurchasing its own shares from shareholders.'],
    ['Stock split', 'Dividing one share into several of lower face value; no cash flows.'],
    ['PVGO', 'Present value of growth opportunities, added to EPS ÷ k.']
  ],
  en: `The dividend decision asks one question. Of the profit earned, how much should we pay out and how much should we keep?
Two camps. The relevance camp says dividends affect share value. The irrelevance camp says they do not.
First, Walter. The magic is comparing r, what the firm earns on retained money, with k, what shareholders expect. If r is greater than k, it is a growth firm, retain everything, zero payout maximises price. If r is less than k, it is a declining firm, pay out everything, a hundred percent payout is best. If r equals k, payout does not matter. Think of a cousin's bakery. If he earns twenty percent on profit kept in the bakery while you can earn only twelve percent outside, let him keep it.
Second, Gordon. Similar conclusions, but he adds the bird in hand argument. Investors prefer a sure dividend today over uncertain future gains. His model assumes an all equity firm, no outside finance, constant r and k, and k greater than b r.
Third, Modigliani and Miller in nineteen sixty one. In perfect markets, value depends on earnings and investment, not on how you split them. If you need cash, sell a few shares, home made dividend.
Fourth, Lintner. Firms smooth dividends and move slowly to a target payout, like parents who do not cut pocket money every bad month.
Forms of dividend: cash, stock or bonus, buy back and stock split.
Memory trick: Walter watches r versus k.
UGC asked: for a declining firm with r less than k, price is maximum at what payout? Answer, a hundred percent. Also a Walter numerical giving forty rupees. The trap: for a growth firm, high payout reduces price, not increases it.`,
  hi: `Dividend decision एक सवाल पूछता है। कमाए हुए profit में से कितना बाँटें और कितना रखें?
दो groups हैं। Relevance group कहता है dividend share value पर असर डालता है। Irrelevance group कहता है नहीं डालता।
पहले Walter। Magic है r और k की comparison। r यानी firm retained पैसे पर कितना कमाती है, और k यानी shareholders कितना expect करते हैं। अगर r बड़ा है k से, तो growth firm है, सब retain करो, zero payout पर price maximum। अगर r छोटा है k से, तो declining firm, सब बाँट दो, सौ percent payout best। अगर r बराबर k, तो payout से फर्क नहीं पड़ता। एक cousin की bakery सोचिए। अगर वो bakery में रखे profit पर बीस percent कमाता है और आप बाहर सिर्फ बारह percent, तो उसे रखने दीजिए।
दूसरा, Gordon। Conclusions मिलते जुलते हैं, पर वो bird in hand argument जोड़ते हैं। Investors आज का पक्का dividend future के uncertain gain से ज़्यादा पसंद करते हैं। उनका model मानता है all equity firm, बाहर से कोई finance नहीं, constant r और k, और k बड़ा है b r से।
तीसरा, Modigliani और Miller, उन्नीस सौ इकसठ। Perfect markets में value earnings और investment पर depend करती है, उन्हें कैसे बाँटा उस पर नहीं। Cash चाहिए तो कुछ shares बेच दो, home made dividend।
चौथा, Lintner। Firms dividend को smooth रखती हैं और धीरे धीरे target payout की तरफ बढ़ती हैं, जैसे parents हर खराब महीने pocket money नहीं काटते।
Dividend के forms: cash, stock या bonus, buy back और stock split।
Memory trick: Walter देखता है r versus k।
UGC ने पूछा: declining firm जहाँ r कम है k से, वहाँ price किस payout पर maximum होगा? जवाब, सौ percent। और एक Walter numerical जिसका जवाब चालीस रुपये था। Trap: growth firm में high payout से price घटता है, बढ़ता नहीं।`
});

X('p2u4:7', {
  ex: [
    ['Systematic vs unsystematic risk', 'If the government raises GST or RBI hikes rates, almost every share falls: that is systematic risk, and you cannot escape it by holding more shares. If one paint company loses a big contract, only that share falls: unsystematic risk, which a diversified mutual fund washes away.'],
    ['Transaction exposure of a textile exporter', 'A Tiruppur garment exporter will receive $50,000 in 3 months. If the rupee strengthens from ₹83 to ₹81 per dollar, he gets ₹40,50,000 instead of ₹41,50,000, a ₹1 lakh loss. That risk on an existing contract is transaction exposure.'],
    ['Netting between group companies', 'An Indian parent owes its UK subsidiary £1 lakh and the subsidiary owes the parent £70,000. Instead of two transfers and two conversion costs, they settle only the net £30,000. That is netting.']
  ],
  w: [
    ['Systematic risk', 'Market-wide risk that cannot be diversified away; measured by beta.'],
    ['Unsystematic risk', 'Company-specific risk removable by diversification.'],
    ['Coefficient of variation', 'σ ÷ expected return; risk per unit of return.'],
    ['SML', 'Security market line: relates expected return to beta.'],
    ['CML', 'Capital market line: relates return to σ for efficient portfolios.'],
    ['Transaction exposure', 'FX risk on already-contracted foreign currency receipts or payments.'],
    ['Translation exposure', 'Accounting gain or loss when foreign subsidiary statements are restated.'],
    ['Economic exposure', 'Effect of FX changes on future cash flows and firm value.'],
    ['ADR / GDR', 'Depository receipts for an Indian company\'s shares traded in the US / globally.'],
    ['Masala bond', 'Rupee-denominated bond issued outside India, so the investor bears FX risk.']
  ],
  en: `Let us talk about risk and return, and then go international.
Return is what you earn. Risk is how uncertain that return is. Total risk has two parts. Systematic or market risk hits everyone, like an RBI rate hike, inflation or a change in tax rates. You cannot diversify it away, and it is measured by beta. Unsystematic risk is specific to one company, like a competitor entering or a strike in one factory. You can remove it by holding many shares, which is exactly what a mutual fund does.
To compare risk across investments with different returns, use the coefficient of variation, which is standard deviation divided by expected return. Lower is better.
Markowitz gave portfolio theory. CAPM links required return to beta. Two lines to remember. The security market line uses beta and works for any security. The capital market line uses standard deviation and works only for efficient portfolios.
Now international finance. When a company deals in foreign currency, it faces three exposures. Transaction exposure is on existing contracts, like an exporter waiting for dollars. Translation exposure is accounting, when a foreign subsidiary's statements are converted. Economic exposure is the long run effect on future cash flows and value.
International instruments include Euro currency deposits, which are deposits outside the home country of the currency and escape CRR and SLR, ADRs in the US, GDRs globally, foreign currency convertible bonds, ECBs and Masala bonds, which are rupee bonds sold abroad.
International arbitrage has three types: locational, triangular and covered interest arbitrage.
Memory trick for exposures: T T E, today's deal, the books, and the entire future.
UGC asks match the following on pooling, financial hedge, natural hedge and netting. Pooling is central cash management, natural hedge is production in many countries. The trap: beta measures only systematic risk, not total risk.`,
  hi: `चलिए risk और return की बात करते हैं, फिर international finance।
Return वो है जो आप कमाते हैं। Risk यह है कि वो return कितना uncertain है। Total risk के दो हिस्से हैं। Systematic या market risk सब पर लगता है, जैसे RBI का rate hike, inflation या tax rates में बदलाव। इसे diversify करके हटा नहीं सकते, और इसे beta से measure करते हैं। Unsystematic risk एक company का अपना risk है, जैसे नया competitor आ जाना या एक factory में strike। इसे कई shares रखकर हटा सकते हैं, mutual fund यही करता है।
अलग returns वाले investments का risk compare करने के लिए coefficient of variation use कीजिए, यानी standard deviation भाग expected return। कम हो तो बेहतर।
Markowitz ने portfolio theory दी। CAPM required return को beta से जोड़ता है। दो lines याद रखिए। Security market line beta use करती है और हर security पर लागू होती है। Capital market line standard deviation use करती है और सिर्फ efficient portfolios पर।
अब international finance। जब company foreign currency में deal करती है, तो तीन exposures होते हैं। Transaction exposure existing contracts पर, जैसे exporter dollars का इंतज़ार कर रहा है। Translation exposure accounting वाला, जब foreign subsidiary के statements convert होते हैं। Economic exposure future cash flows और value पर long run effect।
International instruments में Euro currency deposits, यानी currency के home country के बाहर रखे deposits जिन पर CRR और SLR नहीं लगते, US में ADRs, global GDRs, foreign currency convertible bonds, ECBs और Masala bonds, यानी बाहर बेचे गए rupee bonds।
International arbitrage के तीन types: locational, triangular और covered interest arbitrage।
Exposures की memory trick: T T E, आज की deal, books, और पूरा future।
UGC pooling, financial hedge, natural hedge और netting की matching पूछता है। Pooling यानी central cash management, natural hedge यानी कई देशों में production। Trap: beta सिर्फ systematic risk measure करता है, total risk नहीं।`
});

/* ================= NEW SECTIONS ================= */

NEW('p2u4', { h: 'Lease financing in depth (lease vs buy)', hy: 1, html: `
<p>A <b>lease</b> is a contract in which the owner of an asset (<b>lessor</b>) gives the right to use it to another party (<b>lessee</b>) for a periodic payment (<b>lease rental</b>). Ownership stays with the lessor; use goes to the lessee.</p>
<div class="vs"><div><h4>Finance (capital) lease</h4><p class="small">Long term, covers most of the asset's economic life · non-cancellable · lessee bears risk of obsolescence, maintenance and insurance · lessor recovers full cost plus return ("full-payout") · often an option to buy at the end · works like a loan to buy the asset</p></div><div><h4>Operating lease</h4><p class="small">Short term, much less than economic life · usually cancellable · lessor bears obsolescence risk and often maintenance · lessor recovers cost over several lessees · suits computers, cars, equipment that becomes outdated fast</p></div></div>
<table><tr><th>Other types</th><th>Meaning</th></tr>
<tr><td>Sale and lease-back</td><td>Firm sells its own asset to a lessor and leases it back: cash released, use continues</td></tr>
<tr><td>Direct lease</td><td>Lessor buys a new asset from the supplier and leases it to the lessee</td></tr>
<tr><td>Leveraged lease</td><td>Three parties: lessor funds a large part of the cost by borrowing from a lender</td></tr>
<tr><td>Cross-border lease</td><td>Lessor and lessee are in different countries</td></tr></table>
<div class="vs"><div><h4>Lease</h4><p class="small">Ownership never passes (unless purchase option used) · lessee claims lease rentals as expense for tax · lessor (owner) claims depreciation</p></div><div><h4>Hire purchase</h4><p class="small">Ownership passes to hirer after the last instalment · hirer claims depreciation and the interest part of instalments</p></div></div>
<div class="box tip"><b>Accounting (Ind AS 116)</b><p>A lessee recognises a <b>right-of-use asset</b> and a <b>lease liability</b> for almost all leases (exemptions: short-term leases of 12 months or less and low-value assets). So the old "off-balance-sheet" benefit of operating leases has largely gone for lessees. Lessors still classify leases as finance or operating.</p></div>
<h4>Lease vs buy decision (lessee's view)</h4>
<div class="flow"><div>Cost of leasing<small>PV of after-tax lease rentals</small></div><div>Cost of buying<small>Asset cost − PV of depreciation tax shield (− PV of salvage)</small></div><div>Discount rate<small>after-tax cost of borrowing, Kd(1 − t)</small></div><div>Decide<small>choose lower PV cost</small></div></div>
<div class="box ex"><b>Worked example</b><p>Machine cost ₹10,00,000, life 5 years, no salvage, straight-line depreciation ₹2,00,000 a year. Tax 30%. Borrowing rate 10% → after-tax 7%; PVIFA(7%, 5) = 4.1002. Lease rental ₹2,50,000 at year-end.</p>
<p><b>Lease:</b> after-tax rental = 2,50,000 × 0.70 = 1,75,000 → PV = 1,75,000 × 4.1002 = <b>₹7,17,535</b>.</p>
<p><b>Buy (borrowed funds):</b> depreciation tax shield = 2,00,000 × 0.30 = 60,000 a year → PV = 2,46,012. Net PV cost = 10,00,000 − 2,46,012 = <b>₹7,53,988</b>.</p>
<p><b>Net advantage of leasing (NAL)</b> = 7,53,988 − 7,17,535 = <b>+₹36,453</b> → lease. (Interest tax shield on the loan is captured by discounting at the after-tax rate.)</p></div>
<div class="mini-grid"><div><b>Advantages to lessee</b>100% financing, no down payment, conserves working capital, shifts obsolescence risk (operating lease), quick, tax deduction of rentals</div><div><b>Disadvantages</b>No ownership or salvage value, often costlier in total, restrictions on use, loss on early termination of finance lease</div></div>
<div class="box trap"><b>Trap</b><p>In a finance lease the risk of obsolescence lies with the <b>lessee</b>, not the lessor. Lease is a medium/long-term source, not short-term.</p></div>` }, {
  ex: [
    ['Renting a flat vs buying it', 'Renting a 2BHK for ₹20,000 a month is like an operating lease: you can leave with notice, the owner handles major repairs, and you never own it. Buying with a home loan is like owning: you bear repairs and price falls, but you get the asset. A lease-vs-buy decision is the same comparison done with present values.'],
    ['Car on long lease from a company', 'Some companies give employees a car on a 4-year lease where the employee pays all insurance and maintenance and can buy it at the end for a token price. Since it runs almost the whole useful life and risks lie with the user, it behaves like a finance lease.'],
    ['Sale and lease-back of a shop', 'A shopkeeper who needs ₹30 lakh for expansion sells his shop to an investor and rents it back for 10 years. He keeps doing business at the same place, but now has cash in hand. That is sale and lease-back.']
  ],
  w: [
    ['Lessor', 'Owner who gives the asset on lease.'],
    ['Lessee', 'User who takes the asset on lease and pays rentals.'],
    ['Lease rental', 'Periodic payment made by the lessee to the lessor.'],
    ['Finance lease', 'Long, non-cancellable lease transferring most risks and rewards to the lessee.'],
    ['Operating lease', 'Short, cancellable lease where the lessor keeps the risks of ownership.'],
    ['Obsolescence', 'Asset becoming outdated because of new technology.'],
    ['Right-of-use asset', 'Ind AS 116 asset recorded by a lessee for the right to use a leased item.'],
    ['Depreciation tax shield', 'Tax saved because depreciation is deductible = depreciation × tax rate.'],
    ['NAL', 'Net advantage of leasing = PV cost of buying − PV cost of leasing.'],
    ['Leveraged lease', 'Lease where the lessor borrows most of the asset cost from a lender.']
  ],
  en: `Imagine you need a machine but do not want to pay ten lakh rupees at once. You can lease it. The owner is the lessor, the user is the lessee, and the lessee pays a lease rental. Ownership stays with the lessor, but you get to use the asset.
There are two main types. A finance lease is long, covers almost the whole useful life of the asset, and cannot be cancelled. The lessee bears the risk of obsolescence, maintenance and insurance. It is basically a loan dressed as a rental. An operating lease is short and usually cancellable. The lessor bears obsolescence risk. Think of renting a flat. You can leave with notice and the owner fixes major problems. That is like an operating lease.
Other types are sale and lease back, where you sell your own asset and rent it back to release cash, direct lease, leveraged lease with a lender in the middle, and cross border lease.
Lease versus hire purchase is a favourite. In hire purchase, ownership passes after the last instalment. In a lease, it does not.
Now the lease versus buy decision. Compare two present value costs, discounted at the after tax borrowing rate. Cost of leasing is the present value of after tax rentals. Cost of buying is asset cost minus the present value of the depreciation tax shield. In our example the machine costs ten lakh, tax is thirty percent and the after tax rate is seven percent. Leasing costs about seven lakh seventeen thousand in present value, buying about seven lakh fifty four thousand. So leasing is cheaper by about thirty six thousand rupees. That gap is the net advantage of leasing.
Memory trick: finance lease, finance the whole life. Operating lease, only for a short operation.
The trap UGC sets: in a finance lease, obsolescence risk is with the lessee, not the lessor.`,
  hi: `सोचिए आपको एक machine चाहिए पर एक साथ दस लाख रुपये नहीं देने। आप उसे lease पर ले सकते हैं। Owner है lessor, use करने वाला है lessee, और lessee देता है lease rental। Ownership lessor के पास रहती है, पर asset आप use करते हैं।
दो main types हैं। Finance lease लंबी होती है, asset की लगभग पूरी useful life cover करती है, और cancel नहीं हो सकती। Obsolescence, maintenance और insurance का risk lessee उठाता है। असल में यह rental के कपड़ों में एक loan है। Operating lease छोटी होती है और आमतौर पर cancellable। Obsolescence risk lessor उठाता है। किराए का flat सोचिए। Notice देकर छोड़ सकते हैं और बड़ी problems owner ठीक करता है। यही operating lease जैसा है।
बाकी types हैं sale and lease back, जिसमें अपना asset बेचकर वापस किराए पर लेते हैं ताकि cash मिले, direct lease, leveraged lease जिसमें बीच में एक lender होता है, और cross border lease।
Lease versus hire purchase favourite सवाल है। Hire purchase में last instalment के बाद ownership मिल जाती है। Lease में नहीं मिलती।
अब lease versus buy decision। दो present value costs compare कीजिए, after tax borrowing rate पर discount करके। Cost of leasing है after tax rentals का present value। Cost of buying है asset cost minus depreciation tax shield का present value। हमारे example में machine दस लाख की है, tax तीस percent और after tax rate सात percent। Leasing का present value cost लगभग सात लाख सत्रह हज़ार, buying का लगभग सात लाख चौवन हज़ार। तो leasing लगभग छत्तीस हज़ार रुपये सस्ती है। यही gap net advantage of leasing है।
Memory trick: finance lease, पूरी life finance। Operating lease, बस थोड़े समय का operation।
UGC का trap: finance lease में obsolescence risk lessee के पास होता है, lessor के पास नहीं।`
});

NEW('p2u4', { h: 'Bond valuation, YTM and bond risks', hy: 1, html: `
<div class="formula">Bond value P₀ = Σ C/(1 + k)ᵗ + F/(1 + k)ⁿ = C × PVIFA(k, n) + F × PVIF(k, n)</div>
<p>C = annual coupon (interest), F = face/redemption value, k = required market yield, n = years to maturity.</p>
<div class="box ex"><b>Worked example</b><p>Face ₹1,000, coupon 10%, 3 years, investors require 12%. Value = 100 × 2.4018 + 1,000 × 0.7118 = 240.18 + 711.78 = <b>₹951.96</b>. It sells at a <b>discount</b> because coupon (10%) &lt; required yield (12%).</p></div>
<table><tr><th>Measure</th><th>Meaning / formula</th></tr>
<tr><td>Coupon rate</td><td>Annual coupon ÷ <b>face value</b></td></tr>
<tr><td>Current yield</td><td>Annual coupon ÷ <b>current market price</b> (100 ÷ 951.96 = 10.50%)</td></tr>
<tr><td>Yield to maturity (YTM)</td><td>The rate (IRR) that equates bond price with PV of all coupons and redemption; the return the market requires if held to maturity</td></tr>
<tr><td>Approx. YTM</td><td>[C + (F − P)/n] ÷ [(F + P)/2]</td></tr>
<tr><td>Yield to call</td><td>YTM assuming the issuer calls (redeems early) at the first call date</td></tr></table>
<div class="box ex"><b>Approx. YTM</b><p>₹1,000 face, 10% coupon, 5 years, price ₹950: [100 + 50/5] ÷ [(1,000 + 950)/2] = 110 ÷ 975 = <b>11.28%</b>.</p></div>
<div class="mini-grid"><div><b>Price–yield rule</b>Bond prices move inversely to interest rates/yields</div><div><b>Premium / par / discount</b>Coupon &gt; YTM → premium; = → par; &lt; → discount</div><div><b>Maturity</b>Longer maturity → bigger price change for a rate change</div><div><b>Coupon</b>Lower coupon (zero-coupon most) → more price sensitivity</div><div><b>Duration</b>Weighted average time to receive cash flows; measure of interest-rate sensitivity</div><div><b>Pull to par</b>As maturity nears, price moves towards face value</div></div>
<table><tr><th>Bond risk</th><th>Meaning</th></tr>
<tr><td>Interest rate (price) risk</td><td>Arises from fluctuating interest rates: rates up → price down</td></tr>
<tr><td>Reinvestment risk</td><td>Coupons may have to be reinvested at lower rates (opposite of price risk)</td></tr>
<tr><td>Default / credit risk</td><td>Issuer may not pay; reflected in credit rating; lower rating → higher yield</td></tr>
<tr><td>Inflation (purchasing power) risk</td><td>Fixed coupons lose real value</td></tr>
<tr><td>Liquidity risk</td><td>Difficult to sell quickly at fair price</td></tr>
<tr><td>Call risk</td><td>Issuer redeems early when rates fall</td></tr></table>
<div class="box pyq"><b>PYQ (Dec 2023)</b><p>Coupon rate = annual coupon ÷ face value; YTM = interest rate required in the market on a bond; interest rate risk = originates from fluctuating interest rates; current yield = annual coupon ÷ bond price → a-iv, b-i, c-iii, d-ii. Jun 2025: factor most likely to affect a corporate bond's interest rate = its <b>credit rating</b>.</p></div>` }, {
  ex: [
    ['Old FD vs new FD (price–yield rule)', 'You hold a bond paying 7% when new bonds now pay 8%. Nobody will pay full price for your 7% bond, so its price must fall until its yield matches 8%. If new rates fall to 6%, your 7% bond becomes attractive and its price rises. Price and yield move in opposite directions.'],
    ['Credit rating like a CIBIL score', 'A person with a low CIBIL score pays higher interest on a personal loan. Similarly, an AA-rated company must offer a higher coupon than an AAA-rated one, because investors want extra return for higher default risk.'],
    ['Current yield in a simple case', 'A ₹1,000 bond with ₹80 yearly interest is bought for ₹800 in the market. Coupon rate is 8% (on face value), but current yield is 80 ÷ 800 = 10% (on price). And since you also gain ₹200 at maturity, the YTM is even higher than 10%.']
  ],
  w: [
    ['Coupon', 'Fixed annual interest paid on a bond.'],
    ['Face value', 'Amount printed on the bond, usually repaid at maturity.'],
    ['Yield to maturity', 'Total annual return if the bond is held to maturity; its IRR.'],
    ['Current yield', 'Annual coupon ÷ current market price.'],
    ['Premium / discount bond', 'Bond selling above / below its face value.'],
    ['Zero-coupon bond', 'Bond with no coupons, issued at a discount and redeemed at face value.'],
    ['Duration', 'Weighted average time to receive a bond\'s cash flows; shows rate sensitivity.'],
    ['Reinvestment risk', 'Risk that coupons are reinvested at lower future rates.'],
    ['Credit rating', 'Grade (e.g. AAA, AA) showing the issuer\'s ability to repay.'],
    ['Callable bond', 'Bond the issuer can redeem before maturity.']
  ],
  en: `A bond is simply a loan you give to a company or the government. In return you get a fixed interest called the coupon every year, and your money back, the face value, at maturity.
How much is a bond worth today? Just discount everything you will receive. Value equals the present value of all coupons plus the present value of the face value, at the rate the market requires. Take a thousand rupee bond with a ten percent coupon for three years, when investors want twelve percent. Its value comes to about nine hundred fifty two rupees. It sells below face value, at a discount, because its coupon is lower than what the market wants.
Now four words that UGC loves to match. Coupon rate is the annual coupon divided by face value. Current yield is the annual coupon divided by the current market price. Yield to maturity is the interest rate required in the market, the full return if you hold till maturity, like an IRR. And interest rate risk is the risk that comes from fluctuating interest rates.
The golden rule: bond prices and interest rates move in opposite directions, like a see saw. If new bonds pay more, your old bond becomes less attractive and its price falls. If the coupon is more than the yield, the bond sells at a premium. Long maturity and low coupon bonds swing the most. Duration measures this sensitivity.
Other risks are reinvestment risk, default or credit risk, inflation risk, liquidity risk and call risk. Credit rating works like a CIBIL score. Lower rating, higher interest demanded.
Memory trick: coupon on face, current on price, YTM on everything.
In June twenty twenty five UGC asked what most affects a corporate bond's interest rate. The answer is credit rating. The trap is confusing coupon rate with current yield.`,
  hi: `Bond बस एक loan है जो आप किसी company या government को देते हैं। बदले में हर साल एक fixed interest मिलता है जिसे coupon कहते हैं, और maturity पर आपका पैसा, यानी face value, वापस।
आज bond की value कितनी है? जो कुछ मिलेगा, सबको discount कर दीजिए। Value बराबर सारे coupons का present value plus face value का present value, उस rate पर जो market चाहता है। एक हज़ार रुपये का bond लीजिए, दस percent coupon, तीन साल, और investors बारह percent चाहते हैं। Value आती है लगभग नौ सौ बावन रुपये। यह face value से नीचे, यानी discount पर बिकता है, क्योंकि coupon market की demand से कम है।
अब चार शब्द जो UGC match करवाना पसंद करता है। Coupon rate यानी annual coupon भाग face value। Current yield यानी annual coupon भाग current market price। Yield to maturity यानी market में required interest rate, maturity तक रखने पर पूरा return, एक IRR की तरह। और interest rate risk वो risk जो fluctuating interest rates से पैदा होता है।
Golden rule: bond prices और interest rates उल्टी दिशा में चलते हैं, see saw की तरह। नए bonds ज़्यादा दें, तो आपका पुराना bond कम attractive, उसका price गिरता है। Coupon yield से ज़्यादा हो तो bond premium पर बिकता है। Long maturity और low coupon वाले bonds सबसे ज़्यादा हिलते हैं। Duration इसी sensitivity को measure करता है।
बाकी risks हैं reinvestment risk, default या credit risk, inflation risk, liquidity risk और call risk। Credit rating CIBIL score जैसी है। Rating कम, तो interest ज़्यादा माँगा जाता है।
Memory trick: coupon face पर, current price पर, YTM सब पर।
जून दो हज़ार पच्चीस में UGC ने पूछा कि corporate bond के interest rate पर सबसे ज़्यादा असर किसका है। जवाब है credit rating। Trap है coupon rate और current yield को mix कर देना।`
});

NEW('p2u4', { h: 'Mergers, acquisitions and takeover defences', hy: 1, html: `
<table><tr><th>Type</th><th>Meaning</th><th>Example idea</th></tr>
<tr><td>Horizontal</td><td>Same industry, same stage</td><td>Two cement companies</td></tr>
<tr><td>Vertical</td><td>Different stages of the same chain (backward / forward)</td><td>Car maker buys a tyre maker</td></tr>
<tr><td>Conglomerate</td><td>Unrelated businesses</td><td>FMCG firm buys a hotel chain</td></tr>
<tr><td>Concentric / congeneric</td><td>Related products, same customers or technology</td><td>Bank buys an insurance company</td></tr>
<tr><td>Reverse merger</td><td>Smaller or loss-making (or unlisted) firm absorbs the larger/listed one</td><td>Tax losses, quick listing</td></tr></table>
<div class="vs"><div><h4>Merger / amalgamation</h4><p class="small">Two or more companies combine; one or a new company survives; shareholders get shares by a swap (exchange) ratio</p></div><div><h4>Acquisition / takeover</h4><p class="small">One company buys controlling stake of another; both may continue to exist. Friendly (board agrees) or hostile (against the target board's wishes)</p></div></div>
<div class="mini-grid"><div><b>Motives</b>Synergy (1 + 1 &gt; 2), economies of scale, market share, diversification, tax benefits, access to technology</div><div><b>Swap ratio</b>Target share value ÷ acquirer share value (₹200 ÷ ₹400 = 0.5 acquirer share per target share)</div><div><b>SEBI SAST 2011</b>Acquiring 25% or more voting rights triggers an open offer for at least 26% more</div><div><b>Tender offer</b>Bidder offers to buy shares directly from shareholders at a stated price</div></div>
<h4>Takeover defences (target's tactics)</h4>
<table><tr><th>Defence</th><th>What it means</th></tr>
<tr><td><b>Pac-man defence</b></td><td>Target makes a counter-bid for the shares of the bidder</td></tr>
<tr><td><b>Poison pill</b></td><td>Rights that let existing shareholders buy extra shares cheaply, diluting the raider</td></tr>
<tr><td><b>White knight</b></td><td>A friendly company is invited to acquire the target instead</td></tr>
<tr><td>White squire</td><td>A friendly party buys a large minority stake (not control) to block the raider</td></tr>
<tr><td><b>Golden parachute</b></td><td>Huge payouts to top managers if they lose jobs after takeover; makes it costly</td></tr>
<tr><td><b>Crown jewel</b></td><td>Target sells or pledges its most valuable asset, making itself unattractive</td></tr>
<tr><td>Greenmail</td><td>Target buys back the raider's shares at a premium so it goes away</td></tr>
<tr><td>Shark repellent</td><td>Charter amendments, e.g. super-majority voting, staggered board</td></tr>
<tr><td>People pill</td><td>Whole management team threatens to resign if takeover succeeds</td></tr>
<tr><td>Scorched earth</td><td>Target deliberately damages its own attractiveness (heavy debt, asset sales)</td></tr></table>
<div class="box pyq"><b>PYQ (Dec 2023)</b><p>"Target makes a counter bid for the stock of the bidder" = <b>Pac-man defence</b> (options were greenmail, poison pill, golden parachute).</p></div>
<div class="box trick"><b>Trick</b><p>Pac-man eats the one chasing it. Poison pill = dilute. White knight = friendly rescuer. Golden parachute = managers' soft landing. Crown jewel = sell the jewel so the thief loses interest.</p></div>` }, {
  ex: [
    ['Pac-man defence in a society election', 'Group A starts buying support to take over Group B\'s committee seats. Group B turns around and starts winning over Group A\'s own members. The hunted becomes the hunter, just like Pac-man turning on the ghosts. In companies, the target bids for the bidder\'s shares.'],
    ['Crown jewel at a family business', 'A rival wants to buy a sweet shop only because of its famous secret recipe and prime location. If the owners sell or lock away the recipe rights, the shop is no longer attractive and the rival walks away. That is the crown jewel defence.'],
    ['Horizontal vs vertical merger', 'Two local dairies joining is horizontal (same business). A dairy buying the cattle-feed supplier is vertical backward; a dairy buying a chain of milk booths is vertical forward.']
  ],
  w: [
    ['Merger', 'Combination of two or more companies into one.'],
    ['Acquisition', 'Buying a controlling interest in another company.'],
    ['Hostile takeover', 'Takeover attempted against the wishes of the target\'s board.'],
    ['Synergy', 'Combined value greater than the sum of separate values.'],
    ['Swap ratio', 'Number of acquirer shares given for each target share.'],
    ['Open offer', 'Offer to buy shares from public shareholders, required under SEBI SAST.'],
    ['Poison pill', 'Defence that dilutes the raider by issuing cheap shares to others.'],
    ['White knight', 'Friendly acquirer invited to save the target from a hostile bidder.'],
    ['Golden parachute', 'Large severance benefits for top managers on takeover.'],
    ['Greenmail', 'Buying back the raider\'s stake at a premium to stop the takeover.']
  ],
  en: `Mergers and acquisitions are about companies coming together. In a merger, two companies combine into one. In an acquisition or takeover, one company buys control of another. A takeover can be friendly, where the target's board agrees, or hostile, where it does not.
Types first. Horizontal means same business, like two cement companies. Vertical means different stages of the same chain. A car maker buying a tyre maker is backward, buying showrooms is forward. Conglomerate means unrelated businesses. Concentric means related products or customers. And a reverse merger is when a smaller or unlisted company absorbs a bigger or listed one.
Why merge? Synergy, where one plus one becomes more than two. Also scale, market share, diversification and tax benefits. In India, under SEBI's takeover code of twenty eleven, crossing twenty five percent voting rights triggers an open offer for at least twenty six percent more.
Now the fun part, takeover defences. Imagine a raider is chasing the target company. The Pac man defence: the target turns around and makes a counter bid for the bidder's own shares, like Pac man eating the ghost chasing him. Poison pill: existing shareholders get rights to buy cheap shares, which dilutes the raider. White knight: a friendly company is invited to buy the target instead. Golden parachute: top managers get huge payouts if they are removed, making the takeover expensive. Crown jewel: the target sells its most valuable asset, so the raider loses interest. Greenmail: the target buys back the raider's shares at a premium. Shark repellent changes the company's rules, and people pill means the whole management threatens to quit.
Memory trick: Pac man eats, pill poisons, knight rescues, parachute lands softly, jewel disappears.
UGC in December twenty twenty three asked the counter bid defence. The answer is Pac man. The trap is choosing greenmail or poison pill.`,
  hi: `Mergers और acquisitions का मतलब है companies का एक साथ आना। Merger में दो companies मिलकर एक बन जाती हैं। Acquisition या takeover में एक company दूसरी का control खरीद लेती है। Takeover friendly हो सकता है, जहाँ target का board मान जाता है, या hostile, जहाँ नहीं मानता।
पहले types। Horizontal मतलब same business, जैसे दो cement companies। Vertical मतलब same chain के अलग stages। Car maker tyre maker खरीदे तो backward, showrooms खरीदे तो forward। Conglomerate मतलब बिल्कुल अलग businesses। Concentric मतलब related products या customers। और reverse merger तब जब छोटी या unlisted company बड़ी या listed company को absorb कर ले।
Merge क्यों करें? Synergy, जहाँ एक plus एक दो से ज़्यादा बनता है। साथ में scale, market share, diversification और tax benefits। India में SEBI के takeover code दो हज़ार ग्यारह के तहत पच्चीस percent voting rights cross करने पर कम से कम छब्बीस percent और का open offer देना पड़ता है।
अब मज़ेदार हिस्सा, takeover defences। सोचिए एक raider target company का पीछा कर रहा है। Pac man defence: target पलटकर bidder के ही shares के लिए counter bid कर देता है, जैसे Pac man पीछा करने वाले ghost को खा जाता है। Poison pill: existing shareholders को सस्ते shares खरीदने के rights मिलते हैं, जिससे raider dilute हो जाता है। White knight: एक friendly company को target खरीदने बुलाया जाता है। Golden parachute: top managers को हटाने पर बहुत बड़ा payout, जिससे takeover महँगा हो जाता है। Crown jewel: target अपना सबसे valuable asset बेच देता है, ताकि raider की interest खत्म हो जाए। Greenmail: target raider के shares premium पर वापस खरीद लेता है। Shark repellent company के rules बदलता है, और people pill मतलब पूरी management इस्तीफे की धमकी देती है।
Memory trick: Pac man खाता है, pill ज़हर देती है, knight बचाता है, parachute धीरे उतारता है, jewel गायब होता है।
UGC ने दिसंबर दो हज़ार तेईस में counter bid वाली defence पूछी। जवाब है Pac man। Trap है greenmail या poison pill चुन लेना।`
});

NEW('p2u4', { h: 'Venture capital and private equity: stages and features', hy: 1, html: `
<div class="vs"><div><h4>Venture capital (VC)</h4><p class="small">Equity (or quasi-equity) in young, high-risk, high-growth start-ups · investors also give mentoring, contacts, board guidance ("hands-on") · long horizon, typically 5–10 years · exit through IPO or sale</p></div><div><h4>Private equity (PE)</h4><p class="small">Larger investments in more mature, usually unlisted (or listed via PIPE) companies · growth capital, buyouts, turnarounds · aims at value creation through better governance and operations, then exit</p></div></div>
<table><tr><th>Stage</th><th>Purpose</th><th>Risk</th></tr>
<tr><td>Seed</td><td>Idea, research, prototype</td><td>Highest</td></tr>
<tr><td>Start-up</td><td>Set up, first product, early marketing</td><td>Very high</td></tr>
<tr><td>Early stage / first round</td><td>Begin commercial production and sales</td><td>High</td></tr>
<tr><td>Expansion / second &amp; third round</td><td>Scale up capacity, markets, working capital</td><td>Medium</td></tr>
<tr><td>Mezzanine / bridge</td><td>Pre-IPO finance, often debt with equity kicker</td><td>Lower</td></tr>
<tr><td>Buyout (LBO / MBO)</td><td>Buying control, often with heavy debt; MBO by existing managers</td><td>Varies</td></tr>
<tr><td>Turnaround</td><td>Reviving a sick or distressed company</td><td>High</td></tr></table>
<div class="flow"><div>Deal origination<small>find proposals</small></div><div>Screening<small>fit with fund's focus</small></div><div>Due diligence &amp; evaluation<small>team, market, product</small></div><div>Deal structuring<small>price, instrument, rights</small></div><div>Post-investment monitoring<small>board seat, guidance</small></div><div>Exit<small>IPO, strategic sale, buy-back, secondary sale</small></div></div>
<div class="mini-grid"><div><b>Common features of PE & VC</b>Invest in firms not able / ready to raise from the public; independent pools from institutions and HNIs; relatively few regulations; long-term equity; active involvement</div><div><b>Angel investor</b>Wealthy individual funding very early-stage start-ups, often before VCs</div><div><b>India's regulation</b>SEBI (Alternative Investment Funds) Regulations, 2012; VC funds fall in Category I AIF</div><div><b>Main benefit to the company</b>Access to expertise and guidance, not just money (Jun 2025 PYQ)</div></div>
<div class="box pyq"><b>PYQs</b><p>Jun 2023: "uncommon" feature = "their investment is used for financial or operating restructuring of the investor companies" (they restructure <i>investee</i> firms, not investors). Dec 2023: recent focus of PE/VC in India = <b>value creation</b>; responsible-investing principles have helped build an <b>inclusive and equitable economy</b> and <b>earned the trust of global investors</b>.</p></div>
<div class="box trap"><b>Trap</b><p>VC is risk capital, not a loan; it does not demand fixed interest or collateral. The seed stage, not the buyout, carries the highest risk.</p></div>` }, {
  ex: [
    ['Shark Tank style VC', 'Two engineering friends have a food-delivery app idea for small towns. An investor puts ₹50 lakh for 20% equity and also helps them hire, find restaurants and plan pricing. No EMI, no collateral, but she shares in the success. That is venture capital: money plus mentoring.'],
    ['Stages like a cricket player\'s career', 'Seed is the under-14 trial, start-up is the first district match, early stage is the Ranji debut, expansion is the IPL contract, and the IPO is like being picked for India. Each stage needs different support, and risk of failure falls as the player proves himself.'],
    ['Management buyout', 'The managers of a printing press that the owner wants to sell buy it themselves, using some savings and a big bank loan. That is an MBO, a type of buyout deal where private equity often provides part of the money.']
  ],
  w: [
    ['Venture capital', 'Risk equity finance plus expertise for young high-growth firms.'],
    ['Private equity', 'Equity investment in mostly unlisted, more mature companies.'],
    ['Seed capital', 'Very first money used to develop an idea or prototype.'],
    ['Mezzanine finance', 'Hybrid of debt and equity, often used just before an IPO.'],
    ['LBO', 'Leveraged buyout: buying a company mainly with borrowed money.'],
    ['MBO', 'Management buyout: existing managers buy the business.'],
    ['Due diligence', 'Detailed investigation of a business before investing.'],
    ['Exit route', 'Way the investor sells its stake: IPO, strategic sale, buy-back.'],
    ['Angel investor', 'Individual who funds start-ups at the earliest stage.'],
    ['AIF', 'Alternative Investment Fund, SEBI\'s framework for VC and PE funds.']
  ],
  en: `Picture two friends with a brilliant app idea but no money and no track record. Banks will not lend because there is no collateral and no profit yet. This is where venture capital comes in.
Venture capital is risk capital, given as equity to young, high growth start ups. The big point is that venture capitalists also give expertise, contacts and guidance. They sit on the board and help. UGC asked in June twenty twenty five the main advantage of venture capital, and the answer was access to expertise and guidance from investors.
Private equity is the bigger cousin. It invests in more mature companies, usually unlisted, for growth, buyouts or turnarounds, and aims at value creation before selling.
Now the stages, from the riskiest. Seed stage is the idea and prototype. Start up stage is setting up and the first product. Early stage begins commercial sales. Expansion stage scales up. Mezzanine or bridge finance comes just before an IPO. Then there are buyouts, a leveraged buyout using heavy debt and a management buyout by existing managers, and turnaround finance for sick companies. Think of a cricketer's career, from under fourteen trials to the Indian team. Risk keeps falling as he proves himself.
The process is deal origination, screening, due diligence, structuring, monitoring, and finally exit through IPO, strategic sale, buy back or a secondary sale.
Common features: both invest in firms that cannot or are not ready to raise money from the public, both are pools from institutions and rich individuals, and both face relatively few regulations. In India they work under SEBI's Alternative Investment Funds regulations of twenty twelve.
Memory trick: seed, start, early, expand, mezzanine, exit.
The trap: an uncommon feature is restructuring the investor companies. They restructure the companies they invest in, not themselves. And the seed stage is the riskiest.`,
  hi: `सोचिए दो दोस्तों के पास एक शानदार app idea है, पर न पैसा है, न track record। Bank loan नहीं देगा, क्योंकि न collateral है न अभी profit। यहीं venture capital आता है।
Venture capital risk capital है, जो young, high growth start ups को equity के रूप में दिया जाता है। बड़ी बात यह है कि venture capitalists expertise, contacts और guidance भी देते हैं। वो board पर बैठते हैं और मदद करते हैं। UGC ने जून दो हज़ार पच्चीस में venture capital का main advantage पूछा, जवाब था investors से expertise और guidance मिलना।
Private equity इसका बड़ा भाई है। यह mature companies में invest करता है, आमतौर पर unlisted, growth, buyouts या turnaround के लिए, और बेचने से पहले value creation पर focus करता है।
अब stages, सबसे risky से शुरू। Seed stage में idea और prototype। Start up stage में setup और पहला product। Early stage में commercial sales शुरू। Expansion stage में scale up। Mezzanine या bridge finance IPO से ठीक पहले। फिर buyouts, यानी heavy debt से leveraged buyout और existing managers द्वारा management buyout, और sick companies के लिए turnaround finance। एक cricketer का career सोचिए, under fourteen trial से Indian team तक। जैसे जैसे वो खुद को prove करता है, risk घटता जाता है।
Process है deal origination, screening, due diligence, structuring, monitoring, और आखिर में exit, IPO, strategic sale, buy back या secondary sale से।
Common features: दोनों उन firms में invest करते हैं जो public से पैसा नहीं ले सकतीं या अभी ready नहीं हैं, दोनों institutions और अमीर लोगों के pools हैं, और दोनों पर regulations कम हैं। India में ये SEBI के Alternative Investment Funds regulations दो हज़ार बारह के तहत काम करते हैं।
Memory trick: seed, start, early, expand, mezzanine, exit।
Trap: uncommon feature है investor companies का restructuring। वो जिन companies में invest करते हैं उन्हें restructure करते हैं, खुद को नहीं। और सबसे risky है seed stage।`
});

NEW('p2u4', { h: 'Functions and structure of financial markets', hy: 0, html: `
<p>A <b>financial market</b> is any place or system where financial assets (shares, bonds, deposits, currencies, derivatives) are created and traded. It links <b>savers</b> (surplus units) with <b>borrowers/users</b> (deficit units).</p>
<div class="mini-grid"><div><b>Mobilise savings</b>Channel household savings into productive investment</div><div><b>Price discovery</b>Demand and supply set prices and interest rates</div><div><b>Liquidity</b>Investors can sell assets quickly for cash</div><div><b>Reduce transaction costs</b>Lower search and information costs</div><div><b>Facilitate trading</b>Buying and selling of financial instruments (primary function, Jun 2025 PYQ)</div><div><b>Risk sharing</b>Spread and transfer risk, e.g. via derivatives, insurance</div><div><b>Capital allocation</b>Funds flow to the most efficient users</div><div><b>Monetary policy transmission</b>RBI's rate changes pass to the economy</div></div>
<table><tr><th>Basis</th><th>Classification</th></tr>
<tr><td>Maturity</td><td><b>Money market</b> (up to 1 year: call money, T-bills, CP, CD, repo) vs <b>capital market</b> (more than 1 year: shares, bonds)</td></tr>
<tr><td>Issue stage</td><td><b>Primary</b> (new issues, money goes to the issuer) vs <b>secondary</b> (existing securities traded among investors, stock exchanges)</td></tr>
<tr><td>Delivery</td><td><b>Spot / cash</b> vs <b>derivatives</b> (forwards, futures, options, swaps)</td></tr>
<tr><td>Organisation</td><td><b>Organised</b> (regulated: RBI, SEBI) vs <b>unorganised</b> (moneylenders, indigenous bankers)</td></tr>
<tr><td>Claim</td><td><b>Debt</b> market vs <b>equity</b> market</td></tr></table>
<div class="box tip"><b>Regulators in India</b><p>RBI: money, government securities and forex markets · SEBI: capital (securities) market and commodity derivatives · IRDAI: insurance · PFRDA: pensions.</p></div>
<div class="box trap"><b>Trap</b><p>The secondary market does not give fresh money to the company; it provides liquidity and price discovery. Money market ≠ capital market: the dividing line is one year.</p></div>` }, {
  ex: [
    ['Sabzi mandi as a market', 'A vegetable mandi brings farmers and buyers to one place so price is discovered quickly, nobody has to search door to door, and a farmer can sell his crop the same day. A stock exchange does the same for shares: price discovery, low search cost and liquidity.'],
    ['Primary vs secondary with an IPO', 'When a company launches an IPO and you apply, your money goes to the company: primary market. Next week, when you sell those shares on NSE to another investor, the company gets nothing; money moves between investors: secondary market.'],
    ['Money market like a short hand-loan', 'A bank short of cash for one night borrows from another bank in the call money market and repays the next day. That is the money market (up to one year). A company raising money for a 10-year factory uses the capital market.']
  ],
  w: [
    ['Financial market', 'System where financial assets are created and traded.'],
    ['Price discovery', 'Process by which buying and selling sets a fair price.'],
    ['Liquidity', 'Ease of converting an asset into cash without much loss.'],
    ['Money market', 'Market for short-term funds, up to one year.'],
    ['Capital market', 'Market for long-term funds, more than one year.'],
    ['Primary market', 'Market for new issues of securities.'],
    ['Secondary market', 'Market where existing securities are traded among investors.'],
    ['T-bill', 'Treasury bill: short-term government borrowing instrument.'],
    ['Repo', 'Borrowing by selling securities with a promise to buy them back.'],
    ['Derivative', 'Contract whose value comes from an underlying asset.']
  ],
  en: `Why do we need financial markets at all? Think of a sabzi mandi. Farmers have vegetables, buyers need them, and the mandi brings them together. Prices are discovered quickly, nobody wastes time searching, and a farmer can sell the same day. Financial markets do exactly this for money. They connect savers, who have extra money, with borrowers, who need it.
Their main functions. One, they mobilise savings into productive investment. Two, price discovery, meaning buying and selling sets prices and interest rates. Three, liquidity, you can sell your investment quickly for cash. Four, they reduce transaction costs, the cost of searching and getting information. Five, they facilitate buying and selling of financial instruments. Six, risk sharing through tools like derivatives. Seven, they allocate capital to the best users.
UGC in June twenty twenty five asked the primary function of financial markets. The answer was facilitating buying and selling of financial instruments.
Now classification. By maturity, the money market deals in funds up to one year, like call money, treasury bills, commercial paper, certificates of deposit and repo. The capital market deals in funds for more than one year, like shares and bonds. By stage, the primary market is for new issues, where money goes to the company, like an IPO. The secondary market is where existing shares change hands among investors, like trading on NSE. By delivery, spot versus derivatives. And organised versus unorganised, like a regulated bank versus a village moneylender.
In India, RBI regulates the money, government securities and forex markets. SEBI regulates the securities market.
Memory trick: M P L T, mobilise, price, liquidity, transaction cost.
The trap: the secondary market gives no fresh money to the company. It only gives liquidity and price discovery. And remember, one year is the dividing line between money and capital markets.`,
  hi: `Financial markets की ज़रूरत ही क्यों है? एक सब्ज़ी मंडी सोचिए। किसानों के पास सब्ज़ी है, buyers को चाहिए, और मंडी दोनों को मिलाती है। Price जल्दी तय होता है, कोई searching में time waste नहीं करता, और किसान उसी दिन बेच सकता है। Financial markets पैसे के लिए बिल्कुल यही करते हैं। वो savers, जिनके पास extra पैसा है, को borrowers से जोड़ते हैं, जिन्हें पैसा चाहिए।
Main functions। एक, savings को productive investment में लगाना। दो, price discovery, यानी buying और selling से prices और interest rates तय होते हैं। तीन, liquidity, आप अपना investment जल्दी cash में बदल सकते हैं। चार, transaction costs घटाना, यानी searching और information की cost। पाँच, financial instruments की buying और selling को facilitate करना। छह, derivatives जैसे tools से risk sharing। सात, capital को best users तक पहुँचाना।
UGC ने जून दो हज़ार पच्चीस में financial markets का primary function पूछा। जवाब था financial instruments की buying और selling facilitate करना।
अब classification। Maturity के हिसाब से, money market एक साल तक के funds का, जैसे call money, treasury bills, commercial paper, certificates of deposit और repo। Capital market एक साल से ज़्यादा के funds का, जैसे shares और bonds। Stage के हिसाब से, primary market नए issues का, जहाँ पैसा company को जाता है, जैसे IPO। Secondary market जहाँ existing shares investors के बीच बिकते हैं, जैसे NSE पर trading। Delivery के हिसाब से spot versus derivatives। और organised versus unorganised, जैसे regulated bank versus गाँव का साहूकार।
India में RBI money, government securities और forex markets regulate करता है। SEBI securities market regulate करता है।
Memory trick: M P L T, mobilise, price, liquidity, transaction cost।
Trap: secondary market से company को कोई fresh पैसा नहीं मिलता। वो सिर्फ liquidity और price discovery देता है। और याद रखिए, money और capital market के बीच की line एक साल है।`
});

NEW('p2u4', { h: 'Hedging exchange-rate risk: forwards, futures, options, swaps, money-market hedge', hy: 1, html: `
<p><b>Hedging</b> = taking an opposite position to reduce or lock in the effect of exchange-rate changes on a foreign-currency receipt or payment.</p>
<div class="box ex"><b>Running example: an Indian exporter</b><p>Will receive <b>$10,000 in 3 months</b>. Spot ₹83.00/$. 3-month forward ₹83.50/$. Risk: rupee strengthens (dollar falls) before payment.</p></div>
<table><tr><th>Tool</th><th>How it works</th><th>Exporter's result</th></tr>
<tr><td><b>Forward contract</b></td><td>OTC agreement with a bank to sell $ at a fixed rate on a future date; tailor-made, no upfront cost, obligatory</td><td>Locks ₹83.50 × 10,000 = <b>₹8,35,000</b> whatever the spot later</td></tr>
<tr><td><b>Futures</b></td><td>Exchange-traded, standardised lot and dates, margin and daily mark-to-market (USD-INR futures on NSE/BSE)</td><td>Sell USD-INR futures; gain on futures offsets loss if $ falls</td></tr>
<tr><td><b>Options</b></td><td>Right but not obligation; pay a premium. Exporter buys a <b>put</b> on $ (right to sell), importer buys a <b>call</b></td><td>Put at ₹83, premium ₹0.50: if spot falls to ₹81 → exercise, net ₹82.50; if spot rises to ₹85 → let it lapse, net ₹84.50</td></tr>
<tr><td><b>Swaps</b></td><td>Exchange of cash-flow streams: currency swap (principal and interest in two currencies); interest-rate swap (fixed vs floating)</td><td>Used for long-term exposures such as a foreign-currency loan</td></tr>
<tr><td><b>Money-market hedge</b></td><td>Borrow/lend in two money markets to create a synthetic forward</td><td>See below</td></tr></table>
<div class="box ex"><b>Money-market hedge (receivable)</b><p>US interest 1% for the quarter, India 1.5% for the quarter. (1) Borrow PV of $10,000 in US: 10,000 ÷ 1.01 = $9,900.99. (2) Convert at spot 83 = ₹8,21,782. (3) Invest in India at 1.5% → ₹8,34,109 after 3 months. (4) Repay the $ loan with the $10,000 received. Compare: forward gives ₹8,35,000 &gt; ₹8,34,109 → forward is slightly better here. (Interest rate parity forward = 83 × 1.015 ÷ 1.01 = ₹83.41.)</p></div>
<div class="vs"><div><h4>Receivable (exporter)</h4><p class="small">Sell forward · buy put · borrow foreign currency, convert, invest at home</p></div><div><h4>Payable (importer)</h4><p class="small">Buy forward · buy call · borrow home currency, convert, invest abroad</p></div></div>
<div class="mini-grid"><div><b>Internal techniques</b>Netting, matching, leading &amp; lagging, invoicing in home currency, pooling, natural hedge</div><div><b>Leading &amp; lagging</b>Speed up or delay payments/receipts depending on expected currency moves</div><div><b>Forward vs futures</b>OTC, customised, settled at maturity vs exchange, standardised, daily MTM</div><div><b>Option payoff</b>Downside protected, upside kept; cost = premium</div></div>
<div class="box pyq"><b>PYQ (Dec 2023)</b><p>Instrument often used to protect the value of a foreign-currency-denominated transaction = <b>forward hedge</b>.</p></div>
<div class="box trap"><b>Trap</b><p>A forward removes downside and upside both; only an option keeps the upside. An exporter needs a <b>put</b>, not a call.</p></div>` }, {
  ex: [
    ['Forward like booking a tatkal fare early', 'A Surat diamond exporter expecting $10,000 in 3 months books a forward with his bank at ₹83.50. Even if the dollar falls to ₹81, he gets ₹8,35,000. Like fixing a price in advance, he loses the chance of a better rate but sleeps peacefully.'],
    ['Option like crop insurance', 'A farmer pays a small premium for crop insurance; if the crop fails he is protected, if the crop is good he enjoys it. An exporter buying a put option pays ₹0.50 per dollar: if the dollar falls he sells at ₹83, if it rises he sells at the higher market rate.'],
    ['Leading and lagging in a family', 'If you expect your NRI brother\'s dollars to become worth more next month, you ask him to delay sending (lag). If you fear the dollar will fall, you ask him to send now (lead). Companies time payments and receipts the same way.']
  ],
  w: [
    ['Hedging', 'Taking an offsetting position to reduce risk.'],
    ['Spot rate', 'Exchange rate for immediate delivery (about 2 working days).'],
    ['Forward rate', 'Rate agreed today for exchange on a future date.'],
    ['Futures', 'Standardised exchange-traded forward with margin and daily settlement.'],
    ['Mark-to-market', 'Daily settlement of gains and losses on futures.'],
    ['Put option', 'Right, not obligation, to sell at a fixed (strike) price.'],
    ['Call option', 'Right, not obligation, to buy at a fixed (strike) price.'],
    ['Premium', 'Price paid by the option buyer to the seller.'],
    ['Currency swap', 'Exchange of principal and interest in one currency for another.'],
    ['Money-market hedge', 'Borrowing and lending in two currencies to lock in a rate.']
  ],
  en: `Imagine you are a textile exporter in Tiruppur. You have shipped shirts and will receive ten thousand dollars in three months. Today one dollar is eighty three rupees. But what if the rupee strengthens and the dollar falls to eighty one? You lose twenty thousand rupees. Hedging is how you protect yourself.
Tool one, the forward contract. You agree with your bank today to sell ten thousand dollars after three months at eighty three fifty. Whatever happens, you get eight lakh thirty five thousand rupees. No upfront cost, made to measure, but you must honour it. You lose the downside and also the upside. UGC asked in December twenty twenty three the instrument often used to protect a foreign currency transaction. Answer, forward hedge.
Tool two, futures. Same idea, but traded on an exchange like NSE, with standard lot sizes, margin and daily mark to market.
Tool three, options. You pay a premium and get a right, not an obligation. An exporter buys a put, the right to sell dollars. Say strike eighty three and premium fifty paise. If the dollar falls to eighty one, you exercise and net eighty two fifty. If it rises to eighty five, you simply let the option lapse and net eighty four fifty. It works like crop insurance. Importers buy a call.
Tool four, swaps, where two parties exchange cash flows, like a currency swap or an interest rate swap. Used for long term exposures.
Tool five, money market hedge. Borrow dollars today equal to the present value of your receivable, convert to rupees, invest in India, and repay the dollar loan when your money arrives. In our example it gives about eight lakh thirty four thousand, slightly less than the forward.
Memory trick: exporter puts, importer calls.
The trap: only an option keeps the upside. And an exporter needs a put, not a call.`,
  hi: `सोचिए आप Tiruppur के textile exporter हैं। आपने shirts भेज दी हैं और तीन महीने बाद दस हज़ार dollar मिलेंगे। आज एक dollar तिरासी रुपये का है। पर अगर rupee मज़बूत हो जाए और dollar इक्यासी पर आ जाए? आपको बीस हज़ार रुपये का नुकसान। Hedging से आप खुद को protect करते हैं।
पहला tool, forward contract। आप आज bank से तय करते हैं कि तीन महीने बाद दस हज़ार dollar तिरासी पचास पर बेचेंगे। कुछ भी हो, आपको आठ लाख पैंतीस हज़ार रुपये मिलेंगे। कोई upfront cost नहीं, customised, पर निभाना ज़रूरी। Downside भी गया और upside भी। UGC ने दिसंबर दो हज़ार तेईस में पूछा कि foreign currency transaction को protect करने के लिए अक्सर कौन सा instrument use होता है। जवाब, forward hedge।
दूसरा tool, futures। Same idea, पर NSE जैसे exchange पर trade होता है, standard lot size, margin और daily mark to market के साथ।
तीसरा tool, options। आप premium देते हैं और right मिलता है, obligation नहीं। Exporter put खरीदता है, यानी dollar बेचने का right। मान लीजिए strike तिरासी और premium पचास पैसे। Dollar इक्यासी पर गिरे, तो exercise कीजिए, net बयासी पचास। Dollar पचासी पर जाए, तो option छोड़ दीजिए, net चौरासी पचास। यह crop insurance जैसा है। Importers call खरीदते हैं।
चौथा tool, swaps, जिसमें दो parties cash flows exchange करती हैं, जैसे currency swap या interest rate swap। Long term exposures के लिए।
पाँचवाँ tool, money market hedge। आज receivable के present value जितने dollar borrow कीजिए, rupees में convert कीजिए, India में invest कीजिए, और पैसा आने पर dollar loan चुका दीजिए। हमारे example में लगभग आठ लाख चौंतीस हज़ार मिलते हैं, forward से थोड़ा कम।
Memory trick: exporter put, importer call।
Trap: upside सिर्फ option में बचता है। और exporter को put चाहिए, call नहीं।`
});
