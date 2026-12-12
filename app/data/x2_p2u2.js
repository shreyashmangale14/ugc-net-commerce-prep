/* x2 add-ons for p2u2 (Accounting & Auditing): syllabus gaps filled after textbook check */

NEW('p2u2', { h: 'Process costing in depth: normal and abnormal loss, abnormal gain, equivalent production', hy: 1, html: `
<p><b>Process costing</b> is used where identical units pass through a series of processes (chemicals, sugar, cement, textiles, oil refining, paints). Cost is collected <b>process-wise</b> for a period and divided by the output of that process. The output of one process becomes the input (raw material) of the next.</p>
<div class="vs"><div><h4>Job costing</h4><p class="small">Each job/order is different; costs collected per job; WIP is unusual at period end only for open jobs; e.g., printing press, repairs.</p></div><div><h4>Process costing</h4><p class="small">Continuous mass production of identical units; costs collected per process per period; average cost per unit; WIP is normal; e.g., refinery, dairy.</p></div></div>

<h4>1. Process losses</h4>
<table>
<tr><th>Item</th><th>Meaning</th><th>Treatment</th></tr>
<tr><td>Normal loss</td><td>Expected, unavoidable loss (evaporation, chemical reaction), set as % of input</td><td>No cost given to it; its <b>scrap value</b> is credited to the process A/c. Good units bear its cost.</td></tr>
<tr><td>Abnormal loss</td><td>Actual loss <b>more</b> than normal loss (machine breakdown, carelessness)</td><td>Valued like good units; credited to process, debited to Abnormal Loss A/c → scrap realised credited → balance to <b>Costing P&L</b></td></tr>
<tr><td>Abnormal gain</td><td>Actual loss <b>less</b> than normal loss</td><td>Valued like good units; debited to process, credited to Abnormal Gain A/c → scrap value forgone debited → balance to Costing P&L</td></tr>
</table>
<div class="formula">Cost per good unit = (Total process cost − Scrap value of normal loss) ÷ (Input units − Normal loss units)</div>
<div class="box ex"><b>Worked example: abnormal loss and abnormal gain</b>
<p>Input 1,000 units; total cost (material, labour, overheads) ₹50,000. Normal loss 10% of input, sold as scrap at ₹5 a unit.</p>
<p>Cost per good unit = (50,000 − 500) ÷ (1,000 − 100) = 49,500 ÷ 900 = <b>₹55</b>.</p>
<table>
<tr><th>Case</th><th>Working</th><th>Result</th></tr>
<tr><td>Output 850 (actual loss 150)</td><td>Abnormal loss 50 × 55 = 2,750; output 850 × 55 = 46,750; normal loss scrap 500</td><td>500 + 2,750 + 46,750 = 50,000 ✓. Abnormal Loss A/c: 2,750 − scrap 250 = <b>₹2,500 to Costing P&L</b></td></tr>
<tr><td>Output 930 (actual loss 70)</td><td>Abnormal gain 30 × 55 = 1,650 (debit side); output 930 × 55 = 51,150</td><td>50,000 + 1,650 = 500 + 51,150 ✓. Abnormal Gain A/c: 1,650 − scrap forgone 150 = <b>₹1,500 to Costing P&L</b></td></tr>
</table></div>

<h4>2. Equivalent production (work in progress)</h4>
<p>When some units are only partly complete at the end, convert them into <b>equivalent (fully complete) units</b>: 1,000 units 50% complete = 500 equivalent units. Materials are usually added at the start (100% complete); labour and overheads (conversion costs) accrue gradually.</p>
<div class="flow"><div>Physical flow<small>units in & out</small></div><div>Equivalent units<small>statement of equivalent production</small></div><div>Total costs<small>to account for</small></div><div>Cost per EU<small>element-wise</small></div><div>Assign / evaluate<small>completed & closing WIP</small></div><div>Process A/c<small>prepared last</small></div></div>
<div class="box ex"><b>Worked example: FIFO vs weighted average</b>
<p>Opening WIP 1,000 units (materials 100%, conversion 40%): materials ₹10,000, conversion ₹2,000. Started 9,000 units. Completed and transferred 8,000. Closing WIP 2,000 (materials 100%, conversion 50%). Current costs: materials ₹81,000; conversion ₹43,000. Total to account for ₹1,36,000.</p>
<table>
<tr><th>Step</th><th>FIFO</th><th>Weighted average</th></tr>
<tr><td>EU – materials</td><td>0 + 7,000 + 2,000 = 9,000</td><td>8,000 + 2,000 = 10,000</td></tr>
<tr><td>EU – conversion</td><td>600 (to finish opening) + 7,000 + 1,000 = 8,600</td><td>8,000 + 1,000 = 9,000</td></tr>
<tr><td>Cost per EU</td><td>Current cost only: 81,000 ÷ 9,000 = ₹9; 43,000 ÷ 8,600 = ₹5</td><td>Opening + current: 91,000 ÷ 10,000 = ₹9.10; 45,000 ÷ 9,000 = ₹5</td></tr>
<tr><td>Closing WIP</td><td>2,000 × 9 + 1,000 × 5 = ₹23,000</td><td>2,000 × 9.10 + 1,000 × 5 = ₹23,200</td></tr>
<tr><td>Completed units</td><td>12,000 + 600 × 5 + 7,000 × 14 = ₹1,13,000</td><td>8,000 × 14.10 = ₹1,12,800</td></tr>
</table>
<p class="small">Both totals = ₹1,36,000. FIFO keeps opening WIP cost separate; weighted average mixes it with current cost. Under FIFO, units started and completed = completed 8,000 − opening WIP 1,000 = 7,000.</p></div>
<div class="mini-grid">
<div><b>Inter-process profit</b>Output transferred at cost plus a mark-up to judge each process; the unrealised profit in closing stock is removed (stock reserve) before final profit.</div>
<div><b>Joint products</b>Two or more main products from one process (petrol, diesel, kerosene). Joint costs up to the split-off point apportioned by physical units, sales value at split-off, net realisable value or constant gross margin method.</div>
<div><b>By-products</b>Products of small value arising incidentally (molasses in sugar, bagasse). Usually their net realisable value is credited to the main product's cost, or shown as other income.</div>
<div><b>Operating costing</b>Variant for services (transport: cost per passenger-km; hospital: cost per bed-day).</div>
</div>
<div class="box trap"><b>Traps</b><p>Normal loss carries <b>no cost</b>, only scrap value. Abnormal loss and gain are valued at the <b>same cost per unit as good output</b>, and never affect the cost of good units. Abnormal gain does not mean "no loss" – actual loss exists but is below normal. Under FIFO, cost per EU uses <b>current period cost only</b>.</p></div>
<div class="box pyq"><b>PYQ pattern</b><p>Jun 2023: sequence = physical flow → equivalent units → total costs → cost per EU → assign costs. Dec 2024: physical units → statement of equivalent production → cost per EU → statement of evaluation → process account.</p></div>
` }, {
  ex: [
    ["Milk turning into paneer", "A dairy puts 100 litres of milk into a paneer process and expects to lose 80 litres as whey; that is normal loss. If one day 85 litres are lost because the cloth tore, the extra 5 litres are abnormal loss. The normal part is built into the cost of paneer; the extra part is written off to Costing P&L, so the paneer price per kg does not jump because of one careless day."],
    ["Half-done homework as equivalent units", "A teacher checks 40 notebooks fully and 20 notebooks half-way by evening. In work terms she has done 40 + 10 = 50 full notebooks. That is the idea of equivalent units: partly finished work is converted into fully finished work so costs can be shared fairly."],
    ["Abnormal gain at a sugarcane juice stall", "A juice wala normally loses 30% of cane weight as waste. With a new crusher he loses only 25% on 100 kg, so he gets 5 kg more juice than expected. That 5 kg is abnormal gain, valued at normal cost per kg; but he also loses the waste-sale money on those 5 kg, so the net gain is a little smaller."]
  ],
  w: [
    ["Process", "A stage of production where a definite operation is done on materials."],
    ["Normal loss", "Expected, unavoidable loss in a process; its cost is absorbed by good units."],
    ["Abnormal loss", "Loss above the normal level; valued like good units and written off to Costing P&L."],
    ["Abnormal gain", "Shortfall of actual loss below normal loss; valued like good units."],
    ["Scrap value", "Amount realised by selling the lost or wasted units."],
    ["Equivalent units", "Partly finished units expressed as an equal number of fully finished units."],
    ["Conversion cost", "Labour plus production overheads needed to convert material into product."],
    ["FIFO method", "Opening WIP is completed first; cost per unit uses only current period costs."],
    ["Weighted average method", "Opening WIP cost is added to current cost and averaged over all units."],
    ["Split-off point", "Stage at which joint products become separately identifiable."]
  ],
  en: `Process costing is the costing of a factory that never stops. Think of a dairy or a sugar mill. Thousands of identical units move from process one to process two to process three. So we collect cost for each process, for a period, and divide by the output.
Now the favourite exam area: losses. Some loss is expected. Milk becomes paneer and the whey goes away. That expected loss is normal loss. It gets no cost. Only its scrap value is credited to the process, and the good units carry its cost.
If you lose more than expected, the extra is abnormal loss. If you lose less than expected, the difference is abnormal gain. Both are valued at the same cost per unit as the good output, and both finally go to Costing Profit and Loss Account. So one bad day or one lucky day does not disturb the cost of good units.
The formula is simple. Total cost minus scrap value of normal loss, divided by input units minus normal loss units. In our example, fifty thousand minus five hundred, divided by nine hundred, gives fifty five rupees per unit.
Next, work in progress. If two thousand units are half done, they equal one thousand complete units. That is equivalent production. Materials are usually one hundred percent complete, conversion cost only partly.
Two methods. FIFO finishes opening stock first and uses only current period cost. Weighted average mixes opening cost with current cost.
Memory trick for the sequence: Physical, Equivalent, Total, Per unit, Assign. Say it as P E T P A, like a pet that pays.
UGC loves to ask the order of steps. Physical flow first, then equivalent units, then total costs, cost per equivalent unit, and assigning costs last. The process account itself is prepared at the very end. Trap: normal loss has no cost, only scrap value.`,
  hi: `Process costing उस factory की costing है जो कभी रुकती नहीं। Dairy या sugar mill सोचिए। हज़ारों एक जैसे units process one से process two और फिर process three में जाते हैं। इसलिए हम हर process का cost एक period के लिए जमा करते हैं और output से divide करते हैं।
अब exam का favourite हिस्सा, losses. कुछ loss expected होता है। दूध से paneer बनता है और whey निकल जाता है। यह expected loss normal loss है। इसे कोई cost नहीं मिलता। सिर्फ़ इसकी scrap value process account में credit होती है, और good units इसका cost उठाते हैं।
अगर expected से ज़्यादा loss हो, तो extra हिस्सा abnormal loss है। अगर expected से कम loss हो, तो फ़र्क abnormal gain है। दोनों को good output के same cost per unit पर value करते हैं, और दोनों आख़िर में Costing Profit and Loss Account में जाते हैं। यानी एक खराब दिन या एक lucky दिन good units का cost नहीं बिगाड़ता।
Formula आसान है। Total cost minus normal loss की scrap value, divided by input units minus normal loss units. हमारे example में पचास हज़ार minus पाँच सौ, बटा नौ सौ, यानी पचपन रुपये per unit.
अब work in progress. अगर दो हज़ार units आधे बने हैं, तो वे एक हज़ार complete units के बराबर हैं। यही equivalent production है। Materials आमतौर पर सौ percent complete होते हैं, conversion cost थोड़ा ही।
दो methods. FIFO पहले opening stock पूरा करता है और सिर्फ़ current period का cost लेता है। Weighted average opening cost को current cost के साथ मिला देता है।
Sequence की trick: Physical, Equivalent, Total, Per unit, Assign. P E T P A, यानी pet जो pay करता है।
UGC steps का order पूछता है। पहले physical flow, फिर equivalent units, फिर total costs, फिर cost per equivalent unit, और आख़िर में costs assign करना। Process account सबसे आख़िर में बनता है। Trap: normal loss का कोई cost नहीं होता, सिर्फ़ scrap value.`
});

NEW('p2u2', { h: 'Activity-based costing (ABC): steps, cost drivers, worked example and limitations', hy: 1, html: `
<p><b>ABC</b> assigns overheads to products on the basis of the <b>activities</b> they consume, instead of one blanket rate on labour or machine hours. Developed and popularised by <b>Robin Cooper and Robert Kaplan</b> (Harvard, 1980s). Logic: <i>products consume activities; activities consume resources.</i></p>
<div class="flow"><div>Identify activities<small>set-up, ordering, inspection</small></div><div>Cost pools<small>collect overhead per activity</small></div><div>Cost drivers<small>what causes the cost</small></div><div>Driver rate<small>pool cost ÷ driver volume</small></div><div>Charge products<small>rate × drivers used</small></div></div>
<p class="small">Implementation steps as framed in a PYQ (Jun 2024): process specification → identify main activities → identify non-value-adding activities and cost pools → select activity cost drivers and trace costs → staff training and review follow-up.</p>
<table>
<tr><th>Activity level</th><th>Varies with</th><th>Example cost / driver</th></tr>
<tr><td>Unit level</td><td>Each unit made</td><td>Direct material, direct labour, machine power / machine hours</td></tr>
<tr><td>Batch level</td><td>Each batch</td><td>Set-ups, material handling, purchase orders / number of set-ups, orders</td></tr>
<tr><td>Product (sustaining) level</td><td>Each product line</td><td>Product design, patents, trademarks, engineering changes</td></tr>
<tr><td>Facility level</td><td>The plant as a whole</td><td>Plant depreciation, rent, factory manager's salary, maintenance</td></tr>
</table>
<div class="box ex"><b>Worked example: ABC vs traditional absorption</b>
<p>Product A: 10,000 units, simple, long runs. Product B: 2,000 units, complex, many small batches. Overheads ₹3,00,000.</p>
<table>
<tr><th>Pool (₹)</th><th>Driver (A / B)</th><th>Rate</th></tr>
<tr><td>Set-ups 1,20,000</td><td>Set-ups 10 / 30</td><td>₹3,000 per set-up</td></tr>
<tr><td>Inspection 80,000</td><td>Inspections 20 / 60</td><td>₹1,000 per inspection</td></tr>
<tr><td>Machining 1,00,000</td><td>Machine hours 20,000 / 5,000</td><td>₹4 per hour</td></tr>
</table>
<p><b>ABC:</b> A = 30,000 + 20,000 + 80,000 = ₹1,30,000 → <b>₹13 per unit</b>. B = 90,000 + 60,000 + 20,000 = ₹1,70,000 → <b>₹85 per unit</b>.</p>
<p><b>Traditional</b> (one rate on machine hours = 3,00,000 ÷ 25,000 = ₹12 per hour): A = ₹2,40,000 → ₹24 per unit; B = ₹60,000 → ₹30 per unit.</p>
<p>The blanket rate <b>over-costs the high-volume simple product</b> and <b>under-costs the low-volume complex one</b> (cross-subsidisation). ABC corrects pricing and product-mix decisions.</p></div>
<div class="vs"><div><h4>Benefits</h4><p class="small">More accurate product cost; shows cost of complexity; identifies non-value-adding activities; helps pricing, product mix, outsourcing, customer profitability; base for activity-based management (ABM) and budgeting (ABB).</p></div><div><h4>Limitations</h4><p class="small">Costly and time-consuming to design, run and update; not all costs (facility level) can be traced to an activity, so some arbitrary allocation remains; choice of drivers is subjective; needs good IT and data; less useful where overheads are small or products similar.</p></div></div>
<div class="mini-grid">
<div><b>Transaction driver</b>Counts how often an activity occurs (number of set-ups, orders)</div>
<div><b>Duration driver</b>Time taken (set-up hours)</div>
<div><b>Intensity driver</b>Resources used each time, charged directly (special inspection)</div>
<div><b>Value-adding activity</b>One the customer is willing to pay for (machining)</div>
<div><b>Non-value-adding</b>Adds cost but no value (moving, waiting, rework, storing)</div>
<div><b>ABM</b>Using ABC information to manage and reduce activities</div>
</div>
<div class="box trap"><b>Traps</b><p>ABC is mainly about <b>overheads</b>, not direct costs. It is most useful when overheads are high and products diverse. "It involves various support activities" is a <b>feature</b>, not a limitation (PYQ Jun 2023). Matching: unit level – direct material & labour; batch – material handling/set-up; product – patents, trademarks; facility – plant depreciation & maintenance (PYQ Dec 2023).</p></div>
` }, {
  ex: [
    ["Wedding caterer's real cost", "A caterer charges every plate the same overhead. But a 50-plate party needs the same truck trip, set-up and tasting session as a 1,000-plate wedding. With ABC, the truck trip and set-up are charged per event, so the small party's per-plate cost is much higher. Now he knows why small orders were losing money."],
    ["Tailor with bridal and school uniforms", "A tailor stitches 500 school uniforms in one batch and 5 bridal lehengas, each needing fittings, design changes and hand checks. If overheads are shared on stitching hours, uniforms carry most of the cost. ABC uses fittings and design changes as drivers and shows that the lehengas are the costly ones."],
    ["Non-value activity at a ration shop", "At a ration shop, customers wait while the clerk searches for files. The waiting and searching add cost but no value. ABC labels such steps as non-value-adding, so the owner can remove them by keeping records on a tablet."]
  ],
  w: [
    ["Activity", "A task or group of tasks that uses resources, like set-up or inspection."],
    ["Cost pool", "A bucket in which all overhead of one activity is collected."],
    ["Cost driver", "The factor that causes an activity's cost to change, like number of set-ups."],
    ["Driver rate", "Cost of a pool divided by total units of its driver."],
    ["Blanket rate", "A single overhead rate used for the whole factory."],
    ["Cross-subsidisation", "One product bearing costs that really belong to another."],
    ["Batch-level cost", "A cost incurred once for each batch, whatever its size."],
    ["Facility-sustaining cost", "Cost of keeping the plant running as a whole, not linked to any product."],
    ["Activity-based management", "Using ABC data to cut or improve activities."]
  ],
  en: `Activity based costing answers one question. Who really caused this overhead?
Imagine a caterer. He serves a fifty plate birthday party and a thousand plate wedding. Both need one truck trip, one set up and one tasting. If he spreads these costs per plate, the wedding carries almost everything and the small party looks cheap. In truth the small party is expensive per plate. That hidden truth is what ABC brings out.
The logic in one line. Products consume activities, and activities consume resources.
Steps. First identify activities, like set ups, ordering, inspection. Second, collect cost of each activity in a cost pool. Third, find the cost driver, the thing that makes the cost go up, like the number of set ups. Fourth, divide pool cost by driver volume to get a rate. Fifth, charge each product by the drivers it actually used.
In our example the traditional method gave product A twenty four rupees and product B thirty rupees. ABC gave A thirteen and B eighty five. The simple high volume product was over costed, the complex low volume product was under costed. This is called cross subsidisation.
Learn the four levels. Unit level is direct material and labour. Batch level is set up and material handling. Product level is design, patents and trademarks. Facility level is plant depreciation and maintenance. Memory trick: U B P F, You Buy Pizza Fridays.
Cooper and Kaplan popularised ABC in the nineteen eighties.
Limitations. It is costly to set up and maintain. Some costs, especially facility level, still cannot be traced to an activity. Driver choice is subjective.
UGC trap. A question may list "it involves many support activities" as a limitation. That is just a feature of ABC, not a limitation. Another trap: ABC is about overheads, not direct costs.`,
  hi: `Activity based costing एक सवाल का जवाब देता है। यह overhead असल में किसकी वजह से आया?
एक caterer सोचिए। वह पचास plate की birthday party और हज़ार plate की शादी दोनों करता है। दोनों में एक truck trip, एक set up और एक tasting लगती है। अगर वह ये costs per plate फैला दे, तो शादी लगभग सब उठा लेती है और छोटी party सस्ती दिखती है। सच में छोटी party per plate महँगी है। यही छुपा सच ABC बाहर लाता है।
Logic एक line में। Products activities को consume करते हैं, और activities resources को consume करती हैं।
Steps. पहला, activities पहचानिए, जैसे set ups, ordering, inspection. दूसरा, हर activity का cost एक cost pool में जमा कीजिए। तीसरा, cost driver ढूँढिए, यानी वह चीज़ जिससे cost बढ़ता है, जैसे set ups की संख्या। चौथा, pool cost को driver volume से divide करके rate निकालिए। पाँचवाँ, हर product को उतने drivers के हिसाब से charge कीजिए जितने उसने use किए।
हमारे example में traditional method ने product A को चौबीस रुपये और B को तीस रुपये दिए। ABC ने A को तेरह और B को पचासी दिए। Simple high volume product over costed था, complex low volume product under costed. इसे cross subsidisation कहते हैं।
चार levels याद कीजिए। Unit level में direct material और labour. Batch level में set up और material handling. Product level में design, patents, trademarks. Facility level में plant depreciation और maintenance. Trick: U B P F, You Buy Pizza Fridays.
Cooper और Kaplan ने ABC को nineteen eighties में popular बनाया।
Limitations. इसे बनाना और चलाना महँगा है। कुछ costs, खासकर facility level, फिर भी किसी activity से trace नहीं होते। Driver चुनना subjective है।
UGC trap. Question में "it involves many support activities" को limitation बताया जा सकता है। वह सिर्फ़ ABC का feature है, limitation नहीं। दूसरा trap: ABC overheads के बारे में है, direct costs के बारे में नहीं।`
});

NEW('p2u2', { h: 'Target costing, life-cycle costing, kaizen costing, JIT and throughput accounting', hy: 1, html: `
<p>These are <b>strategic cost-management</b> tools, many from Japanese industry, that try to <b>reduce</b> cost rather than just record it.</p>
<table>
<tr><th>Technique</th><th>Core idea</th><th>When applied</th></tr>
<tr><td>Target costing</td><td>Start from the market price: <b>Target cost = Target selling price − Target profit</b>. Price-led, customer-driven; design is changed until cost fits.</td><td>Design / planning stage (before production)</td></tr>
<tr><td>Life-cycle costing</td><td>Track and manage <b>all costs over the whole life</b> of a product or asset: research, design, production, marketing, service, disposal.</td><td>From conception to withdrawal</td></tr>
<tr><td>Kaizen costing</td><td><b>Continuous, small, incremental</b> cost reduction (kaizen = "change for the better"); set kaizen cost-reduction targets each period.</td><td>Manufacturing stage (after launch)</td></tr>
<tr><td>Just-in-time (JIT)</td><td>Produce and buy <b>only when needed</b>, in the exact quantity; a <b>pull</b> system aiming at near-zero inventory.</td><td>Production & purchasing</td></tr>
<tr><td>Throughput accounting</td><td>Based on Goldratt's theory of constraints: maximise throughput (sales − direct material) through the bottleneck.</td><td>Short-run, capacity-constrained decisions</td></tr>
</table>

<h4>Target costing</h4>
<div class="flow"><div>Market research<small>price customers will pay</small></div><div>Target price<small>− target profit</small></div><div>Target cost<small>allowable cost</small></div><div>Estimate cost<small>current design</small></div><div>Close the cost gap<small>value engineering</small></div></div>
<div class="box ex"><b>Worked example</b><p>Competitors sell a mixer-grinder at ₹3,000. The company wants 20% margin on price. Target cost = 3,000 − 600 = <b>₹2,400</b>. Present design costs ₹2,700 → cost gap ₹300, to be removed by value engineering (fewer parts, cheaper but adequate material, simpler assembly) before launch.</p></div>
<p>Origin: Japanese automobile industry (Toyota is the usual example). Tools: value engineering/value analysis, functional analysis, cross-functional teams, supplier involvement.</p>

<h4>Life-cycle costing</h4>
<p>Product life cycle: development → introduction → growth → maturity → decline. A large share of life-cycle cost is <b>committed at the design stage</b>, even though it is <b>incurred</b> later — so cost is best controlled at design. Life-cycle costing compares total life cost with total life revenue, instead of judging a product year by year. For assets, it compares options on purchase + running + maintenance + disposal cost (whole-life cost).</p>

<h4>Kaizen costing</h4>
<div class="vs"><div><h4>Target costing</h4><p class="small">New products; design stage; big step-change in cost; driven by market price; uses value engineering.</p></div><div><h4>Kaizen costing</h4><p class="small">Existing products; production stage; small continuous reductions; driven by workers' suggestions (shop floor); popularised by Masaaki Imai.</p></div></div>

<h4>Just-in-time (JIT)</h4>
<div class="mini-grid">
<div><b>Pull system</b>Production starts only on actual demand, signalled by <b>kanban</b> (card)</div>
<div><b>Zero inventory goal</b>Inventory hides problems; reduce it to expose waste</div>
<div><b>Few, reliable suppliers</b>Frequent small deliveries, long-term contracts</div>
<div><b>Quick set-ups</b>Small batches become economical (SMED)</div>
<div><b>Total quality</b>Zero defects, workers can stop the line</div>
<div><b>Backflush costing</b>Simplified costing in JIT: costs are recorded at the end (on completion or sale) and "flushed back" to inventory, skipping detailed WIP records</div>
</div>
<p>JIT is part of the Toyota Production System (Taiichi Ohno) and of <b>lean</b> thinking (remove muda – waste: over-production, waiting, transport, over-processing, inventory, motion, defects).</p>
<div class="box trap"><b>Traps</b><p>Target costing works <b>backwards from price</b> (price − profit = cost), not cost + profit = price (that is cost-plus pricing). Target costing is at the <b>design</b> stage; kaizen at the <b>manufacturing</b> stage. JIT is a <b>pull</b>, not push, system. Life-cycle cost is mostly <b>committed</b> early, though <b>incurred</b> later.</p></div>
` }, {
  ex: [
    ["Target cost of a birthday cake", "A home baker sees that cakes in her area sell for ₹500 and she wants ₹100 profit. So her target cost is ₹400. Her current recipe costs ₹450, so she switches to a local cream brand and smaller boxes until the cost fits ₹400. She starts from the price, not from her cost."],
    ["Life-cycle cost of an AC", "AC brand A costs ₹35,000 and brand B ₹42,000. Over 10 years, A uses ₹1,20,000 of electricity and B (5-star) uses ₹80,000. Total life cost A = ₹1,55,000; B = ₹1,22,000. Looking only at the purchase price would mislead; life-cycle costing shows B is cheaper."],
    ["Kaizen and JIT at a dabbawala kitchen", "A tiffin kitchen saves 2 minutes a day by keeping spices in order of use, and a little gas by using lids – small daily improvements, that is kaizen. It buys vegetables every morning only for confirmed orders – that is JIT, so nothing rots in the fridge."]
  ],
  w: [
    ["Target cost", "Maximum cost allowed so that the product, sold at the market price, still earns the target profit."],
    ["Cost gap", "Difference between estimated cost and target cost."],
    ["Value engineering", "Redesigning a product to cut cost without reducing the functions customers value."],
    ["Life-cycle cost", "Total cost of a product or asset over its whole life, from design to disposal."],
    ["Committed cost", "Cost fixed by an earlier decision, which will be incurred later."],
    ["Kaizen", "Japanese word for continuous improvement in small steps."],
    ["Kanban", "A card or signal used in JIT to call for production or delivery."],
    ["Pull system", "Production triggered by customer demand, not by forecasts."],
    ["Backflush costing", "Simplified costing that records costs at the end and works backwards to inventory."],
    ["Throughput", "Sales revenue minus direct material cost, in theory of constraints."]
  ],
  en: `These modern techniques have one common idea. Don't just record cost, attack it.
Start with target costing. A home baker sees that cakes in her area sell for five hundred rupees. She wants one hundred rupees profit. So her cost must not cross four hundred. That is the target cost. Price minus profit equals cost. If her recipe costs four fifty, the gap of fifty must be removed by redesign. This redesign is called value engineering. Target costing happens at the design stage, before the product is launched, and it came from Japanese car makers like Toyota.
Next, life cycle costing. Think of buying an AC. The cheap AC costs less today, but its electricity bill over ten years may be much higher. Life cycle costing adds all costs over the whole life, from research and design to production, service and disposal. Important point: most of this cost is committed at the design stage, though it is spent later.
Kaizen costing is about small improvements every day after production starts. Kaizen means change for the better. Workers suggest small ideas, a few minutes here, a little material there. Masaaki Imai popularised the idea.
Memory trick: Target at the Table of designers, Kaizen at the Kitchen of the factory.
Just in time means buy and produce only when needed, in the exact quantity. It is a pull system, run by kanban cards, aiming at near zero inventory. It needs reliable suppliers, quick set ups and very high quality. Because there is little inventory, firms use backflush costing, which records costs at the end.
Throughput accounting, from Goldratt's theory of constraints, treats only direct material as variable and focuses on the bottleneck.
UGC traps. Target cost is price minus profit, not cost plus profit. Target costing is design stage, kaizen is manufacturing stage. JIT is pull, not push.`,
  hi: `इन modern techniques का एक common idea है। Cost को सिर्फ़ record मत कीजिए, उस पर attack कीजिए।
Target costing से शुरू करते हैं। एक home baker देखती है कि उसके area में cakes पाँच सौ रुपये में बिकते हैं। उसे सौ रुपये profit चाहिए। तो उसका cost चार सौ से ऊपर नहीं जाना चाहिए। यही target cost है। Price minus profit बराबर cost. अगर उसकी recipe चार सौ पचास की है, तो पचास का gap redesign से हटाना होगा। इस redesign को value engineering कहते हैं। Target costing design stage पर होती है, product launch से पहले, और यह Toyota जैसी Japanese car companies से आई।
अब life cycle costing. AC खरीदना सोचिए। सस्ता AC आज कम का है, लेकिन दस साल का बिजली bill बहुत ज़्यादा हो सकता है। Life cycle costing पूरे life के सारे costs जोड़ती है, research और design से लेकर production, service और disposal तक। Important point: इस cost का ज़्यादातर हिस्सा design stage पर ही committed हो जाता है, भले ही खर्च बाद में हो।
Kaizen costing production शुरू होने के बाद रोज़ के छोटे improvements के बारे में है। Kaizen का मतलब है change for the better. Workers छोटे ideas देते हैं, कहीं कुछ minutes, कहीं थोड़ा material. Masaaki Imai ने यह idea popular बनाया।
Trick: Target designers की Table पर, Kaizen factory की Kitchen में।
Just in time का मतलब है ज़रूरत होने पर ही, exact quantity में खरीदना और बनाना। यह pull system है, kanban cards से चलता है, और लगभग zero inventory चाहता है। इसके लिए reliable suppliers, quick set ups और बहुत high quality चाहिए। Inventory कम होने से firms backflush costing use करती हैं, जो costs आख़िर में record करती है।
Throughput accounting, Goldratt की theory of constraints से, सिर्फ़ direct material को variable मानती है और bottleneck पर focus करती है।
UGC traps. Target cost है price minus profit, cost plus profit नहीं। Target costing design stage, kaizen manufacturing stage. JIT pull है, push नहीं।`
});

NEW('p2u2', { h: 'Sales variances: price, volume, mix and quantity', hy: 0, html: `
<p>Sales variances explain why actual sales (or profit) differ from the budget. For <b>revenue</b>, actual more than budget is <b>favourable</b>. Two approaches: on <b>turnover</b> (sales value) and on <b>margin</b> (profit or contribution) — the margin approach uses standard profit per unit in place of the selling price in volume, mix and quantity variances.</p>
<table>
<tr><th>Variance (turnover basis)</th><th>Formula</th></tr>
<tr><td>Sales value variance</td><td>Actual sales − Budgeted sales</td></tr>
<tr><td>Sales price variance</td><td>AQ × (AP − BP)</td></tr>
<tr><td>Sales volume variance</td><td>BP × (AQ − BQ)</td></tr>
<tr><td>Sales mix variance</td><td>BP × (AQ − RSQ), RSQ = actual total quantity in budgeted mix</td></tr>
<tr><td>Sales quantity variance</td><td>BP × (RSQ − BQ)</td></tr>
</table>
<div class="formula">Value = Price + Volume &nbsp;·&nbsp; Volume = Mix + Quantity</div>
<div class="box ex"><b>Worked example: one product</b><p>Budget 1,000 units at ₹100 = ₹1,00,000. Actual 1,200 units at ₹95 = ₹1,14,000. Value 14,000 F; price 1,200 × (95 − 100) = 6,000 A; volume 100 × (1,200 − 1,000) = 20,000 F. Check: 20,000 F − 6,000 A = 14,000 F ✓.</p></div>
<div class="box ex"><b>Worked example: two products (mix and quantity)</b>
<table>
<tr><th>Product</th><th>Budget</th><th>Actual</th></tr>
<tr><td>X</td><td>600 @ ₹50 = 30,000</td><td>900 @ ₹48 = 43,200</td></tr>
<tr><td>Y</td><td>400 @ ₹100 = 40,000</td><td>300 @ ₹105 = 31,500</td></tr>
<tr><td>Total</td><td>1,000 units; 70,000</td><td>1,200 units; 74,700</td></tr>
</table>
<p>Value = 4,700 F. Price: X 900 × (−2) = 1,800 A; Y 300 × 5 = 1,500 F → <b>300 A</b>. Volume: X 50 × 300 = 15,000 F; Y 100 × (−100) = 10,000 A → <b>5,000 F</b>.</p>
<p>RSQ (1,200 in 60 : 40) = X 720, Y 480. Mix: X 50 × 180 = 9,000 F; Y 100 × (−180) = 18,000 A → <b>9,000 A</b> (more of the cheaper product). Quantity: X 50 × 120 = 6,000 F; Y 100 × 80 = 8,000 F → <b>14,000 F</b>. Mix + quantity = 5,000 F ✓.</p></div>
<div class="box trap"><b>Traps</b><p>For sales, the order is <b>Actual − Budget</b> (the reverse of cost variances). Price variance uses <b>actual</b> quantity; volume uses <b>budgeted</b> price. If price is cut and volume rises, you can be sure price variance is adverse and volume variance favourable, but you cannot say the total is adverse without numbers. Example (Dec 2023): price cut from ₹80 to ₹78 sold 1,000 more units → volume (activity) variance = 80 × 1,000 = ₹80,000 F; price variance needs total actual units, so ₹2,000 A is not a safe conclusion.</p></div>
` }, {
  ex: [
    ["Diwali sweets at a mithai shop", "A sweet shop budgets 100 kg of kaju katli at ₹1,000 per kg. During Diwali it sells 120 kg but gives a ₹50 discount, at ₹950. Price variance = 120 × 50 = ₹6,000 adverse; volume variance = 1,000 × 20 = ₹20,000 favourable. Net, the discount paid off: ₹14,000 favourable."],
    ["Mix at a juice centre", "A juice centre plans to sell 60% orange (₹50) and 40% mango shakes (₹100). On a cloudy week customers buy more orange and fewer mango shakes, though total glasses rise. The total looks fine, but the mix variance is adverse because the costlier item's share fell."]
  ],
  w: [
    ["Sales price variance", "Effect of selling at a price different from the budgeted price, on actual quantity."],
    ["Sales volume variance", "Effect of selling more or fewer units than budgeted, at budgeted price."],
    ["Sales mix variance", "Effect of selling products in a proportion different from the budgeted mix."],
    ["Sales quantity variance", "Effect of change in total quantity sold, keeping the budgeted mix."],
    ["Revised standard quantity", "Actual total quantity split in the budgeted mix ratio."],
    ["Margin approach", "Computing sales variances on profit or contribution per unit instead of price."],
    ["Favourable", "A variance that increases profit compared with the budget."]
  ],
  en: `Sales variances tell the sales manager a simple story. Did we earn more because of price, or because of volume, or because of the mix of products?
Take a sweet shop at Diwali. Budget was one hundred kilos of kaju katli at one thousand rupees a kilo. Actually the shop sold one hundred and twenty kilos at nine fifty. Price variance is actual quantity into the difference in price, one twenty into fifty, six thousand adverse. Volume variance is budgeted price into the difference in quantity, one thousand into twenty, twenty thousand favourable. Net fourteen thousand favourable. The discount worked.
Remember one difference from cost variances. For sales, we do actual minus budget, because more revenue is good. For costs, it is standard minus actual.
Now two products. Volume variance splits into mix and quantity. First find the revised standard quantity, which means actual total units in the budgeted ratio. Mix variance compares actual quantity with this revised quantity. Quantity variance compares revised quantity with budget. If customers shift towards the cheaper product, mix is adverse even when total units rise.
Memory trick: Price uses Actual quantity, Volume uses Budget price. P A, V B. Think of Papa and Very Busy.
There is also a margin approach, where you use standard profit or contribution per unit instead of price. The structure is the same.
UGC trap from December twenty twenty three. If price falls from eighty to seventy eight and the company sells one thousand units more, you can surely say price variance is adverse and volume variance is favourable, and the volume or activity variance is eighty into one thousand, eighty thousand favourable. But you cannot fix the price variance amount or say total is adverse, because total actual units are not given.`,
  hi: `Sales variances sales manager को एक simple कहानी बताते हैं। ज़्यादा कमाई price की वजह से हुई, volume की वजह से, या products के mix की वजह से?
Diwali पर एक मिठाई की दुकान लीजिए। Budget था सौ किलो काजू कतली, एक हज़ार रुपये किलो। असल में दुकान ने एक सौ बीस किलो नौ सौ पचास में बेची। Price variance है actual quantity into price का फ़र्क, एक सौ बीस into पचास, छह हज़ार adverse. Volume variance है budgeted price into quantity का फ़र्क, एक हज़ार into बीस, बीस हज़ार favourable. Net चौदह हज़ार favourable. Discount काम कर गया।
Cost variances से एक फ़र्क याद रखिए। Sales में actual minus budget करते हैं, क्योंकि ज़्यादा revenue अच्छा है। Costs में standard minus actual.
अब दो products. Volume variance mix और quantity में बँटता है। पहले revised standard quantity निकालिए, यानी actual total units को budgeted ratio में बाँटना। Mix variance actual quantity को इस revised quantity से compare करता है। Quantity variance revised quantity को budget से compare करता है। अगर customers सस्ते product की तरफ़ चले जाएँ, तो total units बढ़ने पर भी mix adverse होता है।
Trick: Price में Actual quantity, Volume में Budget price. P A, V B. Papa और Very Busy सोचिए।
एक margin approach भी है, जिसमें price की जगह standard profit या contribution per unit लेते हैं। Structure same रहता है।
December twenty twenty three का UGC trap. अगर price अस्सी से अठहत्तर हो जाए और company एक हज़ार units ज़्यादा बेचे, तो पक्का कह सकते हैं कि price variance adverse है, volume variance favourable है, और volume या activity variance अस्सी into एक हज़ार, अस्सी हज़ार favourable है। लेकिन price variance की amount या total adverse है, यह नहीं कह सकते, क्योंकि total actual units नहीं दिए गए।`
});

NEW('p2u2', { h: 'Consolidated financial statements: cost of control, NCI, pre and post-acquisition profits, unrealised profit', hy: 1, html: `
<p><b>Holding company</b> (Companies Act 2013, Sec 2(46)) – a company of which another is a subsidiary. <b>Subsidiary</b> (Sec 2(87)) – a company in which the holding company <b>controls the composition of the Board</b> or <b>exercises or controls more than one-half of the total voting power</b> (alone or with its subsidiaries). Sec 129(3): a company with subsidiaries, associates or JVs must prepare <b>consolidated financial statements</b> in addition to its own, with a statement of salient features in <b>Form AOC-1</b>.</p>
<table>
<tr><th>Standard</th><th>Covers</th></tr>
<tr><td>Ind AS 110</td><td>Consolidated FS; definition of control</td></tr>
<tr><td>Ind AS 103</td><td>Business combinations – acquisition method, goodwill, bargain purchase</td></tr>
<tr><td>Ind AS 27 / 28</td><td>Separate FS / associates & JVs (equity method)</td></tr>
<tr><td>AS 21 (non-Ind AS companies)</td><td>Consolidated FS under the older AS framework</td></tr>
</table>
<div class="box tip"><b>Control under Ind AS 110 – three elements together</b><p>(1) <b>Power</b> over the investee (rights to direct relevant activities), (2) <b>exposure or rights to variable returns</b>, (3) <b>ability to use power to affect those returns</b>. Majority voting is the usual, not the only, route to control.</p></div>
<h4>Steps in consolidation</h4>
<div class="flow"><div>Split S's reserves & profits<small>pre (capital) vs post (revenue)</small></div><div>Cost of control<small>goodwill or capital reserve</small></div><div>NCI<small>outsiders' share of net assets</small></div><div>Eliminate intra-group<small>owings, sales, unrealised profit</small></div><div>Combine line by line<small>100% of S's assets & liabilities</small></div></div>
<div class="box ex"><b>Worked example</b>
<p>H Ltd bought 80% of S Ltd on 1 April 2025 for ₹2,00,000. On that date S had share capital ₹1,50,000 and reserves ₹50,000. S earned ₹40,000 profit in 2025-26. Consolidation at 31 March 2026.</p>
<table>
<tr><th>Item</th><th>Working</th><th>₹</th></tr>
<tr><td>Capital (pre-acquisition) profit</td><td>Reserves on acquisition 50,000: H 40,000; NCI 10,000</td><td>50,000</td></tr>
<tr><td>Revenue (post-acquisition) profit</td><td>40,000: H 32,000 → consolidated P&L; NCI 8,000</td><td>40,000</td></tr>
<tr><td>Cost of control (goodwill)</td><td>2,00,000 − (80% × 1,50,000 + 40,000) = 2,00,000 − 1,60,000</td><td><b>40,000</b></td></tr>
<tr><td>Non-controlling interest</td><td>20% × (1,50,000 + 50,000 + 40,000) = 30,000 + 10,000 + 8,000</td><td><b>48,000</b></td></tr>
</table>
<p>If the price paid were less than H's share of net assets on acquisition, the difference would be a <b>capital reserve</b> (bargain purchase).</p></div>
<div class="box ex"><b>Unrealised profit on intra-group stock</b><p>S sold goods to H for ₹30,000 at cost plus 25%; half are in H's closing stock. Profit in stock = 15,000 × 25 ÷ 125 = <b>₹3,000</b>. Eliminate it in full from consolidated inventory. Because the seller is the subsidiary (upstream), the reduction is shared: H 80% = ₹2,400 from consolidated profit, NCI 20% = ₹600. If H had sold to S (downstream), the whole ₹3,000 would reduce H's (group) profit.</p></div>
<div class="mini-grid">
<div><b>Mutual owings</b>Intra-group debtors/creditors, bills and loans cancelled against each other</div>
<div><b>Intra-group sales</b>Removed from both consolidated revenue and purchases</div>
<div><b>Revaluation on acquisition</b>Fair-value gain/loss on S's assets is a capital item; NCI gets its share</div>
<div><b>Goodwill</b>Ind AS 103: not amortised; tested for impairment annually (Ind AS 36)</div>
<div><b>Bargain purchase (Ind AS 103)</b>Gain recognised in OCI and accumulated in equity as capital reserve (or directly in capital reserve) – an Indian carve-out from IFRS 3, which takes it to profit or loss</div>
<div><b>NCI measurement</b>At fair value (full goodwill) or proportionate share of identifiable net assets</div>
</div>
<div class="box trap"><b>Traps</b><p>NCI (minority interest) is presented <b>within equity but separately from the equity of the parent's owners</b> – not as part of the parent shareholders' equity, and not as a liability (PYQ Dec 2025). Only the holding company's share of <b>post-acquisition</b> profit goes to consolidated P&L; pre-acquisition profit goes into cost of control. NCI shares in <b>both</b> pre- and post-acquisition profits. Consolidation adds <b>100%</b> of the subsidiary's assets and liabilities, not 80%. The Ind AS on consolidated FS is <b>Ind AS 110</b> (PYQ Jun 2025).</p></div>
` }, {
  ex: [
    ["Joint family business", "A father owns 80% of his son's shop and an uncle owns 20%. When the family shows its total wealth, it adds the whole shop's stock and cash, not just 80%, and then shows the uncle's 20% separately as an outside claim. That outside claim is the non-controlling interest."],
    ["Profit before joining is not yours", "You buy 80% of a friend's cloud-kitchen that already has ₹50,000 saved profit. That old profit was earned before you came, so it is part of what you paid for (capital profit), not your income. Only profit earned after you bought in is your revenue profit."],
    ["Selling to your own family", "A subsidiary sells sarees to the holding company at a 25% mark-up and half are still unsold. For the group, selling to itself is like moving money from one pocket to another – no real profit until an outsider buys. So the profit in the unsold sarees is removed."]
  ],
  w: [
    ["Holding company", "A company that controls another company, called its subsidiary."],
    ["Control", "Power over the investee, exposure to variable returns and ability to use power to affect them."],
    ["Non-controlling interest", "Share of a subsidiary's equity not owned by the parent; earlier called minority interest."],
    ["Cost of control", "Difference between price paid and parent's share of subsidiary's net assets at acquisition; goodwill if positive."],
    ["Capital profit", "Subsidiary's profit or reserve existing on the date of acquisition (pre-acquisition)."],
    ["Revenue profit", "Subsidiary's profit earned after the date of acquisition (post-acquisition)."],
    ["Unrealised profit", "Profit on intra-group sales still sitting in the group's closing stock."],
    ["Upstream sale", "Sale from subsidiary to parent."],
    ["Bargain purchase", "Acquisition at a price below the fair value of net assets acquired."],
    ["AOC-1", "Form attached to the FS showing salient features of subsidiaries, associates and JVs."]
  ],
  en: `Consolidation means showing a group as if it were one company. Think of a joint family. The father owns eighty percent of his son's shop and an uncle owns twenty percent. When the family lists its wealth, it adds the whole shop, every rupee of stock and cash, and then shows the uncle's share separately. That separate share is the non controlling interest, earlier called minority interest.
Control comes first. Under Ind AS one ten, control needs three things together: power over the company, exposure to variable returns, and ability to use that power to affect returns. Under the Companies Act, a subsidiary is one where the holding company controls the board or more than half the voting power.
Now the working. Split the subsidiary's profits into two buckets. Profits that existed on the date of purchase are capital profits. They belong to what you paid for. Profits earned after purchase are revenue profits.
Cost of control is the price paid minus your share of the subsidiary's capital and capital profits. In our example, two lakh minus one lakh sixty thousand gives goodwill of forty thousand. If you paid less, the difference is capital reserve.
Non controlling interest is the outsiders' share of everything: capital, pre profits and post profits. Twenty percent of two lakh forty thousand is forty eight thousand.
Then remove intra group items. Mutual debts cancel. Intra group sales go out. Profit on goods still in stock is unrealised, because the group sold to itself.
Memory trick: Pre goes to Price, Post goes to Profit. Pre acquisition profit sits in cost of control, post acquisition profit goes to consolidated profit and loss.
UGC trap. Non controlling interest is shown within equity, but separately from the parent's shareholders' equity. It is not a liability, and it is not part of the parent's equity. And remember, one hundred percent of the subsidiary's assets are added, not just eighty.`,
  hi: `Consolidation का मतलब है पूरे group को एक company की तरह दिखाना। एक joint family सोचिए। पिता के पास बेटे की दुकान का अस्सी percent है और चाचा के पास बीस percent. जब family अपनी wealth लिखती है, तो पूरी दुकान जोड़ती है, stock और cash का हर रुपया, और फिर चाचा का हिस्सा अलग दिखाती है। वही अलग हिस्सा non controlling interest है, जिसे पहले minority interest कहते थे।
पहले control. Ind AS one ten में control के लिए तीन चीज़ें साथ चाहिए: company पर power, variable returns का exposure, और उस power से returns को affect करने की ability. Companies Act में subsidiary वह है जिसमें holding company board को control करे या आधे से ज़्यादा voting power रखे।
अब working. Subsidiary के profits को दो buckets में बाँटिए। खरीद की तारीख़ पर जो profits पहले से थे, वे capital profits हैं। वे उस चीज़ का हिस्सा हैं जिसकी आपने कीमत दी। खरीद के बाद कमाए profits revenue profits हैं।
Cost of control है paid price minus subsidiary के capital और capital profits में आपका share. हमारे example में दो लाख minus एक लाख साठ हज़ार, यानी goodwill चालीस हज़ार। अगर कम दिया होता, तो फ़र्क capital reserve होता।
Non controlling interest बाहर वालों का हर चीज़ में share है: capital, pre profits और post profits. दो लाख चालीस हज़ार का बीस percent, यानी अड़तालीस हज़ार।
फिर intra group items हटाइए। आपसी debts cancel. Intra group sales बाहर। जो माल अभी stock में है उस पर profit unrealised है, क्योंकि group ने खुद को ही बेचा।
Trick: Pre जाता है Price में, Post जाता है Profit में। Pre acquisition profit cost of control में, post acquisition profit consolidated profit and loss में।
UGC trap. Non controlling interest equity के अंदर दिखता है, लेकिन parent के shareholders की equity से अलग। यह liability नहीं है, और parent की equity का हिस्सा भी नहीं। और याद रखिए, subsidiary के सौ percent assets जुड़ते हैं, सिर्फ़ अस्सी नहीं।`
});

NEW('p2u2', { h: 'Funds flow statement and cash flow classification (Ind AS 7)', hy: 1, html: `
<p>In funds flow analysis, <b>fund = working capital</b> (current assets − current liabilities). The funds flow statement shows the <b>sources and applications of working capital</b> between two balance-sheet dates. It is a management tool (not required by any current standard); the cash flow statement under Ind AS 7 / AS 3 is the mandatory one.</p>
<div class="box tip"><b>Golden rule of flow</b><p>A flow of funds occurs only when a transaction affects <b>one current item and one non-current item</b>. Current ↔ current (e.g., cash collected from debtors) or non-current ↔ non-current (e.g., buying land by issuing shares) gives <b>no flow</b>.</p></div>
<table>
<tr><th>Transaction</th><th>Accounts</th><th>Flow?</th></tr>
<tr><td>Trade creditors paid by selling land</td><td>Non-current ↔ current</td><td>Yes</td></tr>
<tr><td>Furniture bought by issuing bills payable</td><td>Non-current ↔ current</td><td>Yes</td></tr>
<tr><td>Long-term loan repaid in cash</td><td>Non-current ↔ current</td><td>Yes</td></tr>
<tr><td>Cash collected from debtors</td><td>Current ↔ current</td><td>No</td></tr>
<tr><td>Bills payable paid in cash</td><td>Current ↔ current</td><td>No</td></tr>
<tr><td>Debentures converted into shares</td><td>Non-current ↔ non-current</td><td>No</td></tr>
</table>
<h4>Three parts</h4>
<div class="flow"><div>Schedule of changes in WC<small>CA & CL item-wise</small></div><div>Funds from operations<small>adjusted P&L</small></div><div>Funds flow statement<small>sources = applications</small></div></div>
<div class="mini-grid">
<div><b>Schedule of changes in WC</b>Increase in a current asset or decrease in a current liability → increase in WC; the reverse → decrease. Net change balances the funds flow statement.</div>
<div><b>Sources</b>Funds from operations, issue of shares/debentures, long-term loans raised, sale of fixed assets or long-term investments, non-trading receipts, decrease in WC</div>
<div><b>Applications</b>Funds lost in operations, redemption of preference shares/debentures, repayment of long-term loans, purchase of fixed assets, dividends and tax paid (when treated as non-current), increase in WC</div>
</div>
<div class="box ex"><b>Worked example: funds from operations</b>
<p>P&L balance rose from ₹80,000 to ₹1,20,000 (₹40,000). The year's debits include depreciation ₹30,000, goodwill written off ₹10,000, transfer to general reserve ₹20,000 and loss on sale of machine ₹5,000; credits include profit on sale of investments ₹8,000.</p>
<p>FFO = 40,000 + 30,000 + 10,000 + 20,000 + 5,000 − 8,000 = <b>₹97,000</b>. Add back non-fund and non-operating debits; deduct non-operating credits. The full sale price of the machine and investments appears separately as a source.</p></div>
<div class="vs"><div><h4>Funds flow statement</h4><p class="small">Based on working capital (accrual); explains change in WC; long-term financial planning; not mandatory; no opening/closing cash.</p></div><div><h4>Cash flow statement</h4><p class="small">Based on cash and cash equivalents; explains change in cash; short-term liquidity; mandatory (Ind AS 7 / AS 3); opening and closing cash shown; WC changes appear inside operating activities.</p></div></div>
<h4>Ind AS 7 classification (non-financial entity)</h4>
<table>
<tr><th>Item</th><th>Activity</th></tr>
<tr><td>Interest paid</td><td>Financing</td></tr>
<tr><td>Interest and dividend received</td><td>Investing</td></tr>
<tr><td>Dividend paid</td><td>Financing</td></tr>
<tr><td>Income tax paid</td><td>Operating (unless specifically linked to investing/financing)</td></tr>
<tr><td>Purchase/sale of PPE, investments</td><td>Investing</td></tr>
<tr><td>Issue/buy-back of shares, borrowings and repayment</td><td>Financing</td></tr>
</table>
<p class="small">For a financial enterprise (bank, NBFC), interest paid and interest/dividend received are operating. Ind AS 7 removes the choice IAS 7 allows for non-financial entities. Non-cash transactions (asset acquired by issue of shares, conversion of debt into equity) are left out of the statement and disclosed separately. Under Sec 2(40) of the Companies Act, financial statements include a cash flow statement, except for a One Person Company, small company and dormant company.</p>
<div class="box trap"><b>Traps</b><p>"Cash collected from debtors" and "bills payable paid in cash" are <b>not</b> flows of funds (both current). Transfer to reserve and depreciation are added back because they are <b>non-fund</b> items, not because they bring funds. Funds flow uses working capital; cash flow uses cash – a transaction can be a flow of funds but not of cash (furniture by bills payable). PYQ Jun 2024: flows = land sold to pay creditors, furniture by bills payable, long-term loan paid in cash.</p></div>
` }, {
  ex: [
    ["Pocket money and savings box", "Think of your wallet and drawer cash as 'current' and your fixed deposit as 'non-current'. Moving ₹500 from wallet to drawer changes nothing in your spending power – no flow. Breaking an FD to put ₹10,000 into the wallet increases spending power – that is a flow of funds."],
    ["Buying a sofa on a 3-month bill", "A shop owner buys a sofa for his shop and signs a bill payable in 3 months. No cash moved today, so there is no cash flow. But a non-current asset came in against a current liability, so working capital fell – a flow (application) of funds."],
    ["Depreciation is not cash going out", "A tempo owner writes ₹30,000 depreciation on his tempo. No rupee left his pocket that day; it only reduced his book profit. So when finding funds from operations, he adds the ₹30,000 back."]
  ],
  w: [
    ["Fund", "In funds flow analysis, net working capital: current assets minus current liabilities."],
    ["Flow of funds", "A change in working capital caused by a transaction between a current and a non-current item."],
    ["Funds from operations", "Working capital generated by normal trading, found by adjusting net profit for non-fund and non-operating items."],
    ["Non-fund item", "An item that affects profit but not working capital, such as depreciation or goodwill written off."],
    ["Schedule of changes in working capital", "Statement showing the change in each current asset and current liability between two dates."],
    ["Cash equivalents", "Short-term, highly liquid investments readily convertible to known cash, with insignificant risk of change in value."],
    ["Investing activities", "Buying and selling long-term assets and investments."],
    ["Financing activities", "Activities that change the size and composition of owners' capital and borrowings."]
  ],
  en: `Funds flow is about working capital, not cash. In this chapter the word fund simply means current assets minus current liabilities.
Here is the one rule you must remember. A flow happens only when one side is current and the other side is non current. Think of your wallet and the cash in your drawer as current, and your fixed deposit as non current. Moving five hundred rupees from wallet to drawer changes nothing. No flow. Breaking a fixed deposit and putting the money in your wallet increases your spending power. That is a flow.
So, paying creditors by selling land is a flow. Buying furniture by giving a bill payable is a flow, even though no cash moved. Repaying a long term loan in cash is a flow. But collecting cash from debtors is not, and paying a bill payable in cash is not, because both sides are current.
The funds flow statement has three parts. First, a schedule of changes in working capital, item by item. Second, funds from operations, which is net profit with non fund items added back, like depreciation, goodwill written off, transfer to reserve and loss on sale of assets, and non operating gains like profit on sale of investments deducted. Third, the statement itself, sources on one side, applications on the other.
Memory trick: Current with Current, no Current. Same type, no flow.
Then the cash flow statement under Ind AS seven. For a normal company, interest paid and dividend paid are financing. Interest and dividend received are investing. Tax paid is usually operating. For a bank, interest is operating. Non cash deals like buying an asset by issuing shares are kept out.
UGC trap. Depreciation is added back not because it gives money, but because it never took money out. And funds flow is not mandatory, cash flow is.`,
  hi: `Funds flow working capital के बारे में है, cash के बारे में नहीं। इस chapter में fund का मतलब है current assets minus current liabilities.
एक rule ज़रूर याद रखिए। Flow तभी होता है जब एक side current हो और दूसरी side non current. अपने wallet और drawer के cash को current मानिए, और fixed deposit को non current. Wallet से पाँच सौ रुपये drawer में रखने से कुछ नहीं बदलता। No flow. Fixed deposit तोड़कर पैसा wallet में डालने से आपकी spending power बढ़ती है। यह flow है।
तो creditors को land बेचकर pay करना flow है। Bill payable देकर furniture खरीदना flow है, भले ही cash नहीं गया। Long term loan cash में चुकाना flow है। लेकिन debtors से cash collect करना flow नहीं है, और bill payable cash में चुकाना भी नहीं, क्योंकि दोनों sides current हैं।
Funds flow statement के तीन parts हैं। पहला, working capital में changes का schedule, item by item. दूसरा, funds from operations, यानी net profit में non fund items वापस जोड़ना, जैसे depreciation, goodwill written off, transfer to reserve और assets की sale पर loss, और non operating gains जैसे investments की sale पर profit घटाना। तीसरा, statement खुद, एक तरफ़ sources और दूसरी तरफ़ applications.
Trick: Current with Current, no Current. Same type, no flow.
फिर Ind AS seven के अनुसार cash flow statement. Normal company के लिए interest paid और dividend paid financing हैं। Interest और dividend received investing हैं। Tax paid आमतौर पर operating है। Bank के लिए interest operating है। Non cash deals, जैसे shares issue करके asset खरीदना, statement से बाहर रहते हैं।
UGC trap. Depreciation इसलिए वापस नहीं जोड़ते कि उससे पैसा आता है, बल्कि इसलिए कि उसने कभी पैसा बाहर नहीं निकाला। और funds flow mandatory नहीं है, cash flow mandatory है।`
});

NEW('p2u2', { h: 'Vouching in practice, common frauds and the auditor\'s duties and liabilities', hy: 1, html: `
<p><b>Vouching</b> = examining the <b>documentary evidence</b> behind entries in the books to confirm that each transaction is genuine, authorised, correctly recorded, correctly classified and belongs to the period. It covers <b>all transactions</b> – revenue (P&L) as well as capital items – and is called the <b>backbone (essence) of auditing</b>. Existence, ownership, possession, valuation and freedom from charge of balance-sheet items are objectives of <b>verification</b>, not vouching.</p>
<div class="mini-grid">
<div><b>Voucher</b>Any documentary evidence: invoice, receipt, contract, minutes, bank statement, GRN</div>
<div><b>Primary voucher</b>Original document (supplier's invoice)</div>
<div><b>Collateral voucher</b>Secondary evidence when the original is not available (copy, confirmation)</div>
<div><b>External vs internal evidence</b>Evidence from independent outside sources is more reliable than evidence generated inside the entity (SA 500)</div>
</div>
<h4>What to check on a voucher</h4>
<p>Date and period; name of the entity (bills in the company's name); authorisation by a responsible official; amount in words and figures; nature of expense matches the account head; arithmetical accuracy; GST details on tax invoices; a revenue stamp on a cash receipt above ₹5,000 (Indian Stamp Act); voucher cancelled or marked "paid" to prevent reuse.</p>
<table>
<tr><th>Item</th><th>Key evidence to vouch</th></tr>
<tr><td>Cash sales</td><td>Cash memos/counterfoils, POS/billing software reports, daily cash summary, deposits in bank</td></tr>
<tr><td>Credit purchases</td><td>Purchase order, goods received note (GRN), supplier invoice, purchase register; cut-off at year end</td></tr>
<tr><td>Wages</td><td>Attendance/time records, wage sheets approved, payment through bank; watch for dummy (ghost) workers</td></tr>
<tr><td>Capital expenditure</td><td>Board/management approval, invoices, installation report, capital vs revenue classification</td></tr>
<tr><td>Receipts from debtors</td><td>Receipt counterfoils, bank statements, customers' confirmations (SA 505)</td></tr>
</table>
<p class="small">Income-tax checks often seen in vouching: cash payment above ₹10,000 in a day to one person is disallowed as an expense (Sec 40A(3); ₹35,000 for payments to transporters); receiving ₹2 lakh or more in cash in specified cases is prohibited (Sec 269ST). (Income-tax Act 1961, FY 2025-26.)</p>
<h4>Common frauds</h4>
<table>
<tr><th>Fraud</th><th>How it works</th><th>Detection / prevention</th></tr>
<tr><td>Teeming and lading (lapping)</td><td>Cash from debtor A is pocketed; A's account is credited later from debtor B's payment, and so on</td><td>Compare receipt dates with bank pay-in dates, debtor confirmations, rotation of duties, compulsory leave</td></tr>
<tr><td>Window dressing</td><td>Making the FS look better than reality: early sales recording, delayed expenses, inflating stock, short-term borrowing to show cash</td><td>Cut-off testing, subsequent events review (SA 560), analytical procedures</td></tr>
<tr><td>Secret reserves</td><td>Understating profit/assets (excess depreciation, undervalued stock) – the opposite of window dressing</td><td>Review of estimates and policies</td></tr>
<tr><td>Ghost workers / fictitious purchases</td><td>Payments to non-existent employees or suppliers</td><td>Payroll to HR records, supplier master checks, bank payments only</td></tr>
</table>
<div class="box tip"><b>SA 240 – auditor and fraud</b><p>Two types: <b>fraudulent financial reporting</b> and <b>misappropriation of assets</b>. Fraud triangle: incentive/pressure, opportunity, rationalisation. Primary responsibility to prevent and detect fraud is of <b>management and those charged with governance</b>; the auditor must keep <b>professional scepticism</b>, presume a risk of fraud in revenue recognition (rebuttable) and address management override of controls. Under Sec 143(12) the auditor reports suspected fraud by officers or employees of ₹1 crore or more to the Central Government; smaller amounts to the audit committee or Board.</p></div>
<h4>Auditor's liabilities (Companies Act 2013)</h4>
<div class="mini-grid">
<div><b>Civil – negligence</b>Liable to the company for loss caused by negligence or breach of duty; to third parties where they relied on a report the auditor knew they would use</div>
<div><b>Prospectus (Secs 35, 36)</b>As an expert whose report is included, liable for untrue statements</div>
<div><b>Sec 140(5)</b>Tribunal may order change of an auditor who acted fraudulently or abetted fraud; such auditor cannot be appointed by any company for five years</div>
<div><b>Sec 147</b>Fines, and imprisonment if the contravention is knowing or wilful with intent to deceive; refund of remuneration and damages</div>
<div><b>Sec 447</b>Punishment for fraud</div>
<div><b>NFRA (Sec 132)</b>Can investigate professional misconduct and impose penalties or debar auditors of specified companies</div>
</div>
<div class="box trap"><b>Traps</b><p>Vouching is <b>not</b> only about balance-sheet items (PYQ Dec 2025). Checking that assets are free from charge or mortgage is <b>verification</b>, not vouching (PYQ Jun 2026). Intangible assets have <b>no physical existence</b>. The auditor is a watchdog, not a bloodhound – but once suspicion arises, he must probe to the bottom.</p></div>
` }, {
  ex: [
    ["Teeming and lading at a coaching class", "A clerk at a coaching class pockets ₹5,000 fees paid by Rohan. Next week, when Priya pays, he credits her money to Rohan's account; later Amit's money covers Priya. The cycle continues. A surprise check comparing receipt dates with bank deposit dates, or making the clerk take leave, exposes it."],
    ["Vouching the society's expenses", "The housing society treasurer shows ₹18,000 spent on painting. The auditor asks for the committee resolution, the painter's bill in the society's name, and proof of bank payment. That checking of the paper trail is vouching."],
    ["Window dressing before a loan", "A trader wants a bank loan in April, so on 31 March he borrows ₹2 lakh from a relative for a week to show a fat bank balance and books April's sales in March. His balance sheet looks healthy only for one day. Cut-off tests and a look at early April entries reveal the trick."]
  ],
  w: [
    ["Vouching", "Checking entries in the books against supporting documents to prove they are genuine and correct."],
    ["Collateral voucher", "Secondary evidence used when the original document is not available."],
    ["Goods received note", "Document prepared when goods arrive, showing what was actually received."],
    ["Teeming and lading", "Fraud of covering cash stolen from one debtor with later receipts from other debtors; also called lapping."],
    ["Window dressing", "Making financial statements look better than the real position at the year end."],
    ["Secret reserve", "Hidden reserve created by understating assets or overstating liabilities."],
    ["Cut-off", "Recording transactions in the correct accounting period around the year end."],
    ["Professional scepticism", "A questioning mind and critical assessment of evidence."],
    ["Fraud triangle", "Pressure, opportunity and rationalisation, the three conditions that usually lead to fraud."],
    ["Ghost worker", "A fake employee on the payroll whose wages are pocketed by someone."]
  ],
  en: `Vouching is the auditor's habit of saying, show me the paper. Every entry in the books must have proof behind it. A bill, a receipt, a board approval, a bank statement. That is why vouching is called the backbone of auditing.
Think of a housing society. The treasurer says eighteen thousand rupees went on painting. The auditor asks three things. Was it approved by the committee? Is the painter's bill in the society's name? Was it paid through the bank? That is vouching in one picture.
Vouching covers all transactions, profit and loss items as well as capital items. It is not limited to the balance sheet. Checking existence, ownership and that an asset is free from mortgage is verification, which is a different job.
While vouching, check the date, the name on the bill, authorisation, amount in words and figures, the correct account head and the period. A cash receipt above five thousand rupees needs a revenue stamp. And under income tax, a cash payment above ten thousand rupees in a day to one person is disallowed.
Now frauds. Teeming and lading is the clerk's merry go round. He pockets one student's fees, then covers it with the next student's fees, and so on. You catch it by comparing receipt dates with bank deposit dates, by asking debtors to confirm, and by forcing the clerk to take leave.
Window dressing is making the year end look prettier than reality. Secret reserve is the opposite, hiding profit.
Memory trick: Teeming is Taking, Lading is Laying over.
SA two forty says the main duty to prevent fraud lies with management. The auditor must stay sceptical. Fraud of one crore rupees or more by employees is reported to the Central Government under section one forty three twelve.
UGC trap. Vouching is not only about balance sheet items, and freedom from charge is verification, not vouching.`,
  hi: `Vouching auditor की आदत है यह कहने की, कागज़ दिखाइए। Books की हर entry के पीछे proof होना चाहिए। Bill, receipt, board approval, bank statement. इसीलिए vouching को backbone of auditing कहते हैं।
एक housing society सोचिए। Treasurer कहता है अठारह हज़ार रुपये painting पर खर्च हुए। Auditor तीन चीज़ें पूछता है। क्या committee ने approve किया? क्या painter का bill society के नाम पर है? क्या payment bank से हुआ? यही vouching है, एक तस्वीर में।
Vouching सारे transactions cover करता है, profit and loss items भी और capital items भी। यह सिर्फ़ balance sheet तक सीमित नहीं है। Existence, ownership और asset पर mortgage न होना check करना verification है, जो अलग काम है।
Vouching में date, bill पर नाम, authorisation, amount words और figures में, सही account head और period check कीजिए। पाँच हज़ार रुपये से ऊपर की cash receipt पर revenue stamp चाहिए। और income tax में, एक दिन में एक person को दस हज़ार रुपये से ज़्यादा का cash payment disallow होता है।
अब frauds. Teeming and lading clerk का चक्कर है। वह एक student की fees जेब में डालता है, फिर अगले student की fees से उसे cover करता है, और ऐसे चलता रहता है। इसे पकड़ते हैं receipt dates को bank deposit dates से मिलाकर, debtors से confirmation लेकर, और clerk को छुट्टी पर भेजकर।
Window dressing है year end को असलियत से सुंदर दिखाना। Secret reserve उल्टा है, profit छुपाना।
Trick: Teeming यानी Taking, Lading यानी Laying over.
SA two forty कहता है कि fraud रोकने की main duty management की है। Auditor को sceptical रहना है। Employees का एक crore रुपये या ज़्यादा का fraud section one forty three twelve में Central Government को report होता है।
UGC trap. Vouching सिर्फ़ balance sheet items के बारे में नहीं है, और charge से free होना verification है, vouching नहीं।`
});
