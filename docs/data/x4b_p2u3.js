if (!window.DEEPEN) window.DEEPEN = function (uid, i, html) { var u = (window.UNITS || []).find(function (x) { return x.id === uid; }); if (u && u.sections[i] && html) u.sections[i].html = html; };
/* x4b_p2u3: deepened notes for Business Economics sections 8–16 (replace section html in place) */

DEEPEN('p2u3', 8, `
<h3>What price elasticity really measures</h3>
<p>Price elasticity of demand (e) answers one question: <b>if the price changes by 1 percent, by what percent does the quantity bought change?</b> It is a ratio of two percentages, so it has no unit (not rupees, not kg). Alfred Marshall gave the concept its modern form in <b>Principles of Economics (1890)</b>. Because price and quantity move in opposite directions, the raw answer is negative; by convention we <b>read it as an absolute number</b> (ignore the minus sign).</p>
<p><b>Everyday example:</b> if your neighbourhood multiplex cuts the ticket price from ₹200 to ₹150, the hall suddenly fills up: demand is elastic. If the kirana shop raises salt from ₹30 to ₹36 per kg, your mother still buys the same packet: demand is inelastic. Elasticity is simply a number that tells you which of these two worlds you are in.</p>

<h3>The five degrees of price elasticity (highest to lowest)</h3>
<table><tr><th>Value of e</th><th>Name</th><th>Curve / example</th></tr>
<tr><td>e = ∞</td><td>Perfectly elastic</td><td>Horizontal line; firm in perfect competition (a tiny rise in price and sales fall to zero)</td></tr>
<tr><td>e &gt; 1</td><td>Relatively elastic</td><td>Flatter curve; movie tickets, restaurant meals</td></tr>
<tr><td>e = 1</td><td>Unitary</td><td>Rectangular hyperbola (P × Q constant)</td></tr>
<tr><td>0 &lt; e &lt; 1</td><td>Relatively inelastic</td><td>Steeper curve; salt, petrol (short run)</td></tr>
<tr><td>e = 0</td><td>Perfectly inelastic</td><td>Vertical line; life-saving drug</td></tr></table>
<p>Remember the order A-B-C-D-E: perfectly elastic → relatively elastic → unitary → relatively inelastic → perfectly inelastic (this exact ordering was asked in Sept 2026).</p>

<h3>Method 1: Total outlay (total expenditure) method — Marshall</h3>
<p>Look only at what happens to the buyer's total spending (= seller's total revenue, P × Q) when price changes. No formula is needed; you just compare two totals.</p>
<table><tr><th>When price falls, total spending…</th><th>Elasticity</th><th>Example</th></tr>
<tr><td>Rises</td><td>e &gt; 1</td><td>Ticket ₹200 → ₹150; sold 100 → 160; outlay ₹20,000 → ₹24,000</td></tr>
<tr><td>Stays the same</td><td>e = 1</td><td>₹50 → ₹40; qty 8 → 10; outlay ₹400 → ₹400</td></tr>
<tr><td>Falls</td><td>e &lt; 1</td><td>Salt ₹30 → ₹24/kg; 10 kg → 10.5 kg; outlay ₹300 → ₹252</td></tr></table>
<p><b>The rule in one line:</b> elastic demand → price and total revenue move in <b>opposite</b> directions; inelastic (and zero) elasticity → they move in the <b>same</b> direction; unitary → total revenue does not change.</p>
<table><tr><th>e</th><th>Price rises → TR</th><th>Price falls → TR</th></tr>
<tr><td>0</td><td>Increases (same Q, higher P)</td><td>Decreases</td></tr>
<tr><td>Less than 1</td><td>Increases</td><td>Decreases</td></tr>
<tr><td>Equal to 1</td><td>No change</td><td>No change</td></tr>
<tr><td>More than 1</td><td>Decreases</td><td>Increases</td></tr></table>
<p>Limitation: it tells only the <b>range</b> (more than, equal to, or less than 1), never the exact number such as 2.4.</p>

<h3>Method 2: Percentage (proportionate) method</h3>
<div class="formula">e = (% change in Q) ÷ (% change in P) = (ΔQ ÷ Q) ÷ (ΔP ÷ P) = (ΔQ ÷ ΔP) × (P ÷ Q)</div>
<p><b>Ticket example:</b> ΔQ/Q = 60/100 = 60%; ΔP/P = 50/200 = 25% → e = 60 ÷ 25 = <b>2.4</b> (elastic, as the outlay method already hinted).</p>
<div class="box ex"><b>Worked numerical (June 2025 PYQ)</b><p>Price falls from ₹100 to ₹60; e = 1.5; original quantity 30 units. New quantity?<br>% change in price = 40/100 = 40% fall.<br>% change in quantity = e × % change in price = 1.5 × 40% = 60% rise.<br>New quantity = 30 × 1.60 = <b>48 units</b>.</p></div>

<h3>Method 3: Point (geometric) method</h3>
<p>Used when the price change is very small, so we want elasticity <b>at one point</b> on the curve.</p>
<div class="formula">e = (dQ ÷ dP) × (P ÷ Q) &nbsp;·&nbsp; on a straight line: e = lower segment ÷ upper segment</div>
<p><b>Diagram in words:</b> draw a straight demand line cutting the price axis at A and the quantity axis at B. Pick any point R on it. The part of the line below R (R to B) is the <b>lower segment</b>; the part above R (R to A) is the <b>upper segment</b>. Elasticity at R = RB ÷ RA. At the exact midpoint the two segments are equal, so e = 1. Above the midpoint the lower segment is longer, so e &gt; 1; below the midpoint e &lt; 1. At A (price axis) the upper segment is zero, so e = ∞; at B (quantity axis) the lower segment is zero, so e = 0. For a curved demand curve, draw a tangent at the point and apply the same rule to the tangent.</p>
<p><b>Short-cut for a straight line P = a − bQ:</b> e = P ÷ (a − P), where a is the price intercept.</p>
<div class="box ex"><b>Worked numericals</b><p>(i) Q = 100 − 2P. At P = 20, Q = 60 → e = 2 × 20/60 = <b>0.67</b>. Check with the short-cut: price intercept = 50, so e = 20 ÷ (50 − 20) = 0.67 ✔. At P = 25 (midpoint), Q = 50 → e = 2 × 25/50 = <b>1</b>.<br>(ii) June 2015 PYQ: Q = 50 − 5P, at P = ₹5. Q = 50 − 25 = 25. e = 5 × 5/25 = <b>1 (unity)</b>, because ₹5 is the midpoint of a line whose price intercept is ₹10.<br>(iii) Same curve at P = 8: Q = 10, e = 5 × 8/10 = 4 (elastic). At P = 2: Q = 40, e = 5 × 2/40 = 0.25 (inelastic). One straight line, three different elasticities.</p></div>
<p>Statement accepted by UGC (Nov 2017): point elasticity is the product of the slope term of the demand function (dQ/dP) and the ratio P/Q.</p>

<h3>Method 4: Arc (midpoint) method</h3>
<p>Used when the change is large. It measures elasticity over a stretch (arc) of the curve, using the <b>average</b> of the old and new values as the base, so the answer is the same whichever way you move.</p>
<div class="formula">e = (ΔQ ÷ ΔP) × (P1 + P2) ÷ (Q1 + Q2)</div>
<div class="box ex"><b>Why arc is needed</b><p>Price 10 → 8, quantity 100 → 120.<br>Using the starting point (10, 100): (20/100) ÷ (2/10) = <b>1.00</b>.<br>Going back 8 → 10 from (8, 120): (20/120) ÷ (2/8) = <b>0.67</b>.<br>Arc: (20/2) × (18/220) = 10 × 0.0818 = <b>0.82</b>, one answer whichever way you move.<br>Another: price ₹5 → ₹6, quantity 100 → 80. Percentage method from the start: 20% ÷ 20% = 1. Arc: (20/1) × (11/180) = <b>1.22</b>.</p></div>

<h3>Method 5: Revenue method</h3>
<div class="formula">e = AR ÷ (AR − MR)</div>
<p>Example: AR (price) = ₹12, MR = ₹8 → e = 12 ÷ 4 = 3. Full treatment in the next section.</p>

<div class="mini-grid"><div><b>Straight line</b>Constant slope, elasticity different at every point</div><div><b>Rectangular hyperbola</b>Slope changes, elasticity = 1 everywhere (P × Q fixed)</div><div><b>Horizontal line</b>e = ∞ at every point</div><div><b>Vertical line</b>e = 0 at every point</div></div>

<div class="box trick"><b>Exam tricks</b><p>1. Slope is not elasticity. "Equal slopes" means a straight line, and a straight line has unequal elasticities. "Equal elasticities (= 1)" means a rectangular hyperbola, whose slopes are unequal.<br>2. For total outlay questions, just ask: do P and TR move together? Together = inelastic; opposite = elastic; TR unchanged = unitary.<br>3. Midpoint of any straight demand line → e = 1. Find the price intercept, halve it, and you have the unit-elastic price.<br>4. New-quantity numericals: % change in Q = e × % change in P, then apply it to the old quantity.</p></div>
<div class="box trap"><b>Traps</b><p>On a straight-line demand curve elasticity is different at every point (1 only at the midpoint); slope is constant but elasticity is not (Dec 2019: "point elasticities are all equal on a straight line" is false). A rectangular hyperbola has e = 1 everywhere (June 2014, June 2015). Total outlay method gives the type, not the exact value. For e &lt; 1, a price rise <b>raises</b> TR; the option saying "less than one: price increase → TR decrease" is the wrong match (Jan 2017, July 2018). Elasticity is read as an absolute number (minus sign ignored).</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Asked: order of the five degrees (Sept 2026); perfectly elastic = ∞ (June 2026); TR–price–elasticity matching sets (Jan 2017, July 2018); rectangular hyperbola = unit elasticity with unequal slopes (June 2014, June 2015, Dec 2019); point elasticity at the midpoint of Q = 50 − 5P (June 2015); new quantity after a 40% price cut with e = 1.5 (June 2025); e = AR/(AR − MR) and e = slope × P/Q both correct (Nov 2017).</p></div>
`);

DEEPEN('p2u3', 9, `
<h3>The idea from first principles</h3>
<p><b>Average revenue (AR)</b> = total revenue ÷ quantity = the price per unit. So the demand curve facing a firm is its AR curve. <b>Marginal revenue (MR)</b> = the extra total revenue from selling one more unit = TRn − TRn−1 (or dTR/dQ).</p>
<p><b>Everyday example:</b> a chai-wala sells 4 cups a minute at ₹6 (TR ₹24). To sell a 5th cup he must cut the price to ₹5 for <b>every</b> customer, not just the new one. TR becomes ₹25. The 5th cup brought in ₹5 but he lost ₹1 on each of the earlier 4 cups, so MR = 5 − 4 = ₹1 (more exactly, ₹25 − ₹24 = ₹1). That is why, whenever price has to fall to sell more, <b>MR is less than AR</b>.</p>

<h3>Deriving the formula (relation made popular by Joan Robinson, 1933)</h3>
<p>TR = P × Q. Increase Q a little: MR = P + Q × (dP/dQ). Factor out P: MR = P × [1 + (Q/P)(dP/dQ)]. The bracket term (Q/P)(dP/dQ) is −1/e. Hence:</p>
<div class="formula">MR = AR × (1 − 1/e) = AR × (e − 1) ÷ e &nbsp;&nbsp;·&nbsp;&nbsp; AR = MR × e ÷ (e − 1) &nbsp;&nbsp;·&nbsp;&nbsp; e = AR ÷ (AR − MR)</div>
<p>AR = TR ÷ Q = price. MR = change in TR from one more unit. For a downward-sloping demand curve MR &lt; AR; for a straight line, <b>MR falls twice as fast as AR</b> (same price intercept, half the quantity intercept). Geometrically, MR bisects any horizontal line drawn from the price axis to the AR curve.</p>

<h3>What the value of e does to MR and TR</h3>
<table><tr><th>e</th><th>MR</th><th>Total revenue</th></tr>
<tr><td>e &gt; 1</td><td>Positive</td><td>Rises as output rises (price cut raises TR)</td></tr>
<tr><td>e = 1</td><td>Zero</td><td>Maximum</td></tr>
<tr><td>e &lt; 1</td><td>Negative</td><td>Falls</td></tr>
<tr><td>e = ∞</td><td>MR = AR</td><td>Perfect competition (horizontal AR = MR)</td></tr></table>

<div class="box ex"><b>Worked table: demand P = 10 − Q</b>
<table><tr><th>Q · P (AR)</th><th>TR</th><th>MR (= 10 − 2Q)</th><th>e (= P ÷ Q)</th></tr>
<tr><td>1 · 9</td><td>9</td><td>8</td><td>9</td></tr>
<tr><td>2 · 8</td><td>16</td><td>6</td><td>4</td></tr>
<tr><td>3 · 7</td><td>21</td><td>4</td><td>2.33</td></tr>
<tr><td>4 · 6</td><td>24</td><td>2</td><td>1.5</td></tr>
<tr><td>5 · 5</td><td>25 (max)</td><td>0</td><td>1</td></tr>
<tr><td>6 · 4</td><td>24</td><td>−2</td><td>0.67</td></tr></table>
<p>Check with the formula at Q = 4: MR = 6 × (1 − 1/1.5) = 6 × 1/3 = 2 ✔. Notice the AR line hits the quantity axis at 10, the MR line at 5: MR falls twice as fast.</p></div>
<p><b>Diagram in words:</b> price on the vertical axis, quantity on the horizontal. AR is a straight line from 10 to 10. MR starts at the same point (10 on the price axis) but reaches zero at Q = 5. Directly above Q = 5 the AR curve is at its midpoint, where e = 1 and TR peaks. To the left of Q = 5 (upper half of AR) demand is elastic and MR positive; to the right (lower half) demand is inelastic and MR negative.</p>

<div class="box pyq"><b>PYQ drills (all verified)</b><p>Dec 2025: e = 2, MR = 5 → AR = 5 × 2 ÷ (2 − 1) = <b>10</b>.<br>June 2019: price ₹10, e = (−)2 → MR = 10 × (1 − 1/2) = <b>₹5</b>.<br>Dec 2015: e = 1 on the AR curve → MR = AR × 0 = <b>zero</b>.<br>June 2025: correct formula is MR = AR × (e − 1)/e.<br>Nov 2017: e = AR ÷ (AR − MR) is correct.<br>Practice: AR = ₹20, e = 4 → MR = 20 × 3/4 = ₹15. AR = ₹12, MR = ₹8 → e = 12 ÷ 4 = 3.</p></div>

<h3>Using it: monopoly profit maximisation (Jan 2017 PYQ)</h3>
<div class="box ex"><b>P = 500 − 5Q, TC = 50 + 20Q + Q²</b><p>TR = 500Q − 5Q² → MR = 500 − 10Q. MC = 20 + 2Q.<br>MR = MC: 500 − 10Q = 20 + 2Q → 12Q = 480 → <b>Q = 40</b>. Price P = 500 − 200 = ₹300.<br>Check through elasticity: price intercept 500, so e = 300 ÷ (500 − 300) = 1.5. MR = 300 × (1 − 1/1.5) = ₹100; MC = 20 + 80 = ₹100 ✔.<br>TR = 12,000; TC = 50 + 800 + 1,600 = 2,450; profit = ₹9,550.<br>Lerner index = (P − MC) ÷ P = 200 ÷ 300 = 0.67 = 1/e ✔.</p></div>

<div class="box tip"><b>Why a monopolist never produces where demand is inelastic</b><p>Profit needs MR = MC, and MC is positive. If e &lt; 1, MR is negative, so MR = MC is impossible there. A profit-maximising monopolist always operates on the elastic part of the demand curve (e &gt; 1). That is why "monopolists prefer to sell in markets with elastic demand" (Dec 2014).</p></div>

<h3>Application: price discrimination between two markets</h3>
<p>A discriminating monopolist sets MR equal in both markets (and equal to MC). Since MR = P(1 − 1/e), the market with the <b>lower</b> elasticity gets the <b>higher</b> price.</p>
<div class="box ex"><b>Numerical</b><p>MC = MR = ₹20. Market A: e = 2 → P = 20 ÷ (1 − 1/2) = ₹40. Market B: e = 5 → P = 20 ÷ (1 − 1/5) = ₹25. Check: 40 × 1/2 = 20 ✔; 25 × 4/5 = 20 ✔. Indian example: a railway or airline charging business travellers (inelastic) more than students (elastic).</p></div>

<h3>Revenue curves in each market form</h3>
<table><tr><th>Market</th><th>AR curve</th><th>MR curve</th></tr>
<tr><td>Perfect competition</td><td>Horizontal (e = ∞)</td><td>Same line: AR = MR = P</td></tr>
<tr><td>Monopoly</td><td>Downward, less elastic</td><td>Below AR, falls twice as fast (linear case)</td></tr>
<tr><td>Monopolistic competition</td><td>Downward, more elastic</td><td>Below AR</td></tr>
<tr><td>Oligopoly (Sweezy)</td><td>Kinked at ruling price</td><td>Broken: a vertical gap below the kink</td></tr></table>

<div class="box trick"><b>Exam tricks</b><p>1. Memory line: "MR is AR shrunk by (e − 1)/e". For AR, flip it: e/(e − 1).<br>2. If e = 2, MR is exactly half of AR; if e = 3, MR is two-thirds; if e = 4, three-quarters.<br>3. TR is maximum where MR = 0, i.e. at e = 1, the midpoint of a linear AR.<br>4. Profit maximum is MR = MC, not TR maximum; only if MC = 0 do the two coincide.</p></div>
<div class="box trap"><b>Traps</b><p>Don't flip the fraction: it is (e − 1)/e for MR, and e/(e − 1) for AR. When e = 1, MR = 0 and TR is maximum; it is NOT profit-maximum unless MC = 0. Under perfect competition AR = MR, so the formula gives MR = AR × (1 − 1/∞) = AR. Use the absolute value of e: e = −2 means put 2 in the formula.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Numericals on AR from MR and e (Dec 2025), MR from price and e (June 2019), MR at unit elasticity (Dec 2015), the correct formula form (June 2025), e = AR/(AR − MR) (Nov 2017), monopoly MR = MC output (Jan 2017), monopolists prefer elastic markets (Dec 2014), kinked revenue curve = oligopoly and horizontal revenue curve = perfectly competitive firm (June 2014).</p></div>
`);

DEEPEN('p2u3', 10, `
<h3>What a business cycle is</h3>
<p>A business (trade) cycle is the recurring rise and fall of aggregate economic activity (output, income, employment, prices, profits) around its long-run trend. Think of the Indian economy like a long road that slopes upward over decades (growth trend), but with humps and dips along the way. A cycle is one full hump-and-dip, measured from trough to trough or peak to peak.</p>
<p><b>Everyday example:</b> in a boom year your cousin gets two job offers, the real-estate broker in your town is busy, car showrooms have waiting periods and EMIs rise because the RBI is raising rates. In a slump the same broker has no clients, companies freeze hiring and shops announce "big discount" sales to clear stock.</p>

<h3>Features of business cycles</h3>
<ul><li><b>Recurrent but not periodic:</b> they repeat, but not at fixed intervals or with equal amplitude.</li>
<li><b>All-pervasive (synchronised):</b> output, employment, income, investment and prices move together across many industries.</li>
<li><b>Cumulative and self-reinforcing:</b> a fall in investment cuts incomes, which cuts consumption, which cuts investment again (multiplier–accelerator).</li>
<li><b>Asymmetric:</b> contractions are usually shorter and sharper than expansions.</li>
<li><b>International:</b> cycles spread across countries through trade and finance (1929, 2008).</li>
<li><b>Capital-goods and durables fluctuate more</b> than consumer non-durables.</li></ul>

<h3>The four phases</h3>
<div class="flow"><div>Expansion / recovery<small>output, jobs, credit rise</small></div><div>Peak / boom<small>full capacity, inflation</small></div><div>Contraction / recession<small>output falls</small></div><div>Trough / depression<small>lowest point, high unemployment</small></div></div>
<table><tr><th>Phase</th><th>What you observe</th><th>Typical policy response</th></tr>
<tr><td>Expansion</td><td>Rising demand, investment, employment, bank credit, share prices; idle capacity gets used</td><td>Neutral; watch inflation</td></tr>
<tr><td>Peak (boom)</td><td>Full employment, shortages of inputs, rising wages and costs, inflation, over-optimism</td><td>Raise interest rates, cut spending (cool down)</td></tr>
<tr><td>Contraction (recession)</td><td>Falling orders, layoffs, inventories pile up, profits drop, pessimism</td><td>Cut rates, raise government spending, cut taxes</td></tr>
<tr><td>Trough (depression)</td><td>Lowest output, mass unemployment, idle plants, very low prices</td><td>Strong fiscal stimulus; revival begins when worn-out capital must be replaced</td></tr></table>
<p>A common rule of thumb: <b>recession = two successive quarters of falling real GDP</b>. <b>Depression</b> = a deep and long recession. <b>Stagflation</b> = stagnation plus high inflation together (1970s oil shocks).</p>

<h3>Theories of the trade cycle</h3>
<table><tr><th>Theory</th><th>Author</th><th>Cause of the cycle</th></tr>
<tr><td>Sunspot theory</td><td>W.S. Jevons</td><td>Weather/sunspots affect harvests, and harvests drive trade</td></tr>
<tr><td>Purely monetary theory</td><td>R.G. Hawtrey</td><td>Expansion and contraction of bank credit: "the trade cycle is a purely monetary phenomenon"</td></tr>
<tr><td>Monetary over-investment</td><td>F.A. Hayek (Prices and Production, 1931)</td><td>Cheap credit (market rate below natural rate) causes over-investment in capital goods</td></tr>
<tr><td>Psychological theory</td><td>A.C. Pigou (Industrial Fluctuations, 1927)</td><td>Waves of optimism and pessimism among businessmen</td></tr>
<tr><td>Innovation theory</td><td>J.A. Schumpeter (Business Cycles, 1939)</td><td>Clusters of innovations by entrepreneurs; imitators follow, then the wave dies</td></tr>
<tr><td>Effective demand theory</td><td>J.M. Keynes (General Theory, 1936)</td><td>Fluctuations in aggregate demand, esp. the marginal efficiency of capital</td></tr>
<tr><td>Multiplier–accelerator interaction</td><td>P.A. Samuelson (1939)</td><td>Multiplier and accelerator feed each other</td></tr>
<tr><td>Trade cycle (ceiling and floor)</td><td>J.R. Hicks (1950)</td><td>Accelerator bounded by a full-employment ceiling and a floor</td></tr>
<tr><td>Real business cycle</td><td>Kydland and Prescott (1982)</td><td>Real shocks to technology/productivity</td></tr></table>

<div class="box ex"><b>Multiplier and accelerator with numbers</b><p><b>Multiplier (Keynes; employment multiplier R.F. Kahn, 1931):</b> k = 1 ÷ (1 − MPC). If MPC = 0.8, k = 1 ÷ 0.2 = 5. A new ₹100 crore highway project raises national income by ₹500 crore as contractors, workers and shopkeepers spend in turn.<br><b>Accelerator (J.M. Clark, 1917):</b> induced investment = capital–output ratio × change in output. If producing ₹1 of output needs ₹3 of capital and demand rises by ₹10 crore, firms must invest ₹30 crore. If demand merely stops growing, this investment drops to zero, which itself causes a downturn. Samuelson combined the two: the multiplier raises income, the accelerator turns rising income into investment, and so on, producing cycles.</p></div>

<h3>Types of cycles by length</h3>
<table><tr><th>Cycle</th><th>Length</th><th>Linked to</th></tr>
<tr><td>Kitchin</td><td>Short, about 3–4 years</td><td>Inventories</td></tr>
<tr><td>Juglar</td><td>Medium, about 7–11 years</td><td>Fixed investment</td></tr>
<tr><td>Kuznets</td><td>About 15–25 years</td><td>Building, infrastructure</td></tr>
<tr><td>Kondratieff</td><td>Long wave, about 45–60 years</td><td>Technology</td></tr></table>

<h3>Landmark episodes (chronological)</h3>
<table><tr><th>Year</th><th>Event</th></tr>
<tr><td>1929–1930s</td><td><b>Great Depression</b>: Wall Street crash, October 1929; gave birth to Keynesian macroeconomics</td></tr>
<tr><td>1973 and 1979</td><td>Oil-price shocks; stagflation</td></tr>
<tr><td>1991</td><td>India's BoP crisis → LPG reforms</td></tr>
<tr><td>1997–98</td><td>Asian financial crisis (began in Thailand, July 1997)</td></tr>
<tr><td>2000–2002</td><td><b>Dot-com bubble burst</b> (NASDAQ peaked March 2000)</td></tr>
<tr><td>2007–2009</td><td><b>Global Financial Crisis</b>: US sub-prime; Lehman Brothers collapsed 15 Sept 2008</td></tr>
<tr><td>2010–2012</td><td>Eurozone sovereign debt crisis (Greece)</td></tr>
<tr><td>2020</td><td><b>Covid-19</b> pandemic recession; India's national lockdown from 25 March 2020</td></tr></table>
<div class="box pyq"><b>PYQ June 2025</b><p>Old to new: Great Depression → Dot-com burst → Global Financial Crisis → Covid pandemic (B, A, D, C).</p></div>

<h3>Indicators and counter-cyclical policy</h3>
<p><b>Leading</b> indicators move before the cycle (stock prices, new orders, PMI, building permits); <b>coincident</b> move with it (GDP, industrial output, retail sales); <b>lagging</b> move after it (unemployment rate, interest rates on loans). <b>Counter-cyclical (Keynesian stabilisation) policy:</b> in recession cut rates, raise spending, cut taxes; in boom raise rates, cut spending. Automatic stabilisers such as progressive income tax and unemployment benefits work without any new decision.</p>

<h3>Macro basics that UGC links with this topic</h3>
<div class="vs"><div><h4>Microeconomics</h4><p class="small">Product pricing, consumer behaviour, factor pricing (rent, wages), behaviour of firms, location of industry.</p></div><div><h4>Macroeconomics</h4><p class="small">National income, balance of payments, aggregate savings and investment, inflation, employment, business cycles.</p></div></div>
<ul><li><b>GDP by expenditure method</b> = C + I + G + (X − M): consumption, gross private domestic investment, government purchases, net exports. Personal income is not a component (July 2016).</li>
<li><b>GNP at factor cost</b> = GNP at market prices − indirect taxes + subsidies (June 2015). Deduct depreciation as well and you get NNP at factor cost (national income).</li>
<li>The Great Depression taught economists to understand <b>aggregate</b> variables (GDP, employment, inflation) better (Dec 2023 passage). Macro models can only be back-tested on data and cannot be tested by repeated experiments; aggregating billions of micro truths into one macro truth is a source of modelling crises.</li></ul>

<div class="box trick"><b>Exam tricks</b><p>1. Order of crises: think "29 – 2000 – 2008 – 2020" (Depression, dot-com, GFC, Covid).<br>2. Theory–author pairs by keyword: credit = Hawtrey; over-investment = Hayek; mood = Pigou; innovation = Schumpeter; demand = Keynes; interaction = Samuelson; ceiling-floor = Hicks; sunspots = Jevons.<br>3. Cycle lengths rise alphabetically-ish: Kitchin (short) → Juglar → Kuznets → Kondratieff (long).</p></div>
<div class="box trap"><b>Traps</b><p>Samuelson = multiplier–accelerator interaction; Hicks = ceiling and floor; Hawtrey = purely monetary; Schumpeter appears in BOTH profit theory (innovation) and cycle theory (innovation clusters). Cycles are recurrent but <b>not</b> periodic. Interest rate is treated as macro in the June 2025 key (micro list = product pricing, consumer behaviour, factor pricing); location of industry and behaviour of firms are micro.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Chronological order of crises (June 2025); micro vs macro areas (June 2025, two questions); passage on the Great Depression and macro modelling (Dec 2023); GDP components (July 2016); GNP at factor cost (June 2015).</p></div>
`);

DEEPEN('p2u3', 11, `
<h3>Demand function: everything that decides demand</h3>
<p>Demand is not just "wanting" something; it is desire backed by ability and willingness to pay, at a given price and time. The <b>demand function</b> lists every factor that decides how much is bought.</p>
<div class="formula">Qx = f (Px, Py, Y, T, A, E, N) &nbsp;&nbsp;·&nbsp;&nbsp; simplest linear form: Q = a − bP</div>
<p>Px own price · Py prices of related goods · Y income · T tastes · A advertising · E expectations · N population/number of buyers. Individual demand function = one buyer; market demand function = horizontal sum of all buyers.</p>
<p><b>Everyday example:</b> how many litres of milk your household buys depends on the milk price (Px), the price of curd and paneer (Py), your family income (Y), whether someone has started a protein diet (T), the Amul ad on TV (A), news that milk prices will rise next month (E) and whether guests have come to stay (N).</p>

<h3>Movement along vs shift of the curve</h3>
<div class="vs"><div><h4>Extension / contraction</h4><p class="small">Only own price changes. You move along the same curve. Price falls → extension; price rises → contraction.</p></div><div><h4>Increase / decrease</h4><p class="small">A non-price factor changes. The whole curve shifts: right = increase, left = decrease.</p></div></div>
<p>Demand <b>increases</b> (shifts right) when income rises (normal good), the price of a substitute rises, or taste for the good increases. It decreases when the price of a complement rises or more substitutes appear (June 2023).</p>

<h3>Why the demand curve slopes down, and exceptions</h3>
<p>Reasons: diminishing marginal utility (Gossen's first law), the income effect, the substitution effect (together = price effect) and entry of new buyers at lower prices (a true but partial reason, July 2016). Exceptions: <b>Giffen goods</b> (strong negative income effect outweighs substitution effect), <b>Veblen/prestige goods</b>, expectations of future price rises, fear of shortage, and ignorance (price taken as a sign of quality). Future expectations are an exception, not a cause, of the law (Dec 2014).</p>
<table><tr><th>Good</th><th>Price effect</th><th>Income effect</th></tr>
<tr><td>Normal</td><td>Negative (P up, Q down)</td><td>Positive</td></tr>
<tr><td>Inferior (not Giffen)</td><td>Negative</td><td>Negative, but weaker than substitution effect</td></tr>
<tr><td>Giffen</td><td>Positive (P up, Q up)</td><td>Negative and stronger than substitution effect</td></tr>
<tr><td>Perfectly inelastic demand</td><td>Zero</td><td>–</td></tr></table>
<div class="mini-grid"><div><b>Veblen effect</b>Conspicuous consumption: a costlier Rolex is wanted more</div><div><b>Snob effect</b>Negative network externality: demand falls as more people own it</div><div><b>Bandwagon effect</b>Positive network externality: buy because everyone has it (WhatsApp)</div><div><b>Substitution effect</b>Response to a change in relative price</div></div>

<h3>Kinds of demand</h3>
<table><tr><th>Kind of demand</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Individual vs market</td><td>One buyer vs all buyers added up</td><td>Your milk vs the whole colony's</td></tr>
<tr><td>Firm vs industry</td><td>One firm's product vs the whole industry</td><td>Tata Steel vs all steel</td></tr>
<tr><td>Derived vs autonomous</td><td>Wanted because another good is wanted vs wanted for itself</td><td>Cement (for houses) vs food</td></tr>
<tr><td>Joint (complementary)</td><td>Used together</td><td>Car and petrol</td></tr>
<tr><td>Composite</td><td>One good, many uses</td><td>Electricity, steel</td></tr>
<tr><td>Competitive</td><td>Substitutes compete for the same want</td><td>Tea vs coffee</td></tr>
<tr><td>Durable vs perishable</td><td>Gives service over years vs used up at once</td><td>Fridge vs bread</td></tr>
<tr><td>Short-run vs long-run</td><td>Immediate reaction vs after full adjustment</td><td>Petrol use after a price hike: little change now, more EV buying later</td></tr></table>

<h3>What makes demand more elastic?</h3>
<p>Many close substitutes · luxury rather than necessity · large share of the budget · many uses · purchase can be postponed · longer time period. Habits, very low price and joint use make demand less elastic. Goods bought by high-income groups have low price elasticity (Dec 2015).</p>

<h3>Income elasticity</h3>
<div class="formula">Ey = % change in quantity demanded ÷ % change in income</div>
<div class="box ex"><b>June 2024 PYQ</b><p>A 10% DA raises salary from ₹20,000 to ₹22,000; petrol use rises from 150 to 165 litres. % change in income = 2,000/20,000 = 10%. % change in petrol = 15/150 = 10%. Ey = 10 ÷ 10 = <b>1</b> (unitary).</p></div>
<p><b>Income elasticity ranking (lowest to highest, June 2023):</b> inferior goods (negative) → necessities (0 to 1) → normal goods (about 1) → services → luxuries (greater than 1). The curve showing income vs quantity is the <b>Engel curve</b> (Ernst Engel's law: as income rises, the share spent on food falls).</p>

<h3>Cross elasticity</h3>
<div class="formula">Exy = % change in quantity of X ÷ % change in price of Y</div>
<table><tr><th>Sign</th><th>Relation</th><th>Example</th></tr>
<tr><td>Positive</td><td>Substitutes (competitive goods)</td><td>Tea price up → coffee demand up</td></tr>
<tr><td>Negative</td><td>Complements (joint demand)</td><td>Petrol price up → car demand down</td></tr>
<tr><td>Zero</td><td>Independent goods</td><td>Salt and mobile phones</td></tr></table>
<div class="box ex"><b>June 2025 PYQ</b><p>Cross elasticity between A and B = −0.8; price of B rises 20%. % change in demand for A = −0.8 × 20% = <b>−16%</b> (negative, so they are complements). Practice: tea price up 10%, coffee demand up 5% → Exy = +0.5 → substitutes.</p></div>

<h3>Other elasticities</h3>
<table><tr><th>Other elasticity</th><th>Formula (in words)</th><th>Note</th></tr>
<tr><td>Advertising (promotional)</td><td>% change in sales ÷ % change in advertising spend</td><td>Arc form uses averages, like price arc</td></tr>
<tr><td>Elasticity of substitution</td><td>% change in quantity ratio (Qx/Qy) ÷ % change in price ratio (Px/Py)</td><td>∞ = perfect substitutes; 0 = perfect complements</td></tr>
<tr><td>Expectation elasticity (Hicks)</td><td>% change in expected future price ÷ % change in current price</td><td>= 1: future price expected to move in the same proportion</td></tr>
<tr><td>Price elasticity of supply</td><td>% change in quantity supplied ÷ % change in price</td><td>Straight supply line through origin: e = 1</td></tr></table>
<p>Example of advertising elasticity: a coaching institute raises its ad budget 20% and enrolments rise 5%; advertising elasticity = 5 ÷ 20 = 0.25.</p>

<h3>Market equilibrium from demand and supply functions</h3>
<div class="box ex"><b>Two PYQ numericals</b><p>Dec 2025: D = 10,000 − P, S = 1,000 + 4P. Set D = S: 10,000 − P = 1,000 + 4P → 5P = 9,000 → <b>P = 1,800</b> (quantity 8,200).<br>June 2015: P = 12 + 0.3Qs and P = 40 − 0.4Qd. Set equal: 12 + 0.3Q = 40 − 0.4Q → 0.7Q = 28 → Q = 40 → <b>P = 12 + 12 = 24</b>.</p></div>

<div class="box trick"><b>Exam tricks</b><p>1. Sign tells relation: cross elasticity + = substitutes, − = complements, 0 = independent. Income elasticity − = inferior.<br>2. "Giffen = price effect positive; inferior = income effect negative" (June 2026 match).<br>3. Non-price factor → increase/decrease (shift); own price → extension/contraction (movement) (Jan 2017).<br>4. Veblen = show-off; snob = "not if everyone has it"; bandwagon = "because everyone has it".</p></div>
<div class="box trap"><b>Traps</b><p>Cement, labour and raw materials have <b>derived</b> demand (Marshall). Electricity is the stock example of <b>composite</b> demand. Expectation elasticity was introduced by J.R. Hicks in <b>Value and Capital (1939)</b>. If income elasticity is between 0 and 1 the good is a necessity, not an inferior good. Quantity demanded does not "invariably" move inversely with price (Giffen, Veblen exceptions; Dec 2015). Older keys: zero income elasticity matched with "indifferent goods" and negative cross elasticity with complementary goods (Dec 2014); income elasticity less than zero = inferior, cross elasticity less than zero = complementary (Dec 2018). All Giffen goods are inferior, but not all inferior goods are Giffen.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Determinants of demand (June 2025: price, income, tastes, population all count); causes of an increase in demand (June 2023); income-elasticity ordering (June 2023); petrol income-elasticity numerical (June 2024); cross-elasticity numerical (June 2025); substitute's demand rises when X's price rises (Dec 2024); elasticity-sign matches (Dec 2014, Dec 2015, Dec 2018); Veblen/snob/bandwagon (Dec 2023); normal/Giffen/inferior price and income effects (June 2026); equilibrium-price numericals (Dec 2025, June 2015).</p></div>
`);

DEEPEN('p2u3', 12, `
<h3>What demand forecasting is and why firms need it</h3>
<p><b>Demand forecasting</b> = estimating future sales (in units or rupees) for a given period, under an assumed marketing plan and an assumed business environment. It guides production, inventory, hiring, pricing and capital budgeting. A forecast is a reasoned estimate, not a guess and not a guarantee.</p>
<p><b>Everyday example:</b> before Diwali a mithai shop owner looks at last year's sales, asks regular customers about their orders, notes that bonuses are higher this year, and decides to make 20% more kaju katli. Too little means lost sales; too much means stale sweets. Big firms like Maruti or HUL do the same thing with statistics.</p>
<div class="vs"><div><h4>Short-term forecast (up to 1 year)</h4><p class="small">Production scheduling, inventory, short-term finance, sales targets, price policy. Survey methods work well.</p></div><div><h4>Long-term forecast (several years)</h4><p class="small">Plant expansion, new capacity, long-term finance, manpower planning. Statistical and econometric methods are preferred.</p></div></div>
<p>Levels: macro (national economy), industry, and firm. Forecasting may be active (assumes the firm changes its policies) or passive (assumes no change in policies).</p>

<h3>Steps in demand forecasting</h3>
<div class="flow"><div>Set the objective<small>short or long run, product or industry</small></div><div>Know the good<small>capital, durable, non-durable, new</small></div><div>Identify determinants<small>price, income, population…</small></div><div>Choose the method<small>data, time, cost</small></div><div>Collect and analyse data<small>past sales, surveys</small></div><div>Interpret and revise<small>policy, economy, competitors</small></div></div>

<h3>A. Survey (opinion) methods — ask people</h3>
<p>Best for short run and for new products where no past data exist.</p>
<ul><li><b>Consumer survey:</b> complete enumeration (census of all buyers), sample survey, end-use method (for intermediate goods, survey the industries that use them, e.g. forecasting steel demand from car, construction and railway plans).</li>
<li><b>Collective opinion / sales-force composite:</b> salesmen estimate demand in their territory; the sales manager adds and adjusts them. Cheap, but salesmen may under-estimate to get easy targets.</li>
<li><b>Expert opinion and Delphi:</b> anonymous experts answer a questionnaire; a coordinator circulates the summary; experts revise; several rounds continue until views converge. Developed at the <b>RAND Corporation</b> (Olaf Helmer and Norman Dalkey, 1950s). Anonymity removes the "follow the senior" bias of committee meetings.</li>
<li><b>Market experiments:</b> test marketing in a few cities (e.g. a new noodle flavour launched only in Pune and Indore first), or controlled laboratory tests where consumers get money to spend on varying prices.</li></ul>

<h3>B. Statistical methods — use past data</h3>
<p>Best for established products and the long run.</p>
<ul><li><b>Trend projection:</b> graphical (free-hand), semi-averages, moving averages, least squares (Y = a + bX).</li>
<li><b>Regression / econometric:</b> demand linked to income, price, population (e.g. two-wheeler sales = f(rural income, petrol price, EMI rates)).</li>
<li><b>Barometric (economic indicators):</b> leading, coincident and lagging indicators.</li>
<li><b>Simultaneous-equation models:</b> a system of equations solved together, used for the whole economy or an industry.</li></ul>

<div class="box ex"><b>Worked numerical: least squares trend</b>
<table><tr><th>Year</th><th>Sales Y (₹ lakh)</th><th>X (coded)</th><th>XY</th></tr>
<tr><td>2020</td><td>10</td><td>−2</td><td>−20</td></tr>
<tr><td>2021</td><td>12</td><td>−1</td><td>−12</td></tr>
<tr><td>2022</td><td>15</td><td>0</td><td>0</td></tr>
<tr><td>2023</td><td>16</td><td>1</td><td>16</td></tr>
<tr><td>2024</td><td>17</td><td>2</td><td>34</td></tr></table>
<p>ΣY = 70, ΣX = 0, ΣXY = 18, ΣX² = 4 + 1 + 0 + 1 + 4 = 10.<br>a = ΣY ÷ n = 70 ÷ 5 = 14; b = ΣXY ÷ ΣX² = 18 ÷ 10 = 1.8. Trend: <b>Y = 14 + 1.8X</b> (origin 2022, X in years).<br>Forecast 2025 (X = 3): 14 + 5.4 = <b>₹19.4 lakh</b>; 2026 (X = 4): ₹21.2 lakh.</p></div>
<div class="box ex"><b>Moving averages and semi-averages on the same data</b><p>3-year moving averages: (10 + 12 + 15) ÷ 3 = 12.33 (for 2021); (12 + 15 + 16) ÷ 3 = 14.33 (2022); (15 + 16 + 17) ÷ 3 = 16 (2023). No value for 2020 and 2024: data are lost at both ends.<br>Semi-averages (odd number of years, so drop the middle year): first half 2020–21 average = 11; second half 2023–24 average = 16.5. Rise of 5.5 over 3 years ≈ 1.83 per year.</p></div>

<h3>C. Forecasting demand for a new product — Joel Dean's approaches</h3>
<p>Joel Dean (Managerial Economics, 1951) listed six approaches:</p>
<ol><li><b>Evolutionary approach:</b> treat it as an outgrowth of an existing product (colour TV from black-and-white TV).</li>
<li><b>Substitute approach:</b> treat it as a replacement for an old product (LED bulbs for CFLs).</li>
<li><b>Growth-curve approach:</b> copy the growth rate of a similar established product.</li>
<li><b>Opinion-polling approach:</b> ask potential buyers directly.</li>
<li><b>Sales-experience approach:</b> offer it in a sample market and project.</li>
<li><b>Vicarious approach:</b> survey consumer reactions indirectly through dealers.</li></ol>

<h3>Barometric indicators</h3>
<table><tr><th>Indicator</th><th>Moves…</th><th>Example</th></tr>
<tr><td>Leading</td><td>Before the economy</td><td>New orders, building permits, share prices, PMI</td></tr>
<tr><td>Coincident</td><td>With the economy</td><td>Industrial output, retail sales, GDP</td></tr>
<tr><td>Lagging</td><td>After the economy</td><td>Unemployment rate, loan interest rates</td></tr></table>
<p>Example: a cement company watches housing loan sanctions and building permits (leading) to forecast its sales six months later.</p>

<h3>Criteria of a good forecast</h3>
<div class="mini-grid"><div><b>Accuracy</b>Close to actual sales</div><div><b>Plausibility</b>Management can understand and believe it</div><div><b>Simplicity</b>Easy to apply</div><div><b>Economy</b>Cost justified by benefit</div><div><b>Timeliness</b>Available when decisions are made</div><div><b>Durability</b>Relationships stay valid for a while</div><div><b>Flexibility</b>Can be revised as conditions change</div><div><b>Availability</b>Uses data that can be obtained</div></div>

<div class="box trick"><b>Exam tricks</b><p>1. "Ask people" = survey family (consumer survey, sales-force, Delphi, experts, market experiment). "Use numbers from the past" = statistical family (trend, regression, barometric, simultaneous equations).<br>2. Delphi keywords: anonymous, rounds, feedback, coordinator, convergence, RAND.<br>3. End-use method is for intermediate goods (steel, cement, power).<br>4. Least squares with coded X: a = mean of Y, b = ΣXY ÷ ΣX².</p></div>
<div class="box trap"><b>Traps</b><p>Delphi keeps experts <b>anonymous</b> and uses <b>feedback rounds</b>; a panel meeting face to face is not Delphi. Least squares is a statistical (trend) method, not a survey method. Barometric forecasting uses leading indicators to predict <b>turning points</b>, not exact quantities. Moving averages smooth out seasonal and random swings but lose data at both ends. Joel Dean's list is for <b>new products</b>, not for established ones.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Forecasting methods have not been asked directly in recent UGC papers in this unit, so expect conceptual one-liners: Delphi features, survey vs statistical methods, leading indicators, Joel Dean's new-product approaches, criteria of a good forecast. The related, frequently asked idea is the sequence of managerial decision-making: define the objective/problem, collect and analyse data, develop alternatives, select and implement (June 2024, June 2026), and the leading/coincident/lagging classification also used in business-cycle questions.</p></div>
`);

DEEPEN('p2u3', 13, `
<h3>Economies of scale from first principles</h3>
<p><b>Economies of scale</b> = fall in long-run average cost (LAC) as the scale of the firm grows, i.e. the long-run cost of producing one unit falls as output increases. They are a long-run idea: every input, including the plant, can be changed. Alfred Marshall (Principles of Economics, 1890) split them into <b>internal</b> and <b>external</b>.</p>
<p><b>Everyday example:</b> a home tiffin service cooking for 10 people spends about ₹60 per meal. When it grows to 500 meals a day it buys rice by the quintal, uses a big steam cooker, hires one dedicated delivery boy per area and gets a cheaper bank loan; cost falls to ₹35 per meal. That fall is economies of scale. If it grows to 20,000 meals across five cities, coordination gets messy, food is wasted and cost per meal creeps up: diseconomies of scale.</p>

<h3>Internal economies (depend on the size of the firm)</h3>
<ul><li><b>Technical / production:</b> big, efficient machines, indivisibilities, linked processes, use of by-products, better technology (e.g. a 10,000-tonne-a-day cement kiln).</li>
<li><b>Labour:</b> division of labour, specialisation.</li>
<li><b>Managerial:</b> specialist managers and specialised departments (finance, HR, marketing).</li>
<li><b>Marketing (commercial):</b> bulk buying of raw materials at discount and bulk selling, cheaper ads per unit.</li>
<li><b>Financial:</b> cheaper and easier loans, access to share markets.</li>
<li><b>Risk-bearing:</b> many products and markets spread risk.</li>
<li><b>Transport and storage:</b> own fleet and warehouses (e.g. oil companies with their own tankers).</li>
<li><b>Research and welfare:</b> own R&amp;D labs, staff welfare that raises productivity.</li></ul>

<h3>External economies (depend on the size of the industry)</h3>
<ul><li><b>Concentration / localisation:</b> skilled labour, banks, transport near a cluster (Tiruppur knitwear, Surat diamonds, Bengaluru IT).</li>
<li><b>Information:</b> trade journals, research bodies, industry associations.</li>
<li><b>Disintegration:</b> specialised suppliers of parts and services (auto-component makers around Pune or Chennai).</li>
<li><b>Shared infrastructure:</b> roads, power, ports, and <b>training institutions</b> set up for the industry.</li></ul>

<h3>Diseconomies and economies of scope</h3>
<p><b>Diseconomies of scale:</b> internal, mainly <b>managerial</b> (coordination and control become hard, red tape, slow decisions), labour unrest, technical limits; external, congestion, pollution and higher prices of scarce inputs as the whole industry grows.</p>
<p><b>Economies of scope</b> = savings from producing several related products together (one factory, two products; e.g. a dairy making milk, curd and ghee from shared collection and chilling). Economies of scale come from producing <b>more of one</b> product; economies of scope from producing <b>many</b> products together. They are not the same (June 2015).</p>

<h3>Economies and returns to scale: the link</h3>
<p>Increasing returns to scale (output rises more than in proportion to inputs) mean falling LAC; constant returns mean flat LAC; decreasing returns mean rising LAC. Returns to scale explain the shape of LAC; the law of variable proportions explains the U-shape of short-run AC.</p>

<h3>Shapes of the LAC curve</h3>
<table><tr><th>LAC shape</th><th>Why</th><th>Theory</th></tr>
<tr><td>U-shaped</td><td>Economies first, diseconomies later</td><td>Traditional theory</td></tr>
<tr><td>Saucer / dish-shaped</td><td>Long flat bottom: economies exhausted, diseconomies come late</td><td>Intermediate view</td></tr>
<tr><td>L-shaped</td><td>Falls up to the <b>minimum efficient scale</b>, then stays almost flat</td><td>Modern theory; empirical studies (J. Johnston, 1960)</td></tr></table>
<p><b>Why L-shaped in modern theory:</b> LAC = production costs + managerial costs. Production costs keep falling with scale (technical economies). Managerial costs rise only slowly at very large scale and are offset by continuing technical economies, so LAC falls steeply and then stays almost flat. Hence "production and managerial cost effects" explain the L-shaped LAC (Dec 2014 match).</p>

<div class="box ex"><b>Illustrative LAC schedule (traditional U-shape)</b>
<table><tr><th>Output (units)</th><th>LAC (₹)</th><th>What is happening</th></tr>
<tr><td>100</td><td>50</td><td>Small plant, economies untapped</td></tr>
<tr><td>200</td><td>40</td><td>Bulk buying, specialisation</td></tr>
<tr><td>300</td><td>34</td><td>Bigger machines</td></tr>
<tr><td>400</td><td>32</td><td>Minimum LAC: optimum scale</td></tr>
<tr><td>500</td><td>32</td><td>Flat stretch (saucer bottom)</td></tr>
<tr><td>600</td><td>35</td><td>Managerial diseconomies</td></tr></table>
<p>In an L-shaped curve the last row would stay near ₹32 instead of rising.</p></div>

<h3>The envelope (planning) curve explained step by step</h3>
<ol><li>In the short run the firm has one plant size, with its own U-shaped short-run AC (SAC).</li>
<li>In the long run it can choose any plant size, so draw many SACs, one for each size.</li>
<li>For each output pick the SAC with the lowest cost; the curve joining these points is the LAC. It "envelopes" the SACs, so it is called the <b>envelope curve</b>; because it is used to plan which plant to build, it is also the <b>planning curve</b>.</li>
<li>To the left of the minimum, LAC touches each SAC on its <b>falling</b> part; at the minimum LAC it touches the lowest point of the <b>optimum plant</b>; to the right it touches the <b>rising</b> parts.</li>
<li>So LAC is not the locus of minimum points of SACs (except at one point). Jacob Viner (1931) famously asked his draftsman to draw it through all minima, which is impossible for a smooth U-shaped envelope.</li></ol>
<p>Minimum LAC can be found on a normal (U-shaped) LAC, a planning curve or an envelope curve, but not on the LAC of a linear (constant-returns) production function, which is flat and has no unique minimum (July 2016).</p>

<h3>Capacity concepts (asked repeatedly)</h3>
<div class="mini-grid"><div><b>Economic (optimum) capacity</b>Output where AC is minimum, so MC = AC</div><div><b>Technical capacity</b>Maximum physical output of the plant</div><div><b>Reserve capacity</b>Flat stretch of modern SAC: AC and MC constant over a range (built-in flexibility)</div><div><b>Excess capacity</b>Producing below economic capacity; more output cuts unit cost</div></div>
<div class="box ex"><b>Worked numerical: optimum output (Jan 2017 PYQ)</b><p>TC = 200 + 5Q + 2Q². ATC = 200/Q + 5 + 2Q. Minimum where the derivative −200/Q² + 2 = 0 → Q² = 100 → <b>Q = 10</b>. At Q = 10: ATC = 20 + 5 + 20 = ₹45 and MC = 5 + 4Q = ₹45. ATC = MC confirms the optimum (economic capacity).</p></div>
<p>A firm making losses usually works below its economic capacity, so it has excess capacity (Dec 2018 A-R: both true, R explains A).</p>

<div class="box trick"><b>Exam tricks</b><p>1. "Depends on size of the <b>firm</b>" = internal; "depends on size of the <b>industry</b>" = external (July 2018).<br>2. Matching cues (Nov 2017): technology → production economies; bulk purchase → marketing economies; specialised departments → managerial economies; own tanker fleet → transport and storage economies.<br>3. Matching cues (Dec 2015): excess capacity → cost falls as output expands; new technology → internal; training institutions → external; reserve capacity → constant cost as output expands.<br>4. Matching cues (Dec 2014): reserve capacity = constant AC over a range; economic capacity = AC constant momentarily (its minimum); U-shape = economies and diseconomies; L-shape = production and managerial cost effects.</p></div>
<div class="box trap"><b>Traps</b><p>"Empirical studies show LAC is <b>L-shaped</b>" (June 2023), not U-shaped. External economies shift the whole LAC curve <b>down</b>; internal economies are movements <b>along</b> it. In the June 2019 A-R, the U-shaped LAC assumption (A) and managerial difficulty causing decreasing returns (R) are both true, but R explains only the rising part, so it is not the explanation of A. Economies of scale exist when long-run unit cost falls as output increases, not when the firm is "too large and over-diversified" (that is diseconomies).</p></div>
<div class="box pyq"><b>PYQ angle</b><p>L-shaped LAC (June 2023); four match questions on types of economies and capacity (Dec 2014, Dec 2015, Nov 2017, July 2018); scale vs scope (June 2015); U-shaped LAC A-R (June 2019); meaning of economies of scale (June 2019); where minimum LAC can be found (July 2016); economic capacity = AC equals MC (Dec 2015, July 2016); optimum output numerical (Jan 2017); losses and excess capacity (Dec 2018).</p></div>
`);

DEEPEN('p2u3', 14, `
<h3>The market in plain words</h3>
<p>Perfect competition has <b>very many buyers and sellers</b>, a <b>homogeneous</b> product, <b>free entry and exit</b>, perfect knowledge, perfect mobility of factors and no transport cost differences. No single seller can influence price.</p>
<p><b>Everyday example:</b> think of a wholesale tomato mandi. Hundreds of farmers sell identical tomatoes; the day's price (say ₹20/kg) is set by total arrivals and total demand. If one farmer asks ₹21, buyers simply walk to the next heap; if he asks ₹19 he loses money for nothing because he could sell everything at ₹20. So each farmer is a <b>price taker</b> and decides only how much to bring.</p>
<p>Under perfect competition the <b>industry</b> fixes price where market demand = market supply; each firm is a price taker, so for the firm <b>P = AR = MR</b> (a horizontal line). Industry demand is downward sloping; firm's demand is perfectly elastic (e = ∞).</p>

<h3>Equilibrium of the firm: two conditions</h3>
<div class="formula">First-order: MR = MC &nbsp;·&nbsp; Second-order: MC cuts MR from below (slope of MC &gt; slope of MR, i.e. MC rising)</div>
<p><b>Diagram in words:</b> draw the U-shaped MC, AVC and AC curves and a horizontal price line. MC crosses the price line twice: once while MC is falling and once while it is rising. At the first crossing producing more still adds more to revenue than to cost, so it is a point of minimum profit (or maximum loss). Only the second crossing, on the rising MC, is the equilibrium.</p>

<h3>Short-run equilibrium: four cases</h3>
<table><tr><th>Short run: price vs cost</th><th>Result</th><th>Decision</th></tr>
<tr><td>P &gt; AC</td><td>Super-normal profit</td><td>Produce</td></tr>
<tr><td>P = minimum AC</td><td>Normal profit only (<b>break-even point</b>)</td><td>Produce</td></tr>
<tr><td>AVC ≤ P &lt; AC</td><td>Loss, but variable cost and part of fixed cost covered</td><td>Keep producing in short run</td></tr>
<tr><td>P &lt; minimum AVC</td><td>Loss bigger than fixed cost</td><td>Shut down</td></tr></table>

<div class="box ex"><b>Worked numerical: one firm, four prices</b><p>TFC = ₹486; AVC = Q² − 12Q + 60; MC = 3Q² − 24Q + 60. Minimum AVC = ₹24 at Q = 6 (shut-down point). Minimum AC = ₹87 at Q = 9 (break-even point; MC = AC = 87 there).</p>
<table><tr><th>Price</th><th>Output (P = rising MC)</th><th>AC at that output</th><th>Result</th></tr>
<tr><td>₹120</td><td>10</td><td>₹88.6</td><td>Profit = (120 − 88.6) × 10 = ₹314</td></tr>
<tr><td>₹87</td><td>9</td><td>₹87</td><td>Normal profit (break-even)</td></tr>
<tr><td>₹60</td><td>8</td><td>₹88.75 (AVC ₹28)</td><td>Loss ₹230; closing would lose all TFC ₹486, so keep producing</td></tr>
<tr><td>₹20</td><td>–</td><td>–</td><td>Below minimum AVC ₹24: shut down</td></tr></table>
<p>Check for ₹60: TR = 480; TC = 486 + 8 × 28 = 710; loss = 230 ✔. Note that at ₹120 (profit case) MC = 120 is above AC = 88.6: with abnormal profits a competitive firm operates where MC &gt; AC (June 2015).</p></div>

<p><b>Short-run supply curve of the firm</b> = the part of its MC curve above minimum AVC. <b>Industry supply</b> = horizontal sum of firms' MC curves.</p>

<h3>Long-run equilibrium</h3>
<p>Super-normal profits attract new firms (supply rises, price falls); losses push firms out (supply falls, price rises). Firms also adjust plant size. This continues until only normal profit remains.</p>
<div class="formula">Long-run equilibrium: P = AR = MR = SMC = LMC = SAC = LAC (at the minimum point)</div>
<p><b>Industry equilibrium</b> needs two things: (1) market demand = market supply; (2) no tendency to enter or exit because every firm earns just normal profit. Each firm works at the optimum (lowest-cost) size, so there is <b>no excess capacity</b> and no selling cost (homogeneous product).</p>
<div class="box ex"><b>Long-run adjustment with numbers</b><p>Say minimum LAC of every tomato-sauce maker is ₹40 a bottle and the market price is ₹50. Each firm earns ₹10 super-normal profit per bottle; new firms enter; market supply rises and price slides down. Entry stops only when price = ₹40 = minimum LAC. If a demand slump pushes price to ₹35, firms leave until price climbs back to ₹40.</p></div>
<table><tr><th>Industry type</th><th>Input prices as industry grows</th><th>Long-run supply curve</th></tr>
<tr><td>Constant cost</td><td>Unchanged</td><td>Horizontal</td></tr>
<tr><td>Increasing cost</td><td>Rise (external diseconomies)</td><td>Upward sloping</td></tr>
<tr><td>Decreasing cost</td><td>Fall (external economies)</td><td>Downward sloping</td></tr></table>

<h3>Marshall's time element</h3>
<table><tr><th>Period</th><th>Supply</th><th>Price decided by</th></tr>
<tr><td>Market (very short) period</td><td>Fixed stock (perishables like fish)</td><td>Demand alone</td></tr>
<tr><td>Short run</td><td>Changes through variable inputs only</td><td>Demand and short-run cost</td></tr>
<tr><td>Long run</td><td>All inputs and number of firms change</td><td>Mainly cost (minimum LAC)</td></tr>
<tr><td>Secular (very long) period</td><td>Technology, population change</td><td>Long-term forces</td></tr></table>
<p>Marshall's scissors analogy: demand and supply are the two blades; both decide price, but in the market period demand is the more active blade and in the long run supply (cost) is.</p>

<div class="box ex"><b>Market price numerical (June 2015)</b><p>P = 12 + 0.3Qs and P = 40 − 0.4Qd. Equate: 0.7Q = 28 → Q = 40 → P = ₹24. Every firm then treats ₹24 as its horizontal AR = MR.</p></div>

<div class="box trick"><b>Exam tricks</b><p>1. Equilibrium = MR = MC <b>and</b> MC rising. If an option says only "MR = MC", look for the one that adds "MC starts rising" or "slope of MC more than slope of MR" (June 2014, June 2026).<br>2. Break-even = min AC; shut-down = min AVC. B before S on the price ladder: break-even is the higher price.<br>3. Profit case: MC &gt; AC at equilibrium; normal-profit case: MC = AC; loss case: MC &lt; AC.<br>4. Long run = "everything equals everything": P = AR = MR = MC = minimum AC.</p></div>
<div class="box trap"><b>Traps</b><p>Shut-down point = minimum <b>AVC</b>, not minimum AC (break-even). In the short run a firm may earn profit, normal profit or loss; in the long run only normal profit. June 2024: industry long-run equilibrium = demand equals supply (A), P = LMC for every firm (B), zero economic profit at minimum LAC (D); "a tendency for firms to enter or leave" (C) and "firms have not adjusted plant size" (E) are wrong. Dec 2015 A-R: long-run normal profit and operation at minimum AC are both correct. Dec 2014 A-R: the key rejected "all firms <b>invariably</b> get only normal profit" (firms owning superior factors may earn rents) while accepting the reason (minimum AC, no selling cost). June 2014 A-R: a competitive firm is a price taker because it is too small to affect price, not because "it decides output only", so R is not the explanation. July 2018: the printed key chose "MC = AR = MR when MC is lowest", but the textbook long-run condition is AR = MR = AC = MC at minimum AC. June 2019 A-R on shut-down: the key marked R (close if revenue is below variable cost) as not correct, although by the textbook rule it is right; know the rule (P &lt; AVC) and be aware of the key.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Equilibrium conditions (June 2014, June 2026, Dec 2024: only "oligopoly at MR = MC" was correct among the options); long-run industry equilibrium multi-statement (June 2024); long-run normal profit A-Rs (Dec 2014, Dec 2015); abnormal-profit output where MC &gt; AC (June 2015); price-taker A-R (June 2014); horizontal revenue curve = perfectly competitive firm (June 2014 match); shut-down A-R (June 2019); market equilibrium price numerical (June 2015).</p></div>
`);

DEEPEN('p2u3', 15, `
<h3>Monopoly in plain words</h3>
<p><b>Monopoly</b> = a single seller of a product with <b>no close substitute</b>, and strong <b>barriers to entry</b> (patent, licence, control of a key raw material, huge capital need, or a natural cost advantage). The firm is the industry.</p>
<p><b>Everyday example:</b> the only electricity distribution company in your city, or Indian Railways on many routes. If the power company raises the tariff, you grumble but still switch on the fan; you cannot buy from a rival. Yet even this monopolist cannot charge anything it likes: at a very high tariff people install solar panels and cut usage, so it still faces a downward-sloping demand curve.</p>

<h3>Revenue curves</h3>
<p>A monopolist faces the whole downward-sloping market demand, so AR slopes down and MR lies below it (for a straight line MR falls twice as fast). Under monopolistic competition each firm's AR also slopes down but is <b>more elastic</b> (close substitutes exist).</p>

<h3>Monopoly equilibrium</h3>
<p>Output where <b>MR = MC</b> (MC cutting MR from below); price is then read from the <b>AR curve</b> above that output.</p>
<p><b>Diagram in words:</b> draw AR (demand) sloping down and MR below it, plus U-shaped AC and MC. Find where MC cuts MR: drop a line to the quantity axis (equilibrium output). Go up from that output to the AR curve: that height is the price. Go up to the AC curve: that height is average cost. The rectangle between price and AC, times output, is super-normal profit (or loss if AC is above price).</p>
<table><tr><th>Feature</th><th>Explanation</th></tr>
<tr><td>Price maker</td><td>Can fix price OR quantity, not both; demand decides the other</td></tr>
<tr><td>Elastic zone</td><td>Produces only where e &gt; 1, because MR must be positive when MC is positive</td></tr>
<tr><td>Profit not assured</td><td>Short-run loss possible if AR &lt; AC; continues if AR covers AVC</td></tr>
<tr><td>No supply curve</td><td>No unique price–quantity link, unlike perfect competition</td></tr>
<tr><td>MC need not be rising</td><td>Equilibrium is possible with falling, constant or rising MC, and even where AC is rising, as long as MC cuts MR from below</td></tr></table>

<h3>Short-run cases of a monopolist</h3>
<table><tr><th>Case</th><th>Price vs AC at MR = MC output</th><th>Result</th></tr>
<tr><td>1</td><td>AR &gt; AC</td><td>Super-normal profit (usual case)</td></tr>
<tr><td>2</td><td>AR = AC (AR tangent to AC)</td><td>Normal profit only; tangency is on the falling part of AC, so MC is well below AC and output is below optimum</td></tr>
<tr><td>3</td><td>AVC ≤ AR &lt; AC</td><td>Loss, but continues in short run</td></tr>
<tr><td>4</td><td>AR &lt; AVC</td><td>Shuts down</td></tr></table>
<p>In the long run a monopolist stays only if it earns at least normal profit; because entry is blocked, super-normal profit can persist.</p>

<div class="box ex"><b>Worked numerical (Jan 2017 PYQ)</b><p>P = 500 − 5Q; TC = 50 + 20Q + Q². TR = 500Q − 5Q² → MR = 500 − 10Q; MC = 20 + 2Q. MR = MC → 12Q = 480 → <b>Q = 40</b>, P = ₹300. AC = 50/40 + 20 + 40 = ₹61.25. Profit = (300 − 61.25) × 40 = ₹9,550. Note AC is rising here (MC = 100 &gt; AC = 61.25), yet the monopolist is in equilibrium: a monopolist can produce even when AC is increasing (June 2026).</p></div>

<h3>Measuring monopoly power and its social cost</h3>
<div class="formula">Lerner index of monopoly power = (P − MC) ÷ P = 1 ÷ e &nbsp;&nbsp;(0 under perfect competition) — A.P. Lerner, 1934</div>
<p>Compared with perfect competition, monopoly gives <b>higher price, lower output and a deadweight loss</b> to society; the firm usually does not produce at minimum LAC.</p>
<div class="box ex"><b>Deadweight loss with numbers</b><p>Demand P = 100 − Q; MC = AC = ₹20 (constant).<br>Competition: P = MC → Q = 80, P = ₹20. Consumer surplus = ½ × 80 × 80 = ₹3,200.<br>Monopoly: MR = 100 − 2Q = 20 → Q = 40, P = ₹60. Profit = (60 − 20) × 40 = ₹1,600. Consumer surplus = ½ × 40 × 40 = ₹800.<br>Deadweight loss = ½ × (60 − 20) × (80 − 40) = <b>₹800</b>. Check: 800 + 1,600 + 800 = 3,200 ✔. Lerner index = 40/60 = 0.67, and e at P = 60 is 60/40 = 1.5 → 1/e = 0.67 ✔.</p></div>

<h3>Kinds of monopoly and price discrimination</h3>
<ul><li><b>Natural monopoly:</b> one firm is cheapest because LAC keeps falling over the whole market (railways, power grid, water supply).</li>
<li><b>Legal monopoly:</b> patent, copyright, licence (a new patented drug).</li>
<li><b>Bilateral monopoly:</b> one seller faces one buyer (a single sugar mill buying cane from a single farmers' cooperative).</li>
<li><b>Discriminating monopoly:</b> charges different prices for the same product (A.C. Pigou's first, second and third degree, Economics of Welfare, 1920). Needs monopoly power, separable markets with no resale, and different elasticities; impossible if the product has many close substitutes (June 2019). Third degree is most common in services (cinema, railways, electricity), not mainly manufacturing (Dec 2023). <b>Dumping</b> = international price discrimination (June 2014).</li></ul>

<h3>Monopolistic competition</h3>
<p>E.H. Chamberlin, <b>Theory of Monopolistic Competition (1933)</b>; Joan Robinson's <b>Economics of Imperfect Competition (1933)</b>, same year. Features: many firms, <b>differentiated products</b> (brand, design, packaging, service, location) that are close substitutes, free entry, and <b>selling costs</b> (advertising). Each firm is a small monopolist of its own brand.</p>
<p><b>Everyday example:</b> toothpaste (Colgate, Pepsodent, Dabur Red, Patanjali Dant Kanti), shampoos, restaurants in a food street, salons in your area. Each can raise price a little without losing all customers (loyalty), but not much, because substitutes are next door.</p>
<table><tr><th>Period</th><th>Equilibrium</th><th>Profit</th></tr>
<tr><td>Short run</td><td>MR = MC; price from AR</td><td>Super-normal, normal or loss</td></tr>
<tr><td>Long run</td><td>New brands enter till AR is <b>tangent to LAC on its falling part</b> (P = AC); MR = MC at the same output</td><td>Normal only</td></tr></table>
<p><b>Diagram in words (long run):</b> as new brands enter, each firm's AR shifts left and becomes flatter. Entry stops when AR just touches LAC. Because AR slopes down, the touching point must be on the falling part of LAC, to the left of minimum LAC. Output there is less than the minimum-cost output.</p>
<div class="box ex"><b>Excess capacity with numbers</b><p>Suppose a bakery's minimum LAC is ₹40 at 100 cakes a day. In long-run equilibrium its AR is tangent to LAC at 80 cakes, where LAC (and price) is ₹45. Excess capacity = 100 − 80 = <b>20 cakes</b>; consumers pay ₹5 more than the minimum possible cost. This is the price of variety.</p></div>
<p><b>Excess capacity</b>: in the long run each firm produces less than the output at minimum LAC, so plants are under-used and price is above minimum cost. Chamberlin's firm adjusts three things: <b>price, product variation and selling costs</b>; he also explained "group equilibrium" of firms selling close substitutes.</p>

<h3>Four market forms compared</h3>
<table><tr><th>Point</th><th>Perfect competition</th><th>Monopolistic competition</th><th>Monopoly</th></tr>
<tr><td>Sellers</td><td>Very many</td><td>Many</td><td>One</td></tr>
<tr><td>Product</td><td>Homogeneous</td><td>Differentiated</td><td>No close substitute</td></tr>
<tr><td>AR curve</td><td>Horizontal</td><td>Downward, elastic</td><td>Downward, less elastic</td></tr>
<tr><td>Long-run profit</td><td>Normal</td><td>Normal</td><td>Can be super-normal</td></tr>
<tr><td>Excess capacity</td><td>None</td><td>Yes</td><td>Usually yes</td></tr>
<tr><td>Selling costs</td><td>None</td><td>Heavy</td><td>Some</td></tr></table>

<div class="box trick"><b>Exam tricks</b><p>1. Monopoly = "price maker, but price OR quantity, never both".<br>2. Normal profit under monopoly or monopolistic competition = tangency on the <b>falling</b> AC → MC below AC, output below optimum (June 2015).<br>3. Social cost of monopoly = lower output at higher cost/price, producing below economic capacity (Dec 2018, July 2016).<br>4. Chamberlin's three levers: P, P, S — price, product, selling cost (June 2024: B, D, E).</p></div>
<div class="box trap"><b>Traps</b><p>"A simple monopoly always earns super-normal profit" is false (Dec 2019). Monopoly firm is a price maker and can fix price or output, not both (June 2014 A-R: both true; June 2026: B, C and E true). A monopolist is not a price taker and need not have a constant MC curve. Excess capacity belongs to monopolistic competition; perfect competition has none in the long run. Warning: the June 2019 key printed "monopolistic competition" as the market where excess capacity is NOT noticed; by theory the answer is perfect competition. Nov 2017 key treated TV and refrigerator makers in India as monopolistic competition (differentiated brands). Differentiated close substitutes exist under monopolistic competition, differentiated oligopoly and duopoly (June 2023), not under perfect competition or monopoly.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Monopoly AR slopes down and price or quantity only (June 2014); true statements on monopoly (June 2026); monopolist prefers elastic markets (Dec 2014); MR = MC output numerical (Jan 2017); short-run normal profit position (June 2015); social cost of monopoly (Dec 2018, July 2016); "always super-normal profit" false (Dec 2019); Chamberlin's determinants (June 2024); excess capacity (June 2019); differentiated products (June 2023); market type of TVs and fridges (Nov 2017); price discrimination prerequisites (June 2019, Dec 2023); dumping (June 2014).</p></div>
`);

DEEPEN('p2u3', 16, `
<h3>Oligopoly in plain words</h3>
<p>Oligopoly = a <b>few sellers</b>, many buyers, homogeneous or differentiated product, <b>entry barriers</b>, and above all <b>mutual interdependence</b>: each firm's best move depends on its rivals' reaction. So there is no single determinate demand curve and no single model. It is the most common market form in manufacturing (June 2023).</p>
<p><b>Everyday example:</b> Indian telecom (Jio, Airtel, Vi). When one company raises tariffs, the others usually follow within days; when one launches a cheaper plan, the others match it quickly. No firm can decide its price without thinking "what will the other two do?". Cement, steel, aviation (IndiGo, Air India group), and colas (Coca-Cola and Pepsi, a duopoly) are other examples.</p>
<p>Number of sellers, descending: perfect competition → monopolistic competition → oligopoly → duopoly → monopoly.</p>

<h3>Features and sources</h3>
<ul><li>Few sellers and large number of buyers; restricted entry; interdependence (Dec 2024: B, D, E).</li>
<li>Advertising and selling costs, group behaviour, price rigidity, indeterminate demand curve.</li>
<li>Sources (barriers): economies of scale, <b>huge capital investment and specialised inputs</b> (a barrier common to oligopoly and monopoly, Dec 2023), patents, control of raw materials, brand loyalty, government licences, mergers.</li></ul>

<h3>Types of oligopoly</h3>
<table><tr><th>Type</th><th>Meaning</th></tr>
<tr><td>Pure (perfect) vs differentiated (imperfect)</td><td>Identical product (cement, steel) vs branded (cars, phones)</td></tr>
<tr><td>Open vs closed</td><td>New firms can enter vs entry blocked</td></tr>
<tr><td>Collusive vs competitive (non-collusive)</td><td>Firms cooperate (cartel, leadership) vs act independently</td></tr>
<tr><td>Partial vs full</td><td>A price leader dominates vs no leader</td></tr>
<tr><td>Syndicated vs organised</td><td>Sell through a common syndicate vs a central body controls the firms</td></tr></table>

<h3>Measuring concentration: Herfindahl–Hirschman Index</h3>
<div class="formula">HHI = sum of squared market shares (in %) of all firms; maximum 10,000 (pure monopoly)</div>
<p>Example: four firms with shares 40%, 30%, 20%, 10% → HHI = 1,600 + 900 + 400 + 100 = <b>3,000</b> (highly concentrated). Four-firm concentration ratio CR4 = 100%.</p>
<table><tr><th>HHI (as per UGC key, June 2023)</th><th>Market type</th></tr>
<tr><td>About 0</td><td>Extremely competitive market</td></tr>
<tr><td>0 – 1,000</td><td>Monopolistic competition</td></tr>
<tr><td>1,000 – 1,800</td><td>Oligopoly</td></tr>
<tr><td>1,800 – 10,000</td><td>Oligopoly with high risk of cartels</td></tr></table>

<h3>Non-collusive models</h3>
<table><tr><th>Model</th><th>Key assumption</th><th>Result</th></tr>
<tr><td>Cournot (1838) duopoly</td><td>Each firm assumes rival's <b>output</b> stays fixed</td><td>With zero cost and linear demand, each sells 1/3 of competitive output; total 2/3. Price between monopoly and competition</td></tr>
<tr><td>Bertrand (1883)</td><td>Each assumes rival's <b>price</b> stays fixed</td><td>Price-cutting until P = MC (competitive outcome)</td></tr>
<tr><td>Edgeworth (1897)</td><td>Price competition with limited capacity</td><td>Price keeps oscillating; no stable equilibrium</td></tr>
<tr><td>Chamberlin (1933)</td><td>Firms recognise interdependence</td><td>Tacitly charge the monopoly price and share output</td></tr>
<tr><td>Stackelberg (1934)</td><td>One leader moves first, follower reacts</td><td>Leader produces more and earns more than the follower</td></tr>
<tr><td>Sweezy kinked demand (1939; also Hall and Hitch)</td><td>Rivals match price cuts, ignore price rises</td><td>Kink at current price; gap in MR; price stays rigid even when MC changes within the gap</td></tr></table>

<div class="box ex"><b>Cournot, Stackelberg and Bertrand on one example</b><p>Market demand P = 120 − Q; MC = 0 for both firms.<br><b>Competition:</b> P = MC = 0 → Q = 120.<br><b>Monopoly:</b> MR = 120 − 2Q = 0 → Q = 60, P = 60, profit 3,600.<br><b>Cournot:</b> firm 1's reaction: q1 = (120 − q2) ÷ 2; symmetric → q1 = q2 = 40; Q = 80 (2/3 of 120); P = 40; profit 1,600 each.<br><b>Stackelberg:</b> leader produces 60, follower (120 − 60) ÷ 2 = 30; Q = 90; P = 30; leader earns 1,800, follower 900.<br><b>Bertrand:</b> undercutting drives P to MC = 0.</p></div>

<h3>Sweezy's kinked demand curve step by step</h3>
<ol><li>Start at the ruling price (say ₹100, output 50).</li>
<li>If the firm <b>raises</b> price, rivals do not follow, so it loses many customers: the upper part of its demand curve is <b>flat (elastic)</b>.</li>
<li>If it <b>cuts</b> price, rivals match the cut, so it gains few customers: the lower part is <b>steep (inelastic)</b>.</li>
<li>The demand curve therefore has a <b>kink</b> at ₹100. The MR curve has a <b>vertical gap (discontinuity)</b> directly below the kink.</li>
<li>Any MC curve passing through that gap gives the same MR = MC output and price, so the price stays <b>rigid</b> even when costs change.</li></ol>
<div class="box ex"><b>Kinked demand with numbers</b><p>Upper segment: P = 125 − 0.5Q (elastic); at Q = 50, P = 100; MR = 125 − Q = <b>75</b>.<br>Lower segment: P = 200 − 2Q (inelastic); at Q = 50, P = 100; MR = 200 − 4Q = <b>0</b>.<br>MR jumps from 75 to 0 at Q = 50. If MC at Q = 50 is anywhere between ₹0 and ₹75 (say it rises from ₹30 to ₹60 after a wage hike), the firm still sells 50 units at ₹100. Elasticity check at the kink: upper 100/25 = 4; lower 100/100 = 1.</p></div>

<h3>Collusive oligopoly</h3>
<p><b>(a) Cartel:</b> a formal agreement among firms. A <b>centralised cartel</b> maximises joint profit like a multi-plant monopolist: industry MR = each firm's MC, and quotas go to low-cost members. A <b>market-sharing cartel</b> divides quotas or territories, or agrees on a price and competes only on non-price terms (e.g. OPEC, 1960). Cartels tend to break because each member gains by secretly cheating (selling more than its quota). In India cartels are illegal under the <b>Competition Act, 2002</b>; the CCI has penalised cement companies for cartelisation.</p>
<p><b>(b) Price leadership:</b></p>
<table><tr><th>Type</th><th>Who leads and why</th></tr>
<tr><td>Dominant firm</td><td>The largest firm sets the price; small firms follow</td></tr>
<tr><td>Low-cost firm</td><td>The firm with the lowest cost sets a price others must accept</td></tr>
<tr><td>Barometric</td><td>A firm (not necessarily the largest) that reads market conditions well announces well-publicised changes; others follow (Dec 2025)</td></tr></table>
<div class="flow"><div>Dominant firm sets profit-maximising price<small>step C</small></div><div>Small firms sell all they want at that price<small>step A</small></div><div>Dominant firm fills the rest of the market<small>step E</small></div><div>It acts as residual supplier<small>step B</small></div><div>Small firms behave as price takers<small>step D</small></div></div>
<p>This is the Dec 2023 sequence for price-leadership sustainability: C, A, E, B, D.</p>

<h3>Game theory</h3>
<p>John von Neumann and Oskar Morgenstern, <b>Theory of Games and Economic Behavior (1944)</b>: firms as players choosing strategies. <b>Dominant strategy</b> = best whatever the rival does. <b>Nash equilibrium</b> (John Nash, 1950–51) = no player can gain by changing strategy alone. <b>Maximin</b> = choose the strategy whose worst outcome is best.</p>
<div class="box ex"><b>Prisoner's dilemma with the Cournot numbers</b>
<table><tr><th>Profits (A, B)</th><th>B: 30 units (cartel)</th><th>B: 40 units (cheat)</th></tr>
<tr><td>A: 30 units</td><td>1,800, 1,800</td><td>1,500, 2,000</td></tr>
<tr><td>A: 40 units</td><td>2,000, 1,500</td><td>1,600, 1,600</td></tr></table>
<p>(P = 120 − Q, zero cost.) Whatever B does, A earns more by producing 40 (2,000 &gt; 1,800 and 1,600 &gt; 1,500), so 40 is the dominant strategy for both. The Nash equilibrium is (40, 40) with 1,600 each, worse than the 1,800 each they could get by keeping the cartel. This explains price wars and unstable cartels.</p></div>

<h3>Contestable markets</h3>
<p>W.J. Baumol, J. Panzar and R. Willig (1982): even a market with few sellers behaves competitively if <b>entry is absolutely free</b> and <b>exit is costless</b> (no sunk costs), because outsiders can make "hit-and-run" entry whenever price rises above cost (June 2023).</p>

<div class="box trick"><b>Exam tricks</b><p>1. Cournot = quantity, Bertrand = price (C-Q, B-P). Stackelberg = leader–follower. Sweezy = kink = rigidity.<br>2. Kinked demand: "rivals follow cuts, ignore rises" → elastic above, inelastic below.<br>3. Barometric leader may be small; dominant leader is the biggest; low-cost leader is the cheapest.<br>4. Price rigidity / prices non-responsive to cost and demand → oligopoly (June 2015, Dec 2015 matches).<br>5. Equilibrium in every market form, including oligopoly, is MR = MC (Dec 2024).</p></div>
<div class="box trap"><b>Traps</b><p>Recognised types: pure, open/closed, collusive/competitive, partial/full; "strategic oligopoly" is <b>not</b> a standard type (Sept 2026). Kinked demand explains <b>price rigidity</b>, not how the price was first set. The kinked demand model is Sweezy's, not Cournot's or Stackelberg's (Jan 2017). A kinked revenue curve belongs to the oligopoly firm (June 2014). Barriers like huge capital and specialised inputs are common to oligopoly and monopoly (Dec 2023). Duopoly has two sellers, so it comes after oligopoly in descending order (Dec 2025). Contestable markets need free entry AND costless exit, not product differentiation or infinite elasticity.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Descending order of sellers (Dec 2025); few sellers = oligopoly (June 2025, June 2026 match); assumptions B, D, E (Dec 2024); types (Sept 2026); barometric leadership (Dec 2025); dominant-firm leadership sequence (Dec 2023); source common with monopoly (Dec 2023); most prevalent in manufacturing (June 2023); HHI ranges (June 2023); contestable markets (June 2023); Sweezy and price rigidity (Jan 2017, Dec 2019, June 2014, June 2015, Dec 2015); MR = MC under oligopoly (Dec 2024).</p></div>
`);
