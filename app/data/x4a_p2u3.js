if (!window.DEEPEN) window.DEEPEN = function (uid, i, html) { var u = (window.UNITS || []).find(function (x) { return x.id === uid; }); if (u && u.sections[i] && html) u.sections[i].html = html; };
/* Deepened notes for p2u3 Business Economics, sections 0-7 */

DEEPEN('p2u3', 0, `
<h3>What is business economics?</h3>
<p>Business (managerial) economics applies micro-economic tools to business decisions: demand forecasting, pricing, cost, production, capital budgeting. In plain words, economics tells us how buyers, sellers and markets behave; business economics takes those tools and asks a manager's question: <b>"Given limited money, staff and time, what should my firm do next?"</b></p>
<div class="box ex"><b>Everyday example: the chai stall</b><p>Ramesh runs a chai stall near a railway station. Should he raise the price from 10 to 12 rupees? (demand and elasticity). Should he hire a helper? (production, returns to a factor). Is a second stall worth the extra rent? (cost and incremental reasoning). Will the new café across the road cut his sales? (market structure). Every one of these is a business-economics decision.</p></div>
<p>Classic definition (Spencer and Siegelman): managerial economics is <b>"the integration of economic theory with business practice for the purpose of facilitating decision-making and forward planning by management."</b> Joel Dean wrote the first textbook, <b>Managerial Economics (1951)</b>, and is often called its father.</p>

<h3>Nature of business economics</h3>
<ul>
<li><b>Micro-economic in character</b>: it studies one firm, its demand, costs and prices. Macro-economics (national income, inflation, BoP) is used only as the <b>environment</b> in which the firm works.</li>
<li><b>Applied and pragmatic</b>: it uses theory to solve real problems, ignoring complexities that do not matter for the decision.</li>
<li><b>Normative / prescriptive</b>: it says what the firm <b>ought</b> to do, not only what is.</li>
<li><b>Decision-oriented and forward-looking</b>: it compares alternative courses of action using economic analysis.</li>
<li><b>Inter-disciplinary</b>: draws on statistics, accounting, operations research and management.</li>
</ul>
<p>What it is <b>not</b>: general theories of distribution (rent, wages, interest) belong to general economic theory, not to the basic nature of business economics (Jun 2014 PYQ).</p>

<h3>Scope</h3>
<table><tr><th>Area</th><th>Typical business question</th></tr>
<tr><td>Demand analysis and forecasting</td><td>How many units will sell next year?</td></tr>
<tr><td>Production and cost analysis</td><td>How much to produce, with which input mix, at what cost?</td></tr>
<tr><td>Pricing decisions</td><td>What price, for which market structure?</td></tr>
<tr><td>Profit management</td><td>Planning, measuring and controlling profit</td></tr>
<tr><td>Capital management</td><td>Capital budgeting, which project to invest in</td></tr>
<tr><td>Macro environment (external)</td><td>Business cycles, policy, inflation, trade</td></tr>
</table>

<div class="vs"><div><h4>Micro-economics</h4><p class="small">Individual units: product pricing, consumer behaviour, factor pricing (rent, wages), theory of the firm, location of industry, behaviour of firms.</p></div><div><h4>Macro-economics</h4><p class="small">Aggregates: national income, balance of payments, level of savings and investment, employment, inflation, the general interest rate (as per the UGC key).</p></div></div>
<p>Micro-economics assumes human beings are rational and information is free: that is its pitfall. Macro variables (GDP, employment, inflation) cannot be tested by repeated laboratory experiments; the Great Depression taught economists to understand aggregate variables better (Dec 2023 passage questions).</p>
<div class="formula">GDP (expenditure method) = C + I + G + (X − M)<br>GNP at factor cost = GNP at market prices − Indirect taxes + Subsidies</div>
<p>Worked: GNP at market prices 500, indirect taxes 60, subsidies 10 → GNP at factor cost = 500 − 60 + 10 = 450. Net personal income is <b>not</b> a component of GDP.</p>
<p><b>Business cycles in order (old to new):</b> Great Depression (1929) → Dot-com bubble burst (2000) → Global Financial Crisis (2008) → Covid pandemic (2020).</p>

<h3>Basic principles used in decisions</h3>
<div class="mini-grid"><div><b>Incremental principle</b>Take a decision if incremental revenue exceeds incremental cost</div><div><b>Opportunity cost</b>Cost of the next-best alternative given up</div><div><b>Equi-marginal</b>Allocate resources so the marginal return per rupee is equal everywhere</div><div><b>Discounting</b>A rupee tomorrow is worth less than a rupee today</div><div><b>Time perspective</b>Consider short-run and long-run effects</div><div><b>Sunk cost</b>Already spent and unrecoverable: ignore it</div></div>
<p>When choosing among alternatives, a manager compares <b>differential revenues and costs</b>: opportunity costs and economic profit, and incremental and marginal costs are relevant; fixed and sunk costs are not (Dec 2023).</p>

<h3>Objectives of the firm</h3>
<table><tr><th>Objective / theory</th><th>Author</th><th>Core idea</th></tr>
<tr><td>Profit maximisation</td><td>Traditional theory</td><td>Produce where MR = MC</td></tr>
<tr><td>Sales revenue maximisation</td><td>W.J. Baumol (1959)</td><td>Maximise total revenue subject to a minimum profit constraint</td></tr>
<tr><td>Growth maximisation (balanced growth)</td><td>Robin Marris (1964)</td><td>Maximise balanced growth rate of demand and capital, subject to managerial and financial constraints</td></tr>
<tr><td>Managerial utility</td><td>O.E. Williamson (1964)</td><td>Managers maximise own utility: staff, perks (emoluments), discretionary investment</td></tr>
<tr><td>Behavioural theory / satisficing</td><td>Cyert and March (1963); H.A. Simon</td><td>Firm is a coalition of groups; it aims at "satisfactory", not maximum, results</td></tr>
<tr><td>Wealth / value maximisation</td><td>Modern finance view</td><td>Maximise the present value of the firm (shareholders' wealth)</td></tr>
</table>
<p>Profit maximisation is <b>not</b> the sole objective of modern firms; separation of ownership and control gave rise to the managerial theories (Baumol, Marris, Williamson) and behavioural theories (Cyert and March, Simon).</p>
<div class="box ex"><b>Worked example: Baumol</b><p>A firm's profit is highest (₹20 lakh) at 1,000 units, where TR = ₹80 lakh. Shareholders need at least ₹12 lakh profit. At 1,400 units TR = ₹95 lakh and profit = ₹12 lakh. A Baumol firm chooses 1,400 units: more sales, profit just meets the constraint.</p></div>

<h3>Decision-making process</h3>
<div class="flow"><div>Define objective<small>what we want</small></div><div>Identify the business problem</div><div>Collect and analyse data</div><div>Develop alternatives</div><div>Select and implement</div></div>
<p>Jun 2024 key: E, D, C, B, A (objective → issue → data → alternatives → select and implement). Jun 2026 key: B, A, E, C, D (define problem → determine objective → identify possible solutions → select best → implement). Read the options: only one fits each list.</p>
<p><b>Architecture of the ideal firm (Salvatore):</b> concentrates on core competencies and outsources the rest → is a learning organisation → operates extremely efficient plants → seamlessly combines the physical with the virtual → is a real-time enterprise (C, B, A, D, E).</p>
<p>Business decision makers face complex, chaotic real conditions (true); decisions taken without economic logic are <b>not</b> always rational (Nov 2017).</p>

<div class="box trick"><b>Exam tricks</b><p>Match by keyword: <b>Sales</b> → Baumol; <b>Growth</b> → Marris; <b>Managerial utility / discretion</b> → Williamson; <b>Satisficing / behavioural</b> → Cyert and March (also Simon). "Maximisation of growth rate subject to managerial and financial constraints" = Robin Marris, not Friedman or Simon.</p></div>
<div class="box trap"><b>Traps</b><p>Interest rate is put under macro in the key; location of industry and behaviour of firms are micro. Sunk costs are never relevant. "Profit maximisation is the sole objective" is false. Two different decision-sequence keys exist; check whether the list begins with "objective" or "problem".</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Objectives matched to authors (2017, 2019); Marris growth (2019); decision steps order (2024, 2026); ideal firm architecture (2026); micro vs macro areas (2025); business cycles chronology (2025); GDP components and GNP at factor cost (2015, 2016); nature of business economics (2014, 2017); differential analysis (2023); passage-based questions on economics and modelling (2023).</p></div>
`);

DEEPEN('p2u3', 1, `
<h3>Demand from first principles</h3>
<p>Demand is not just desire: it is <b>desire backed by ability and willingness to pay</b>, at a price, over a period of time. A student wanting an iPhone without money is not demand.</p>
<p><b>Law of demand</b> (Marshall): other things equal, quantity demanded falls as price rises, so the demand curve slopes downward. Why?</p>
<ul>
<li><b>Diminishing marginal utility</b> (Gossen's first law): each extra unit gives less satisfaction, so you buy more only at a lower price.</li>
<li><b>Income effect</b>: a price fall raises real income, so you can buy more.</li>
<li><b>Substitution effect</b>: the good becomes cheaper relative to others.</li>
<li><b>Entry of new buyers</b>: a lower price brings in buyers who could not afford it before (true but only a partial explanation, Jul 2016).</li>
</ul>
<p>Future expectations are <b>not</b> a reason for the law; they are an <b>exception</b>.</p>
<p><b>Exceptions:</b> Giffen goods (strongly inferior staples), Veblen/prestige goods (diamonds, luxury watches), expectations of further price rise, necessities, ignorance (price taken as quality).</p>
<div class="box ex"><b>Everyday example</b><p>When onion prices jump from ₹30 to ₹80/kg, families buy less and use substitutes (movement along the curve). But if news says onions will hit ₹120 next week, people buy more today even at ₹80 (expectations exception).</p></div>

<h3>Determinants, movement vs shift</h3>
<p>Demand determinants: own price, income, tastes, prices of related goods (substitutes ↑ demand, complements ↓), population, expectations. A change in price = movement along the curve; any other factor = shift.</p>
<table><tr><th>Change</th><th>Name</th><th>Cause</th></tr>
<tr><td>Movement down / up the curve</td><td>Extension / contraction</td><td>Own price only (price-quantity relationship)</td></tr>
<tr><td>Shift right / left</td><td>Increase / decrease</td><td>Non-price factors (non-price quantity relationship)</td></tr>
</table>
<p>Demand <b>increases</b> with: higher income (normal goods), higher price of substitutes, greater taste. Demand <b>decreases</b> with: higher price of complements, more substitutes entering. If price of tea rises, demand for coffee (substitute) rises.</p>

<h3>Price elasticity of demand</h3>
<div class="formula">Ep = % change in quantity demanded ÷ % change in price<br>Point: Ep = (dQ/dP) × (P/Q) &nbsp;·&nbsp; Arc (midpoint): Ep = [ΔQ ÷ (Q1+Q2)/2] ÷ [ΔP ÷ (P1+P2)/2]</div>
<table><tr><th>Degree</th><th>Value</th><th>Curve</th></tr>
<tr><td>Perfectly elastic</td><td>∞</td><td>Horizontal</td></tr>
<tr><td>Relatively elastic</td><td>> 1</td><td>Flatter</td></tr>
<tr><td>Unitary elastic</td><td>= 1</td><td>Rectangular hyperbola</td></tr>
<tr><td>Relatively inelastic</td><td>< 1</td><td>Steeper</td></tr>
<tr><td>Perfectly inelastic</td><td>0</td><td>Vertical</td></tr>
</table>
<p><b>Total outlay (expenditure) method</b>, Marshall:</p>
<table><tr><th>Elasticity</th><th>Price rises → TR</th><th>Price falls → TR</th></tr>
<tr><td>e > 1</td><td>Falls</td><td>Rises</td></tr>
<tr><td>e = 1</td><td>No change</td><td>No change</td></tr>
<tr><td>e < 1</td><td>Rises</td><td>Falls</td></tr>
<tr><td>e = 0</td><td>Rises</td><td>Falls</td></tr>
</table>
<p><b>Shapes:</b> Straight-line demand: different at each point (∞ at the price axis, 1 at the midpoint, 0 at the quantity axis; geometrically e = lower segment ÷ upper segment). Rectangular hyperbola: unitary everywhere, because P × Q is constant, though its slope keeps changing (unequal slopes, equal elasticities).</p>
<p><b>Worked (point):</b> Q = 50 − 5P at P = 5 → Q = 25; e = 5 × 5/25 = 1 (midpoint of a linear curve).</p>
<p><b>Worked (arc):</b> P 10 → 8, Q 100 → 120. ΔQ/avg Q = 20/110 = 0.182; ΔP/avg P = 2/9 = 0.222; e = 0.818 (inelastic).</p>

<h3>Income and cross elasticity</h3>
<table><tr><th>Elasticity</th><th>Formula / note</th></tr>
<tr><td>Price (Ep)</td><td>%ΔQ/%ΔP. Straight-line demand: different at each point. Rectangular hyperbola: unitary everywhere.</td></tr>
<tr><td>Income (Ey)</td><td>%ΔQ/%ΔY. Negative for inferior goods.</td></tr>
<tr><td>Cross (Exy)</td><td>%ΔQx/%ΔPy. + substitutes, − complements, 0 independent goods.</td></tr>
<tr><td>Arc elasticity</td><td>Midpoint formula</td></tr>
</table>
<p><b>Income elasticity in increasing order:</b> inferior goods (< 0) → necessities (0 to 1) → normal goods (about 1) → services (> 1) → luxuries (highest). Zero income elasticity = "indifferent" goods (as per Dec 2014 key).</p>

<h3>AR, MR and elasticity</h3>
<div class="formula">MR = AR × (e − 1)/e = AR (1 − 1/e) &nbsp;·&nbsp; AR = MR × e/(e − 1) &nbsp;·&nbsp; e = AR/(AR − MR)</div>
<ul>
<li>P = ₹10, e = 2 → MR = 10 × (1 − 1/2) = ₹5 (Jun 2019).</li>
<li>MR = 5, e = 2 → AR = 5 × 2/1 = 10 (Dec 2025).</li>
<li>e = 1 → MR = 0 → total revenue is maximum. e < 1 → MR negative.</li>
</ul>
<p>Because MC is positive and the monopolist sets MR = MC, MR must be positive, so a monopolist always operates on the <b>elastic</b> part of demand.</p>

<h3>Numericals asked</h3>
<p>Numericals: Income ↑10%, petrol use ↑10% → Ey = 1 (Jun 2024: salary 20,000 → 22,000, petrol 150 → 165 litres; 10%/10% = 1). Price 100→60 (−40%), e = 1.5 → Q ↑60% → 30 → 48 (Jun 2025). Cross e = −0.8, Py ↑20% → Qx −16% (Jun 2025; negative so complements). D = 10000 − P, S = 1000 + 4P → 5P = 9000 → P* = 1800, Q = 8,200 (Dec 2025). P = 12 + 0.3Q and P = 40 − 0.4Q → 0.7Q = 28 → Q = 40, P = 24 (Jun 2015).</p>

<h3>Price effect signs</h3>
<table><tr><th>Good</th><th>Effect</th></tr>
<tr><td>Normal good</td><td>Price effect negative (price ↑, quantity ↓)</td></tr>
<tr><td>Giffen good</td><td>Price effect positive (positive price elasticity)</td></tr>
<tr><td>Inferior good</td><td>Income effect negative</td></tr>
<tr><td>Perfectly inelastic demand</td><td>Price effect zero</td></tr>
</table>
<p>Network effects: bandwagon (positive network externality: buy because others buy), snob (negative network externality: buy because few others have it), Veblen (conspicuous consumption: higher price, higher demand). Substitution effect = response to change in relative price.</p>

<div class="box trick"><b>Exam tricks</b><p>Elasticity ladder A, B, C, D, E: perfectly elastic → relatively elastic → unitary → relatively inelastic → perfectly inelastic. Cross elasticity sign: + substitutes (tea-coffee), − complements (car-petrol). For TR questions remember: inelastic → price and TR move together. Goods of high-income groups have low price elasticity.</p></div>
<div class="box trap"><b>Traps</b><p>"Straight-line demand has equal elasticity at all points" is false; "rectangular hyperbola has unequal elasticity" is false. "Quantity invariably moves inversely to price" is false (Giffen, Veblen). Increase in number of substitutes or price of complements does not increase demand. MR = AR × (e − 1)/e, not AR × e/(e − 1). Dec 2018 key matches income elasticity < 1 with superior goods and cross elasticity < 1 with competitive goods: go by elimination using the sure pairs (inferior = negative income elasticity, complements = negative cross).</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Determinants of demand (2025); causes of increase in demand (2023); income elasticity order (2023); elasticity degree order (2026 RE); perfectly elastic E = ∞ (2026); AR-MR-e formula and numericals (2019, 2025); petrol income elasticity (2024); cross elasticity −16% (2025); equilibrium price (2015, 2025); rectangular hyperbola (2014, 2015, 2019); TR-elasticity matching (2017, 2018); network effects (2023); price effect signs (2026); reasons for law of demand (2014, 2016, 2018).</p></div>
`);

DEEPEN('p2u3', 2, `
<h3>Why study utility?</h3>
<p>Utility is the want-satisfying power of a good. Consumer-behaviour theory explains <b>why the demand curve slopes down</b> and how a consumer with limited income chooses between goods. Two schools: cardinal (utility can be counted) and ordinal (utility can only be ranked).</p>

<div class="vs"><div><h4>Cardinal (Marshall)</h4><p class="small">Utility measurable in "utils"; assumes constant MU of money; law of diminishing MU; equi-marginal utility (MUx/Px = MUy/Py). Utility is additive and utilities of goods are independent.</p></div><div><h4>Ordinal (Hicks and Allen)</h4><p class="small">Only ranking matters; indifference curves; diminishing MRS; utility not additive; consistency and transitivity of choice.</p></div></div>

<h3>Cardinal approach</h3>
<p>Alfred Marshall, <b>Principles of Economics (1890)</b>, built on Gossen's laws. Assumptions: (1) consumer is rational and maximises total satisfaction, (2) utility is measurable in cardinal numbers (utils), (3) <b>marginal utility of money is constant</b>, (4) diminishing marginal utility (Gossen's first law), (5) utilities are independent and additive, (6) limited money income.</p>
<p><b>Utility schedule: eating rasgullas</b></p>
<table><tr><th>Unit</th><th>TU</th><th>MU</th><th>Phase</th></tr>
<tr><td>1</td><td>10</td><td>10</td><td>TU rising</td></tr>
<tr><td>2</td><td>18</td><td>8</td><td>MU falling</td></tr>
<tr><td>3</td><td>24</td><td>6</td><td>MU falling</td></tr>
<tr><td>4</td><td>28</td><td>4</td><td>MU falling</td></tr>
<tr><td>5</td><td>30</td><td>2</td><td>MU falling</td></tr>
<tr><td>6</td><td>30</td><td>0</td><td>Satiety: TU max, MU = 0</td></tr>
<tr><td>7</td><td>28</td><td>−2</td><td>Disutility</td></tr>
</table>
<div class="formula">TU = MU1 + MU2 + … + MUn &nbsp;·&nbsp; MU = TUn − TUn−1</div>
<p>At the point of satiety MU = 0; beyond it MU is negative. Exceptions to diminishing MU (so Gossen's first law is not "invariably" true): hobbies, collections (stamps, coins), money, addictive goods, music. But it is still an important determinant of demand.</p>
<p><b>Law of equi-marginal utility</b> (Gossen's second law, law of substitution): consumer is in equilibrium when <b>MUx/Px = MUy/Py = MU of money</b>. Equal MUs alone are enough only if prices are equal.</p>
<div class="box ex"><b>Worked example</b><p>Income ₹50; Px = ₹10, Py = ₹5. MUx of successive units: 50, 40, 30, 20 → MUx/Px: 5, 4, 3, 2. MUy: 30, 25, 20, 15, 10 → MUy/Py: 6, 5, 4, 3, 2. Buy the highest ratio each time until money is spent: equality at 3 with 3 units of X (₹30) and 4 units of Y (₹20) = ₹50. Equilibrium: 30/10 = 15/5 = 3.</p></div>
<p><b>Criticisms:</b> utility is not measurable; MU of money is not constant (this is the <b>least valid</b> assumption); utilities are interdependent; it cannot split the price effect into income and substitution effects, so it cannot explain the Giffen paradox.</p>

<h3>Ordinal approach: indifference curves</h3>
<p>J.R. Hicks and R.G.D. Allen (1934 article "A Reconsideration of the Theory of Value"); Hicks, <b>Value and Capital (1939)</b>. Tools first used by Edgeworth (1881) and Pareto. An indifference curve (IC) joins combinations of two goods giving the <b>same satisfaction</b>; a set of ICs is an indifference map.</p>
<p>Assumptions: rationality; utility is ordinal (ranked); diminishing MRS; consistency and transitivity (if A > B and B > C then A > C); more is preferred to less (non-satiety).</p>
<p><b>Indifference schedule: samosas (X) and jalebis (Y)</b></p>
<table><tr><th>Combination</th><th>X</th><th>Y</th><th>MRSxy = ΔY/ΔX</th></tr>
<tr><td>A</td><td>1</td><td>12</td><td>—</td></tr>
<tr><td>B</td><td>2</td><td>8</td><td>4</td></tr>
<tr><td>C</td><td>3</td><td>5</td><td>3</td></tr>
<tr><td>D</td><td>4</td><td>3</td><td>2</td></tr>
<tr><td>E</td><td>5</td><td>2</td><td>1</td></tr>
</table>
<div class="formula">MRSxy = ΔY/ΔX (units of Y given up for one more X) = MUx/MUy</div>
<p>MRS falls (4, 3, 2, 1) because as you have more samosas and fewer jalebis, each jalebi becomes dearer to you. This diminishing MRS is why the IC is <b>convex</b>.</p>

<h3>Properties of indifference curves (with reasons)</h3>
<table><tr><th>Property</th><th>Reason</th></tr>
<tr><td>Slope downward to the right</td><td>To get more X and stay equally satisfied, you must give up some Y</td></tr>
<tr><td>Convex to origin</td><td>Diminishing MRS (imperfect substitutes)</td></tr>
<tr><td>Higher IC = higher satisfaction</td><td>More of at least one good, non-satiety</td></tr>
<tr><td>Never intersect and are never tangent to each other</td><td>The common point would give two different satisfaction levels; violates transitivity</td></tr>
<tr><td>Need not be parallel</td><td>MRS can differ on different curves</td></tr>
</table>
<p>Perfect substitutes: straight-line IC; perfect complements: L-shaped IC. The degree of convexity shows <b>substitutability/complementarity</b> of the two goods.</p>

<h3>Budget line and consumer equilibrium</h3>
<p>Budget (price) line: all combinations a consumer can buy with income M: Px·X + Py·Y = M. Its slope = Px/Py, a <b>constant price ratio</b>. Example: M = ₹100, Px = ₹10, Py = ₹5 → intercepts X = 10, Y = 20; slope = 2.</p>
<div class="flow"><div>Indifference map</div><div>Budget line</div><div>Equal slopes<small>MRS = Px/Py</small></div><div>Point of tangency</div></div>
<p>Consumer equilibrium: indifference map + budget line → slope of IC = slope of budget line (MRS = Px/Py) → tangency point. Second condition: IC must be convex at that point. Sequence in the PYQ: b, a, d, c.</p>

<h3>Price effect = substitution effect + income effect</h3>
<p>Price effect = substitution effect + income effect (Hicks: compensate to keep the consumer on the same IC; Slutsky: compensate so he can buy the original bundle). In reality the substitution effect usually dominates (most goods are a small part of the budget).</p>
<table><tr><th>Good</th><th>Substitution effect</th><th>Income effect</th><th>Price effect</th></tr>
<tr><td>Normal</td><td>Negative (inverse)</td><td>Reinforces</td><td>Negative: law of demand holds</td></tr>
<tr><td>Inferior</td><td>Negative</td><td>Opposes, but weaker</td><td>Still negative</td></tr>
<tr><td>Giffen</td><td>Negative</td><td>Opposes and stronger</td><td>Positive: upward-sloping demand</td></tr>
</table>
<p>A Giffen good is a strongly inferior good on which the consumer spends a large part of income; all Giffen goods are inferior but not all inferior goods are Giffen. The ordinal approach is superior mainly because it <b>bifurcates the price effect</b> into income and substitution effects. Revealed preference: Samuelson (from observed choices, no IC needed).</p>

<div class="box trick"><b>Exam tricks</b><p>Cardinal = A (measurable), C (diminishing MU), E (constant MU of money). Transitivity and consistency → ordinal. Match: higher IC → higher satisfaction; convex IC → diminishing MRS; price line → constant price ratio; IC → same satisfaction on the curve. Satiety → MU = 0.</p></div>
<div class="box trap"><b>Traps</b><p>"Diminishing MU of money" is NOT a cardinal assumption (it is constant). "Constant MU from successive units" is NOT an assumption (it diminishes). ICs cannot be tangent either, not just non-intersecting. ICs are convex, not concave. "Magnitude of utility is important" is cardinal, not ordinal. Income effect larger than substitution effect = Giffen, not merely inferior.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>IC properties (2018, 2024, 2025); ordinal not valid statement (2025); cardinal assumptions (2017, 2018, 2019, 2026); MU of money least valid (2015); equilibrium MUx/Px = MUy/Py (2014); MRS = ΔY/ΔX (2015); equilibrium sequence (2019); substitution effect larger in reality (2023); Giffen definition (2019); ordinal superior due to bifurcation (2016); Gossen's first law A-R (2016); TU/MU formulas (2025); satiety MU zero (2014).</p></div>
`);

DEEPEN('p2u3', 3, `
<h3>Production function</h3>
<p>A production function is the technical relationship between inputs and output: <b>Q = f(a, b, c … n)</b> (or Q = f(L, K)). It tells the maximum output from given inputs with given technology. Inputs have three characteristics: <b>complementarity</b> (used together), <b>substitutability</b> (one can replace another to some extent) and <b>specificity</b> (some inputs are specialised). "Flexibility" and "product elasticity" are not among them.</p>
<div class="vs"><div><h4>Short run</h4><p class="small">At least one factor fixed (plant, land). Law of variable proportions / returns to a factor.</p></div><div><h4>Long run</h4><p class="small">All factors variable. Returns to scale.</p></div></div>

<h3>Law of variable proportions (short run)</h3>
<p>One factor varies. Stages: I increasing returns (until AP max), II diminishing returns (rational stage, until MP = 0), III negative returns. Assumes fixed technology, homogeneous units and given input prices; only one factor varies, others fixed.</p>
<div class="box ex"><b>Everyday example: farm in Punjab</b><p>A farmer has 1 acre (fixed). Adding a second and third labourer raises output sharply (better division of work). After a point, extra workers crowd the field: each adds less. Add too many and they trample the crop: output falls.</p></div>
<div class="formula">TP = total output &nbsp;·&nbsp; AP = TP ÷ units of variable factor &nbsp;·&nbsp; MP = TPn − TPn−1 (= ΔTP/ΔL)</div>
<table><tr><th>Labour (L)</th><th>TP</th><th>MP</th><th>AP</th></tr>
<tr><td>1</td><td>10</td><td>10</td><td>10</td></tr>
<tr><td>2</td><td>24</td><td>14</td><td>12</td></tr>
<tr><td>3</td><td>39</td><td>15 (max)</td><td>13</td></tr>
<tr><td>4</td><td>52</td><td>13</td><td>13 (max, AP = MP)</td></tr>
<tr><td>5</td><td>60</td><td>8</td><td>12</td></tr>
<tr><td>6</td><td>66</td><td>6</td><td>11</td></tr>
<tr><td>7</td><td>66 (max)</td><td>0</td><td>9.43</td></tr>
<tr><td>8</td><td>60</td><td>−6</td><td>7.5</td></tr>
</table>
<p><b>Reading the table:</b> Stage I up to L = 4 (AP rising to its max, where MP = AP). Stage II from L = 4 to L = 7 (AP and MP both falling, MP still positive): the <b>rational stage</b>. Stage III after L = 7 (MP negative, TP falls).</p>
<ul>
<li>MP maximum → TP rises at its fastest (point of inflexion).</li>
<li>MP = AP → AP maximum. When MP > AP, AP rises; when MP < AP, AP falls.</li>
<li><b>MP = 0 → TP maximum.</b> MP negative → TP falls.</li>
</ul>
<p>Causes: indivisibility of fixed factor, imperfect substitutability of factors, under-use then over-use of the fixed factor.</p>
<p><b>Worked numerical (Jan 2017):</b> Q = −L³ + 15L² + 10L. Q(5) = −125 + 375 + 50 = 300; Q(4) = −64 + 240 + 40 = 216. Discrete MP of 5th unit = 300 − 216 = 84 (not 85; the derivative −3L² + 30L + 10 gives 85, valid only for tiny changes). AP = 300/5 = 60. The AP function is Q/L = −L² + 15L + 10, which is <b>not</b> the MP (Nov 2017). A function with a −L³ term (e.g. Q = −L³ + 5L² + 10L) shows MP eventually falling: the law of diminishing returns.</p>

<h3>Returns to scale (long run)</h3>
<p>ALL factors change in the same proportion: increasing, constant or decreasing returns.</p>
<table><tr><th>Type</th><th>Output rises…</th><th>Cause</th></tr>
<tr><td>Increasing</td><td>More than proportionately</td><td>Specialisation, indivisibilities, internal economies</td></tr>
<tr><td>Constant</td><td>In the same proportion</td><td>Economies balance diseconomies</td></tr>
<tr><td>Decreasing</td><td>Less than proportionately</td><td>Managerial difficulty, coordination problems</td></tr>
</table>
<p><b>Worked (Jun 2026):</b> 1L + 1K = 200Q. 2L + 2K = 400 → constant; 2L + 2K = 300 → decreasing; 3L + 3K = 500 (< 600) → decreasing; <b>4L + 4K = 1000 (> 800) → increasing</b>.</p>

<h3>Cobb–Douglas and CES</h3>
<div class="formula">Cobb–Douglas: Q = A · L^α · K^β (α + β = 1 → constant returns)</div>
<p>Charles Cobb and Paul Douglas (1928). A = technology/efficiency; α and β = output elasticities of labour and capital. It is homogeneous of degree α + β: <b>> 1 increasing, = 1 constant, < 1 decreasing returns</b>. Constant returns means f(kK, kL) = kQ (linear homogeneous).</p>
<p>Worked: Q = 10 L^0.5 K^0.5, L = 4, K = 9 → Q = 10 × 2 × 3 = 60. Double both (L = 8, K = 18): Q = 10 × √144 = 120: output doubles (constant returns).</p>
<p>Jun 2015: Q = 10.2 K^0.19 L^0.88 → 1.07 (increasing); Q = 1.01 L^0.75 K^0.25 → 1 (constant); Q = 0.84 L^0.63 K^0.3 → 0.93 (decreasing). CES production function (Arrow et al., 1961: Arrow, Chenery, Minhas, Solow): constant elasticity of substitution.</p>

<h3>Isoquants and producer's equilibrium</h3>
<p>Isoquant: combinations of L and K giving equal output; slope = MRTS (diminishing).</p>
<div class="formula">MRTS(L for K) = −ΔK/ΔL = MPL/MPK &nbsp;·&nbsp; Isocost slope = w/r &nbsp;·&nbsp; Least cost: MPL/w = MPK/r</div>
<p>MRTS = capital the firm can give up for one more unit of labour while staying on the same isoquant. Isoquants are convex because MRTS diminishes. <b>Less convexity → greater substitutability</b> (straight line = perfect substitutes); strong convexity (L-shape) → complements. Producer's equilibrium: isoquant tangent to isocost; the ratio of marginal (revenue) productivities equals the price ratio of inputs.</p>
<p>Worked: MPL = 20, MPK = 40, w = ₹100, r = ₹200 → 20/100 = 40/200 = 0.2: least-cost combination. MRTS = 20/40 = 0.5 = w/r.</p>
<p><b>Innovations:</b> most are incremental, involve commercial use of ideas and carry high risk; strong domestic rivalry and geographic clusters stimulate them (Porter); they can be shown as an inward shift of isoquants.</p>

<div class="box trick"><b>Exam tricks</b><p>Match: Production function → Q = f(a, b … n); AP → TP/units of variable factor; MP → TPn − TPn−1; constant returns → K(K, L). "One factor varies" = variable proportions; "all factors in same proportion" = returns to scale. Cobb–Douglas is multiplicative: Q = A × L^α K^β. TP max ↔ MP = 0.</p></div>
<div class="box trap"><b>Traps</b><p>TP is max when MP is zero, not when AP or MP is max. Assumption of diminishing returns is "input prices given" and "technology given" (not "labour and capital both variable"). Jun 2019 key calls negative MP the essence of diminishing returns, though strictly diminishing returns means falling MP. For non-divisible labour use the discrete difference (84), not the derivative (85). MRTS is MPL/MPK (Jul 2018 key treats "equal to slope" as false because the slope is negative). Jun 2015 Cobb–Douglas key printed (3); work it out by adding exponents.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Cobb–Douglas form (2025); diminishing returns from cubic function (2025, 2017); returns to scale numerical (2026); returns to scale definition (2024); TP max at MP zero (2024); assumption of law (2024); MRTS definition (2023); isoquant convexity (2014); production function formulas match (2025); characteristics of inputs (2016, 2018); least-cost combination (2017); innovations (2023).</p></div>
`);

DEEPEN('p2u3', 4, `
<h3>Cost concepts in plain English</h3>
<p>Cost is what a firm sacrifices to produce. Accountants record money paid; economists also count what you gave up.</p>
<table><tr><th>Concept</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Explicit</td><td>Paid out in cash</td><td>Rent, wages, raw material</td></tr>
<tr><td>Implicit</td><td>Value of owner's own resources, not paid out</td><td>Owner's forgone salary, interest on own capital</td></tr>
<tr><td>Opportunity</td><td>Next-best alternative forgone</td><td>Using own shop instead of renting it out</td></tr>
<tr><td>Sunk</td><td>Already incurred, unrecoverable</td><td>Market survey already paid for</td></tr>
<tr><td>Incremental / marginal</td><td>Extra cost of a decision / one more unit</td><td>Cost of an extra shift</td></tr>
<tr><td>Fixed / variable</td><td>Does not / does change with output</td><td>Rent / raw material</td></tr>
</table>
<p>Opportunity, sunk, explicit, implicit: sunk costs are irrelevant to decisions.</p>
<div class="box ex"><b>Everyday example: tiffin service</b><p>Sunita runs a tiffin service from home. Kitchen equipment EMI (₹6,000 a month) is fixed; vegetables, gas and packing are variable. The ₹15,000 she could earn in a job is her implicit opportunity cost. The ₹3,000 already spent on pamphlets is sunk: it should not affect whether she continues.</p></div>

<h3>Short-run cost formulas</h3>
<div class="mini-grid"><div><b>TC = TFC + TVC</b>AC = AFC + AVC</div><div><b>MC</b>ΔTC/ΔQ (= ΔTVC/ΔQ)</div><div><b>AFC</b>TFC/Q: falls continuously, never U-shaped (rectangular hyperbola)</div><div><b>AVC, AC, MC</b>U-shaped (variable proportions)</div><div><b>LAC</b>Envelope curve; empirically L-shaped</div><div><b>Opportunity, sunk, explicit, implicit</b>Sunk costs are irrelevant to decisions</div></div>

<h3>Cost schedule with numbers (TFC = ₹60)</h3>
<table><tr><th>Q</th><th>TVC</th><th>TC</th><th>MC</th></tr>
<tr><td>0</td><td>0</td><td>60</td><td>—</td></tr>
<tr><td>1</td><td>40</td><td>100</td><td>40</td></tr>
<tr><td>2</td><td>70</td><td>130</td><td>30</td></tr>
<tr><td>3</td><td>90</td><td>150</td><td>20</td></tr>
<tr><td>4</td><td>120</td><td>180</td><td>30</td></tr>
<tr><td>5</td><td>170</td><td>230</td><td>50</td></tr>
<tr><td>6</td><td>240</td><td>300</td><td>70</td></tr>
</table>
<table><tr><th>Q</th><th>AFC</th><th>AVC</th><th>AC</th></tr>
<tr><td>1</td><td>60</td><td>40</td><td>100</td></tr>
<tr><td>2</td><td>30</td><td>35</td><td>65</td></tr>
<tr><td>3</td><td>20</td><td>30</td><td>50</td></tr>
<tr><td>4</td><td>15</td><td>30</td><td>45 (min)</td></tr>
<tr><td>5</td><td>12</td><td>34</td><td>46</td></tr>
<tr><td>6</td><td>10</td><td>40</td><td>50</td></tr>
</table>
<p><b>Reading it:</b> AFC keeps falling (60, 30, 20 … 10) because ₹60 is spread over more units. MC falls first (40 → 20) then rises: it starts rising at Q = 4 while AC is still falling. At Q = 4, MC (30) equals AVC (30), at the AVC minimum. Up to Q = 4, MC is below AC, so AC falls; at Q = 5, MC (50) is above AC (46), so AC rises. MC cuts AC around its minimum (45).</p>
<div class="svgwrap"><svg viewBox="0 0 460 260" width="460" role="img" aria-label="Short-run cost curves">
<line x1="40" y1="230" x2="440" y2="230" stroke="var(--muted)"/><line x1="40" y1="20" x2="40" y2="230" stroke="var(--muted)"/>
<path d="M60 60 Q160 210 250 150 T420 40" fill="none" stroke="#e8590c" stroke-width="3"/>
<path d="M60 90 Q200 200 400 90" fill="none" stroke="#1971c2" stroke-width="3"/>
<path d="M60 120 Q190 215 400 130" fill="none" stroke="#2b8a3e" stroke-width="3"/>
<path d="M60 60 Q120 190 420 215" fill="none" stroke="#868e96" stroke-width="2" stroke-dasharray="5 4"/>
<text x="415" y="38" font-size="13">MC</text><text x="402" y="86" font-size="13">AC</text><text x="402" y="128" font-size="13">AVC</text><text x="380" y="210" font-size="13">AFC</text>
<text x="230" y="250" font-size="12">Output →</text><text x="8" y="120" font-size="12" transform="rotate(-90 12 120)">Cost</text>
</svg></div>

<h3>AC–MC relationship (most asked)</h3>
<ul>
<li>When MC < AC, AC falls; when MC > AC, AC rises; <b>MC = AC at minimum AC</b> (MC cuts AC, and AVC, at their minimum points from below).</li>
<li>When AC is constant, MC = AC (not AC < MC).</li>
<li>When MC is falling, it falls faster than AC; MC starts rising while AC is still falling.</li>
<li>Both are U-shaped because of the law of variable proportions.</li>
<li>Logic: if your new test score is below your average, your average falls.</li>
</ul>
<p><b>Worked: optimum output (Jan 2017).</b> TC = 200 + 5Q + 2Q². AC = 200/Q + 5 + 2Q. Minimise: −200/Q² + 2 = 0 → Q² = 100 → <b>Q = 10</b>. Check: AC = 20 + 5 + 20 = 45; MC = 5 + 4Q = 45. AC = MC at the minimum.</p>

<h3>Capacity concepts</h3>
<table><tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Economic (optimum) capacity</td><td>Output where AC is minimum, i.e. AC = MC</td></tr>
<tr><td>Reserve capacity</td><td>A flat stretch of the SAC: AC and MC constant over a range of output</td></tr>
<tr><td>Excess capacity</td><td>Producing below economic capacity; unit cost falls as output expands. Loss-making firms have it</td></tr>
<tr><td>Technical capacity</td><td>Maximum physical output (not the same as economic capacity)</td></tr>
</table>
<p>Shut-down rule (short run): close if price is below AVC, i.e. TR does not cover TVC. Fixed costs are paid anyway, so the firm keeps running as long as it covers variable cost.</p>

<h3>Long-run costs</h3>
<p>The <b>LAC</b> is the envelope (planning) curve of all SAC curves (Jacob Viner, 1931). Traditional LAC is U-shaped because of <b>economies of scale</b> at small output and <b>diseconomies</b> at large output (not because of variable proportions). Managerial difficulty causes decreasing returns but explains only the rising part. Modern theory and empirical studies (e.g. J. Johnston) find the LAC <b>L-shaped</b>: costs fall and then stay nearly constant, because production and managerial costs behave differently. Minimum LAC can be found on a normal LAC, the planning curve and the envelope curve, but not on a linear production function's LAC (flat, no unique minimum).</p>
<table><tr><th>Type</th><th>Depends on</th><th>Examples</th></tr>
<tr><td>Internal economies</td><td>Size of the firm</td><td>Technical/production (new technology), managerial (specialised departments), marketing (bulk purchase), financial, risk-bearing, transport and storage (own tanker fleet)</td></tr>
<tr><td>External economies</td><td>Size of the industry</td><td>Training institutions, infrastructure, ancillary suppliers</td></tr>
<tr><td>Economies of scope</td><td>Producing related products together</td><td>Dairy making milk, curd and ghee with shared plant</td></tr>
</table>
<p>Economies of scale exist when long-run cost per unit falls as output rises; scale and scope are <b>not</b> the same.</p>

<div class="box trick"><b>Exam tricks</b><p>"Which cannot be U-shaped?" → AFC. Match: TU → sum of MUs; MU → TUn − TUn−1; AFC → TFC/Q; MC → ΔTC/ΔQ. Excess capacity → cost falls with output; reserve capacity → constant cost; new technology → internal; training institutes → external. Economic capacity = AC = MC.</p></div>
<div class="box trap"><b>Traps</b><p>MC cuts AC at its MINIMUM, never maximum. When AC is constant, MC = AC. Empirical LAC is L-shaped, not U. LAC's U-shape comes from economies/diseconomies of scale; SAC's from variable proportions. Jun 2019 key marked "close if revenue is less than variable cost" as incorrect, though the textbook rule is P < AVC; Jun 2019 A-R on U-shaped LAC: both true, R not the explanation. Bulk purchase was keyed as marketing economies.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>AFC not U-shaped (2024); AC-MC relations (2019, 2024, 2026 RE); empirical L-shaped LAC (2023); optimum output from TC function (2017); economic, reserve and excess capacity (2015, 2016, 2018); modern L-shaped LAC match (2014); internal vs external economies, scope (2015, 2017, 2018); economies of scale definition (2019); scale vs scope (2015); minimum LAC curves (2016); shut-down rule (2019); relevant costs (2023).</p></div>
`);

DEEPEN('p2u3', 5, `
<h3>Why market structure matters</h3>
<p>The price a firm can charge depends on how many rivals it has, how similar their products are, and how easy entry is. A vegetable vendor in a mandi cannot set price; Indian Railways on a route can.</p>
<p><b>Sellers in descending order:</b> perfect competition (very many) > monopolistic competition (many) > oligopoly (few) > duopoly (two) > monopoly (one).</p>
<table><tr><th>Structure</th><th>Sellers and product</th><th>Entry and demand curve</th><th>Long-run profit</th></tr>
<tr><td>Perfect</td><td>Very many; homogeneous</td><td>Free; horizontal (price taker)</td><td>Normal (P = min LAC)</td></tr>
<tr><td>Monopolistic</td><td>Many; differentiated, close substitutes</td><td>Free; downward, elastic</td><td>Normal (excess capacity)</td></tr>
<tr><td>Oligopoly</td><td>Few; homo/differentiated</td><td>Barriers; kinked (Sweezy)</td><td>Super-normal</td></tr>
<tr><td>Monopoly</td><td>One; no close substitute</td><td>Blocked; downward</td><td>Super-normal</td></tr>
</table>

<h3>Equilibrium rule for every firm</h3>
<p>Equilibrium in every structure: MR = MC (MC cutting MR from below).</p>
<div class="formula">First-order: MR = MC &nbsp;·&nbsp; Second-order: slope of MC > slope of MR (MC rising / cutting MR from below)</div>
<p>MR = MC alone could be a point of maximum loss; that is why the second condition is needed. Profit is maximum where MR = MC, not where the gap between MR and MC is largest.</p>

<h3>Perfect competition</h3>
<p>Many buyers and sellers, homogeneous product, free entry and exit, perfect knowledge, perfect factor mobility. The firm is a <b>price taker</b> because it is tiny relative to the market; price is set by industry demand and supply. AR = MR = P: a horizontal line.</p>
<ul>
<li><b>Short run:</b> P = MC on the rising part of MC. Super-normal profit if P > AC (then MC > AC at that output); normal profit if P = min AC; loss but continue if AVC ≤ P < AC; shut down if P < AVC.</li>
<li><b>Long run:</b> free entry/exit removes super-normal profit and losses: <b>AR = MR = LMC = min LAC</b>. Firms earn only normal profit, produce at the minimum of LAC, no excess capacity, no selling cost.</li>
<li><b>Industry long-run equilibrium:</b> industry demand = supply; every firm P = LMC; P = min LAC with zero economic profit; no tendency to enter or exit.</li>
</ul>
<p>Worked: market demand Qd = 100 − 2P, supply Qs = 20 + 2P → 80 = 4P → P = 20, Q = 60. Each firm takes ₹20 as given.</p>

<h3>Monopoly</h3>
<p>Single seller, no close substitute, entry blocked (patents, licences, huge capital, control of raw material). The monopolist faces the downward-sloping market demand curve: AR slopes down, MR lies below AR. It is a <b>price maker</b> but can fix <b>either price or quantity, not both</b>; demand decides the other. It always works on the elastic part of demand; it can produce where AC is rising; it may suffer losses in the short run (it does not always earn super-normal profit).</p>
<div class="box ex"><b>Worked example (Jan 2017)</b><p>P = 500 − 5Q, TC = 50 + 20Q + Q². TR = 500Q − 5Q² → MR = 500 − 10Q. MC = 20 + 2Q. MR = MC → 480 = 12Q → <b>Q = 40</b>. P = 500 − 200 = 300. TR = 12,000; TC = 50 + 800 + 1,600 = 2,450; profit = 9,550.</p></div>
<p><b>Social cost of monopoly:</b> lower output at a higher price and higher cost; production below economic capacity (deadweight loss). When a monopolist earns only normal profit, AR is tangent to AC on the <b>falling</b> part of AC, so MC is below AC and output is below optimum.</p>

<h3>Monopolistic competition</h3>
<p>Monopolistic competition (Chamberlin, <b>The Theory of Monopolistic Competition, 1933</b>; Joan Robinson's Economics of Imperfect Competition, also 1933): many sellers, differentiated products that are close substitutes, free entry, selling (advertising) costs. Examples: soaps, toothpaste, restaurants, salons; the key also put TV sets and refrigerators in India here. Equilibrium in price, product variation and selling costs. Short run: super-normal profit possible. Long run: AR tangent to LAC on its falling part → normal profit with <b>excess capacity</b>.</p>

<h3>Oligopoly</h3>
<p>Few sellers, many buyers, entry barriers, <b>interdependence</b>, price rigidity, heavy advertising, indeterminate demand curve. Most common market form in manufacturing (cars, cement, steel, telecom). Huge capital and specialised inputs are a source of both oligopoly and monopoly.</p>
<p><b>Types:</b> pure (homogeneous) vs differentiated; open vs closed; collusive vs competitive (non-collusive); partial vs full; also syndicated/organised. "Strategic oligopoly" is not a type.</p>
<table><tr><th>Model</th><th>Author, year</th><th>Idea</th></tr>
<tr><td>Duopoly, quantity</td><td>Cournot, 1838</td><td>Each firm chooses output assuming rival's output fixed</td></tr>
<tr><td>Duopoly, price</td><td>Bertrand, 1883</td><td>Firms compete on price</td></tr>
<tr><td>Price oscillation</td><td>Edgeworth, 1897</td><td>Capacity limits, unstable prices</td></tr>
<tr><td>Leader-follower</td><td>Stackelberg, 1934</td><td>Leader sets output first</td></tr>
<tr><td>Kinked demand</td><td>Sweezy, 1939 (Hall and Hitch, UK)</td><td>Price rigidity</td></tr>
<tr><td>Game theory</td><td>Neumann and Morgenstern, 1944</td><td>Strategic interdependence</td></tr>
</table>
<p><b>Kinked demand, step by step:</b> rivals follow a price cut (to protect sales) but not a price rise (to win customers). So demand above the current price is elastic and below it inelastic; the curve kinks at the current price. MR has a vertical gap at the kink, so MC can move up or down within the gap without changing price: prices stay rigid.</p>
<p><b>Price leadership:</b> dominant firm (sets profit-maximising price; small firms are price takers; dominant firm fills the rest as residual supplier), low-cost firm, barometric (any firm that reads the market well; announces well-publicised changes that rivals follow; not necessarily the largest). Dominant-firm sequence: the dominant firm sets the price → small firms sell all they want at that price → dominant firm fills the market → acts as residual supplier → small firms behave as price takers.</p>
<p><b>Contestable markets</b> (Baumol, Panzar and Willig, 1982): free entry + costless exit → competitive behaviour even with few firms ("hit-and-run" entry).</p>
<p><b>HHI</b> = sum of squared market shares (%), from about 0 to 10,000. Key (Jun 2023): about 0 = extremely competitive; 0 to 1,000 = monopolistic competition; 1,000 to 1,800 = oligopoly; 1,800 to 10,000 = oligopoly with high risk of cartels (above 1,800 highly concentrated); 10,000 = monopoly. Worked: shares 40, 30, 20, 10 → 1,600 + 900 + 400 + 100 = 3,000 (highly concentrated).</p>

<div class="box trick"><b>Exam tricks</b><p>Dumping → discriminating monopoly; kinked curve → oligopoly; horizontal revenue line → perfect competition; many sellers + differentiated → monopolistic competition. Chamberlin's three dimensions: price, product, advertising. Oligopoly assumptions: few sellers, entry restricted, interdependence. Monopoly true: price maker, price or quantity, can produce where AC rises.</p></div>
<div class="box trap"><b>Traps</b><p>Equilibrium condition is MR = MC in every market (not AR = MR, TR = MR, AC = MC). Monopolists do not always earn super-normal profit. Jun 2019 key says excess capacity is NOT seen in monopolistic competition, but theory says perfect competition has none; Jul 2018 key chose "MC = AR = MR when MC is lowest" while textbook is AR = MR = AC = MC; Dec 2014 key rejected "invariably normal profit" (superior factors earn rent). Barometric, not "biometric".</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Sellers order (2025); structure matching (2026); oligopoly definition, assumptions, types, prevalence (2023, 2024, 2025, 2026 RE); barometric and dominant-firm leadership (2023, 2025); contestable markets (2023); HHI (2023); Sweezy (2017, 2019); MR = MC and second-order condition (2014, 2024, 2026); perfect competition long run (2014, 2015, 2018, 2024); monopoly properties, numerical, social cost (2014, 2015, 2016, 2017, 2018, 2026); monopolistic competition and excess capacity (2017, 2019, 2024).</p></div>
`);

DEEPEN('p2u3', 6, `
<h3>Pricing in plain English</h3>
<p>Price is the only element of the marketing mix that brings in revenue. A firm sets price by looking at three things: <b>cost</b> (floor), <b>demand</b> and willingness to pay (ceiling), and <b>competition</b>. The right strategy depends on elasticity, product newness and market power.</p>

<h3>Pricing strategies</h3>
<table><tr><th>Strategy</th><th>When / meaning</th></tr>
<tr><td>Skimming (pioneer pricing, "skimming the cream")</td><td>High initial price; no close substitutes; inelastic demand; recover R&D fast</td></tr>
<tr><td>Penetration</td><td>Low initial price; substitutes available; elastic demand; main tool for entering mass markets</td></tr>
<tr><td>Peak-load pricing</td><td>Non-storable products (electricity, airlines); price varies with time of day or season</td></tr>
<tr><td>Dumping</td><td>Export price below domestic price (international price discrimination)</td></tr>
<tr><td>Cost-plus / target return</td><td>Cost + mark-up</td></tr>
<tr><td>Going-rate (par) pricing</td><td>Price at par with existing brands in a strongly competitive market</td></tr>
<tr><td>Prestige pricing</td><td>Above market price for status goods; high price signals quality</td></tr>
<tr><td>Target pricing / target costing</td><td>Fix market price first; price − target profit = allowable cost; design product to that cost</td></tr>
<tr><td>Price lining</td><td>Offer goods at a few set price points (₹499, ₹999, ₹1,499)</td></tr>
<tr><td>Product-line pricing</td><td>Price related products together: complementary goods, spare parts, load-factor pricing, loss leader</td></tr>
<tr><td>Value pricing</td><td>Price based on value to the customer</td></tr>
<tr><td>Two-part tariff</td><td>Lump-sum fee + per-unit charge (club membership + usage)</td></tr>
<tr><td>Ramsey pricing</td><td>Regulated utilities: maximise welfare subject to break-even; higher mark-up where demand is inelastic</td></tr>
</table>
<div class="box ex"><b>Everyday examples</b><p>A new iPhone launches at a high price (skimming); Jio entered with free data (penetration). Ola/Uber surge fares and Tatkal tickets are peak-load pricing. A supermarket sells sugar below cost to pull shoppers who then buy other items (loss leader). A printer is cheap but ink cartridges are costly (complementary product-line pricing).</p></div>

<h3>Skimming vs penetration</h3>
<div class="vs"><div><h4>Skimming</h4><p class="small">Inelastic demand, innovative product, patent protection, small segment willing to pay, high initial cost.</p></div><div><h4>Penetration</h4><p class="small">Highly elastic demand (e > 1 in short run), economies of large-scale production, high cross-elasticity (buyers switch from rivals), easy acceptance by consumers, threat of competition.</p></div></div>
<p>Low cross-elasticity is <b>not</b> desirable for penetration. Excess capacity in new plants is only part of the reason for low entry prices.</p>

<h3>Cost-plus (full-cost) pricing</h3>
<div class="formula">Price = AVC + AFC + mark-up % on full cost</div>
<p>Worked: AVC ₹60, AFC ₹20, mark-up 25% → full cost ₹80 → price = 80 × 1.25 = ₹100. Associated with Hall and Hitch (1939). Joel Dean: cost-plus suits product tailoring, public utility pricing (fair return) and refusal pricing (a floor below which orders are refused), not monopoly pricing. For highly substitute goods the Jul 2018 key chose full-cost pricing (textbooks also link such goods with going-rate pricing).</p>

<h3>Differential pricing and its forms</h3>
<p>Differential pricing charges different buyer groups different prices to suit their willingness to pay: trade channel discounts (wholesaler vs retailer), postage-stamp pricing (one delivered price everywhere), locational price differentials such as basing-point pricing. It aims to accommodate buyers and raise sales/revenue, not to drive competitors out (that is predatory pricing). Sticky prices that ignore changes in cost and demand are oligopoly pricing.</p>

<h3>Price discrimination</h3>
<p>Price discrimination (Pigou, <b>The Economics of Welfare, 1920</b>; Joan Robinson developed third-degree analysis): charging different prices for the same product, not justified by cost differences.</p>
<table><tr><th>Degree</th><th>How</th><th>Example</th></tr>
<tr><td>First (perfect)</td><td>Each buyer pays his maximum price; all consumer surplus taken</td><td>Doctor charging by patient's means, auctions</td></tr>
<tr><td>Second</td><td>By quantity blocks</td><td>Electricity slabs, bulk discounts</td></tr>
<tr><td>Third</td><td>Separate markets with different elasticities; common in services</td><td>Railway classes, cinema matinee, student discounts</td></tr>
</table>
<p>Conditions: monopoly power, separable markets (no resale), different elasticities. If the product has many close substitutes, discrimination fails.</p>
<div class="formula">Equilibrium: MR1 = MR2 = MC &nbsp;·&nbsp; P = MR/(1 − 1/e) → higher price where demand is less elastic</div>
<p>Worked: MC = MR = ₹20. Market A, e = 2 → P = 20/(1 − 0.5) = ₹40. Market B, e = 4 → P = 20/(1 − 0.25) = ₹26.67. The less elastic market pays more. A monopolist prefers markets with elastic demand (MR must be positive).</p>

<div class="box trick"><b>Exam tricks</b><p>Skimming ↔ inelastic; penetration ↔ highly elastic; differential ↔ segments with different elasticities. Postage stamp → differential; loss leader → product line; basing point → locational; trade channel discount → differential; price rigidity → oligopoly. Pricing above market → prestige goods. Par pricing → strongly competitive market.</p></div>
<div class="box trap"><b>Traps</b><p>Third-degree discrimination is common in services, not manufacturing. "Multiple close substitutes" is not a prerequisite. Public utility pricing is not part of product-line pricing (complementary, spare parts and load-factor are). Ramsey pricing does not aim at profit maximisation. Prestige goods are priced above, not below, market.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Target pricing (2026); third-degree discrimination (2023); prerequisites (2019); penetration conditions (2014, 2016, 2017); skimming/penetration/differential matching (2014); cost-plus uses (2014); product line pricing (2015, 2016); differential pricing A-R (2014); postage-stamp, loss leader (2016); Ramsey, peak-load, value, two-part tariff (2015); prestige pricing (2017); par pricing (2017); dumping as discriminating monopoly (2014); full cost for substitutes (2018).</p></div>
`);

DEEPEN('p2u3', 7, `
<h3>What is profit?</h3>
<p>Profit is the reward of the entrepreneur, the factor that organises land, labour and capital and bears risk. Unlike rent, wages or interest, profit is a <b>residual</b>: it can be negative. Accountants and economists measure it differently.</p>
<table><tr><th>Concept</th><th>Formula / meaning</th></tr>
<tr><td>Accounting profit</td><td>TR − explicit (paid-out) costs, including manufacturing and overhead expenses</td></tr>
<tr><td>Normal profit</td><td>TR just equals total economic cost; minimum return to keep the entrepreneur in business; part of cost</td></tr>
<tr><td>Economic (pure / super-normal) profit</td><td>TR − (explicit + implicit costs + normal return); return in excess of opportunity cost</td></tr>
</table>
<p>Economic or pure profit is the residual left after all contractual costs have been met, including the transfer costs of management, insurable risks, depreciation and payments to shareholders sufficient to maintain investment.</p>
<div class="box ex"><b>Worked example: Meena's boutique</b><p>Annual sales ₹20 lakh; rent, staff, cloth (explicit) ₹12 lakh. Meena gave up a job paying ₹5 lakh and could earn ₹2 lakh interest on her own capital (implicit). Accounting profit = 20 − 12 = ₹8 lakh. Economic profit = 20 − 12 − 5 − 2 = ₹1 lakh. If sales were ₹19 lakh, economic profit = 0: she earns just normal profit.</p></div>

<h3>Theories of profit (oldest to latest)</h3>
<table><tr><th>Theory</th><th>Author</th><th>Profit is reward for…</th></tr>
<tr><td>Rent of ability (1887)</td><td>F.A. Walker</td><td>Superior entrepreneurial ability</td></tr>
<tr><td>Dynamic theory (1900)</td><td>J.B. Clark</td><td>Changes in a dynamic economy</td></tr>
<tr><td>Risk theory (1907)</td><td>F.B. Hawley</td><td>Risk bearing</td></tr>
<tr><td>Innovation theory (1911)</td><td>J.A. Schumpeter</td><td>Innovations</td></tr>
<tr><td>Uncertainty-bearing (1921)</td><td>Frank Knight</td><td>Non-insurable uncertainty</td></tr>
</table>
<div class="flow"><div>Walker<small>1887</small></div><div>Clark<small>1900</small></div><div>Hawley<small>1907</small></div><div>Schumpeter<small>1911</small></div><div>Knight<small>1921</small></div></div>

<h3>Each theory explained</h3>
<p><b>1. Walker's rent theory of profit:</b> just as rent is a surplus from superior land over marginal (no-rent) land, profit is the surplus earned by a superior entrepreneur over the least efficient (no-profit) entrepreneur. Profit = rent of ability. Criticism: ignores risk; profit is not only due to ability.</p>
<p><b>2. Clark's dynamic theory:</b> in a static economy (no change) there is no profit; entrepreneurs only get wages of management. Profit arises from five dynamic changes: population, capital, techniques of production, forms of business organisation and consumer wants. Profit is temporary because competition wipes it out.</p>
<p><b>3. Hawley's risk theory</b> (Enterprise and the Productive Process, 1907): profit is the reward for bearing risk. The higher the risk, the higher the expected profit. Criticism: not all risks lead to profit; insurable risks are a cost.</p>
<p><b>4. Schumpeter's innovation theory</b> (The Theory of Economic Development, 1911; English 1934): profit is the reward for innovation. Five kinds: new product, new method of production, new market, new source of raw material, new organisation of industry. Profit disappears as imitators enter ("creative destruction"). Innovator ≠ inventor.</p>
<p><b>5. Knight's uncertainty theory</b> (Risk, Uncertainty and Profit, 1921): <b>risk</b> can be measured and insured (fire, theft): it is a cost. <b>Uncertainty</b> cannot be measured or insured (changes in demand, competition, policy): profit is the reward for bearing non-insurable uncertainty.</p>
<div class="box ex"><b>Everyday example</b><p>A Zomato-style startup launching 10-minute delivery (Schumpeter: innovation). A trader stocking umbrellas not knowing if the monsoon will be good (Knight: uncertainty). Insurance on the godown is a cost, not a source of profit (Knight: insurable risk).</p></div>

<h3>Classic books</h3>
<table><tr><th>Author</th><th>Book</th><th>Year</th></tr>
<tr><td>Adam Smith</td><td>The Wealth of Nations</td><td>1776</td></tr>
<tr><td>Alfred Marshall</td><td>Principles of Economics</td><td>1890</td></tr>
<tr><td>A.C. Pigou</td><td>The Economics of Welfare</td><td>1920</td></tr>
<tr><td>Frank Knight</td><td>Risk, Uncertainty and Profit</td><td>1921</td></tr>
<tr><td>E.H. Chamberlin</td><td>The Theory of Monopolistic Competition</td><td>1933</td></tr>
<tr><td>J.M. Keynes</td><td>The General Theory of Employment, Interest and Money</td><td>1936</td></tr>
<tr><td>J.R. Hicks</td><td>Value and Capital</td><td>1939</td></tr>
<tr><td>Joel Dean</td><td>Managerial Economics</td><td>1951</td></tr>
<tr><td>Wassily Leontief</td><td>Input–Output Economics</td><td>1966</td></tr>
</table>

<div class="box trick"><b>Exam tricks</b><p>Chronology mnemonic "<b>W</b>e <b>C</b>an <b>H</b>ave <b>S</b>weet <b>K</b>heer": Walker → Clark → Hawley → Schumpeter → Knight (B, C, A, D, E in the 2024 PYQ). Match: risk → Hawley; dynamic → Clark; innovation → Schumpeter; rent of ability → Walker; uncertainty → Knight. Smith → Wealth of Nations; Marshall → Principles; Hicks → Value and Capital; Leontief → Input-Output.</p></div>
<div class="box trap"><b>Traps</b><p>Hawley = risk, Knight = uncertainty: do not swap. Accounting profit deducts only explicit costs (not implicit). Pure profit is return in excess of opportunity cost. Normal profit is included in cost. Profit is maximised where MR = MC, not where the gap between MR and MC is largest. "Clerk's" in the question means J.B. Clark.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Theories matched to authors (2019 twice, 2025); chronological order of theories (2024); classic books match (2024); accounting vs economic profit statements (2018); normal, economic, accounting profit match (2014); pure profit and opportunity cost (2017).</p></div>
`);
