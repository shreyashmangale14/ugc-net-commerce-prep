/* add-ons for p1u7 Data Interpretation */
X('p1u7:0', {
  ex: [
    ['Salary hike (percentage change)', 'Your salary goes from ₹40,000 to ₹46,000. Change = 6,000. Percentage change = 6,000 / 40,000 × 100 = 15%. Always divide by the OLD value.'],
    ['Chai stall profit %', 'A chai stall spends ₹2,000 a day and earns ₹2,500. Profit = 500. Profit % = 500 / 2,000 × 100 = 25%. In UGC DI, profit % is on expenditure (cost), not on income, unless they say otherwise.'],
    ['Ratio of marks', 'Riya scores 72 and Aman 96. Ratio 72 : 96; HCF is 24, so it is 3 : 4.'],
    ['CAGR of a SIP', 'An investment grows from ₹10,000 to ₹14,400 in 2 years. CAGR = (14,400 / 10,000)^(1/2) − 1 = 1.2 − 1 = 20% per year, not 22% (which is the simple average of 44% over 2 years).']
  ],
  w: [
    ['Percentage', 'A part expressed out of 100.'],
    ['Percentage change', 'Change divided by the old (base) value, times 100.'],
    ['Base value', 'The value you compare against; the denominator.'],
    ['Ratio', 'Comparison of two quantities by division, written A : B.'],
    ['HCF', 'Highest common factor; used to simplify a ratio.'],
    ['Average (arithmetic mean)', 'Sum of values divided by the number of values.'],
    ['CAGR', 'Compound annual growth rate: the steady yearly rate that takes the start value to the end value.'],
    ['Profit percent', 'Profit as a percentage of cost or expenditure.']
  ],
  en: `Data interpretation in UGC is usually one set of five questions on a table or chart. The good news is that only a handful of formulas do all the work.
First, percentage of total. Part divided by total, times hundred. If 30 out of 120 students are from commerce, that is 25 percent.
Second, percentage change. New minus old, divided by old, times hundred. The magic word is old. Your salary went from forty thousand to forty six thousand. The change is six thousand, and six thousand divided by forty thousand is 15 percent. If you divide by the new value by mistake, you get a wrong answer that is usually sitting in the options as a trap.
Third, ratio. Just write A is to B and cut by the highest common factor. 72 is to 96 becomes 3 is to 4.
Fourth, average. Sum divided by count. In the December 2023 set, income in 2018 was 220.8 and in 2020 it was 252. The average is 236.4.
Fifth, CAGR, the compound annual growth rate. End by start, raise to one by n, minus one. Ten thousand becoming fourteen thousand four hundred in two years gives 1.44, its square root is 1.2, so CAGR is 20 percent, not 22.
Sixth, profit percent. In UGC sets, income minus expenditure, divided by expenditure. A chai stall spending two thousand and earning two thousand five hundred makes 25 percent profit.
Now the famous December 2023 question. Profit in 2018 was 28.8, profit in 2020 was 42. How much percent more? 42 minus 28.8 is 13.2. Divide by 28.8, the old value, and you get about 45.83 percent.
Memory trick: always ask, more than whom? The word after than is your base, your denominator. And read the unit, millions or lakhs, before you calculate. That one habit saves the most marks.`,
  hi: `UGC में data interpretation आमतौर पर एक table या chart पर पाँच questions का set होता है। अच्छी खबर यह है कि सिर्फ कुछ formulas सारा काम कर देते हैं।
पहला, percentage of total. Part divided by total, times hundred. अगर 120 में से 30 students commerce के हैं, तो 25 percent.
दूसरा, percentage change. New minus old, divided by old, times hundred. Magic word है old. आपकी salary चालीस हज़ार से छियालीस हज़ार हुई। Change छह हज़ार है, और छह हज़ार divided by चालीस हज़ार है 15 percent. अगर गलती से new से divide किया, तो गलत answer आएगा, और वो अक्सर options में trap बनकर बैठा होता है।
तीसरा, ratio. बस A is to B लिखिए और highest common factor से काटिए। 72 is to 96 बन जाता है 3 is to 4.
चौथा, average. Sum divided by count. December 2023 के set में 2018 की income 220.8 थी और 2020 की 252. Average है 236.4.
पाँचवाँ, CAGR, यानी compound annual growth rate. End by start, power one by n, minus one. दस हज़ार दो साल में चौदह हज़ार चार सौ बने तो 1.44 आता है, उसका square root 1.2 है, तो CAGR 20 percent है, 22 नहीं।
छठा, profit percent. UGC sets में income minus expenditure, divided by expenditure. चाय की दुकान दो हज़ार खर्च करके ढाई हज़ार कमाए, तो 25 percent profit.
अब December 2023 का famous question. 2018 में profit 28.8 था, 2020 में 42. कितने percent ज़्यादा? 42 minus 28.8 है 13.2. इसे 28.8 से divide कीजिए, यानी old value से, तो लगभग 45.83 percent आता है।
Trick: हमेशा पूछिए, किससे ज़्यादा? Than के बाद वाला word आपका base है, यानी denominator. और calculate करने से पहले unit पढ़िए, millions है या lakhs. यही एक आदत सबसे ज़्यादा marks बचाती है।`
});

X('p1u7:1', {
  ex: [
    ['Pie chart of a monthly budget', 'A family spends ₹50,000 a month and the pie shows rent as 72°. Rent = 72 / 360 × 50,000 = ₹10,000, which is 20% of the budget.'],
    ['Bar chart trap with axis', 'A bar chart of two mobile brands starts the y-axis at 900 instead of 0. Sales of 950 and 1,000 look like one bar is double the other, but the real difference is only about 5%. Always read the scale.'],
    ['Line graph of petrol prices', 'A line graph of petrol prices over 12 months: the steepest upward segment shows the month with the biggest rise. The slope, not the height, tells the rate of change.']
  ],
  w: [
    ['Table', 'Data arranged in rows and columns.'],
    ['Bar chart', 'Rectangles of equal width whose length shows the value; used for comparing categories.'],
    ['Line graph', 'Points joined by lines, usually over time, to show trends.'],
    ['Pie chart', 'A circle divided into sectors showing shares of a whole (360° = 100%).'],
    ['Sector angle', 'Angle of a pie slice = share × 360°.'],
    ['Axis scale', 'The units and starting point marked on the x and y axes.'],
    ['Slope', 'Steepness of a line; shows how fast the value changes.'],
    ['Mixed (combination) chart', 'Two kinds of charts or two data sets shown together.']
  ],
  en: `Every DI set comes in a dress. It may be a table, a bar chart, a line graph, a pie chart or a mix. Your first job is to read the dress before you do any sum.
A table is rows and columns. UGC often hides one value, so first calculate any missing cell, like a total or a balance, and write it next to the table. Then the five questions become quick.
A bar chart compares heights. But look at the axis. If the axis starts at 900 instead of zero, small differences look huge. Always read the numbers, not the picture.
A line graph shows a trend over time. The slope tells you the speed of change. The steepest rise means the biggest increase, but in absolute terms. For the biggest percentage increase, you still need to divide by the old value.
A pie chart shows shares of a whole. The whole circle is 360 degrees, which is 100 percent. So one percent is 3.6 degrees. If rent is 72 degrees, it is 20 percent. If the total budget is fifty thousand rupees, rent is ten thousand. Memory trick: degree divided by 3.6 gives percent, and percent times 3.6 gives degree.
A mixed chart combines two, for example a bar for income and a line for profit percent. Check the units of each. One may be in rupees, the other in percent.
Here is a smart habit. Before solving, spend thirty seconds noting the unit, the total, and the years. Most mistakes in DI are reading mistakes, not maths mistakes.
What does UGC ask? Which year shows the highest growth, what is the ratio between two values, how many items cross a limit, and what percent one value is of another. The trap is mixing up percentage increase and absolute increase. A jump from 10 to 20 is only 10 units, but it is 100 percent. A jump from 200 to 230 is 30 units, but only 15 percent.`,
  hi: `हर DI set किसी dress में आता है। Table हो सकती है, bar chart, line graph, pie chart या mix. आपका पहला काम है कोई भी sum करने से पहले dress को पढ़ना।
Table मतलब rows और columns. UGC अक्सर एक value छुपा देता है, तो पहले कोई भी missing cell calculate कीजिए, जैसे total या balance, और table के पास लिख दीजिए। फिर पाँचों questions जल्दी हो जाते हैं।
Bar chart heights compare करता है। पर axis देखिए। अगर axis zero की जगह 900 से शुरू हो, तो छोटे differences भी बड़े दिखते हैं। हमेशा numbers पढ़िए, picture नहीं।
Line graph समय के साथ trend दिखाता है। Slope बताता है change की speed. सबसे steep rise मतलब सबसे बड़ा increase, पर absolute terms में। सबसे बड़े percentage increase के लिए आपको फिर भी old value से divide करना होगा।
Pie chart whole के shares दिखाता है। पूरा circle 360 degrees है, यानी 100 percent. तो एक percent है 3.6 degrees. अगर rent 72 degrees है, तो वो 20 percent है। अगर total budget पचास हज़ार रुपये है, तो rent दस हज़ार। Trick: degree divided by 3.6 देता है percent, और percent times 3.6 देता है degree.
Mixed chart दो को जोड़ता है, जैसे income के लिए bar और profit percent के लिए line. हर एक की unit check कीजिए। एक rupees में हो सकता है, दूसरा percent में।
एक smart आदत डालिए। Solve करने से पहले तीस seconds में unit, total और years note कर लीजिए। DI की ज़्यादातर गलतियाँ पढ़ने की गलतियाँ होती हैं, maths की नहीं।
UGC क्या पूछता है? किस साल सबसे ज़्यादा growth, दो values का ratio, कितने items एक limit पार करते हैं, और एक value दूसरी का कितना percent है। Trap है percentage increase और absolute increase को mix करना। 10 से 20 का jump सिर्फ 10 units है, पर 100 percent है। 200 से 230 का jump 30 units है, पर सिर्फ 15 percent.`
});

/* ---------------- NEW SECTIONS ---------------- */

NEW('p1u7', { h: 'Data: sources, acquisition, classification and levels of measurement', hy: 1, html: `
<p><b>Data</b> are recorded facts or figures (singular: datum). Data become <b>information</b> when organised and given meaning; information used for decisions becomes <b>knowledge</b>.</p>
<div class="vs"><div><h4>Primary data</h4><p class="small">Collected first-hand by the investigator for the purpose at hand. Original, specific, reliable but costly and slow. E.g., your own survey of 200 kirana shops.</p></div><div><h4>Secondary data</h4><p class="small">Already collected by someone else and reused. Cheap and quick, but may not fit the purpose; check reliability, suitability and adequacy. E.g., Census, RBI bulletins, Economic Survey, NFHS, PLFS.</p></div></div>
<table><tr><th>Methods of acquiring primary data</th><th>Note</th></tr>
<tr><td>Direct personal investigation</td><td>Investigator meets respondents; small, intensive studies</td></tr>
<tr><td>Indirect oral investigation</td><td>Asking third parties (witnesses) who know the facts</td></tr>
<tr><td>Questionnaire (mailed / online)</td><td>Filled in by the respondent; cheap, wide reach, needs literate respondents, low response</td></tr>
<tr><td>Schedule (through enumerators)</td><td>Filled in by the enumerator face-to-face; used in Census</td></tr>
<tr><td>Local correspondents / observation / experiment</td><td>Reports from agents; watching behaviour; controlled tests</td></tr>
</table>
<p>Secondary sources may be <b>published</b> (government reports, journals, RBI, international bodies) or <b>unpublished</b> (internal records, theses). In India, the <b>National Statistical Office (NSO)</b> under MoSPI (formed in 2019 by merging CSO and NSSO) and the <b>Census</b> (decennial, under the Census Act, 1948) are key official sources.</p>
<div class="vs"><div><h4>Quantitative data</h4><p class="small">Numerical, measurable. <b>Discrete</b> (countable: number of children, 0, 1, 2) or <b>continuous</b> (any value in a range: height, weight, income).</p></div><div><h4>Qualitative (categorical) data</h4><p class="small">Attributes or qualities: gender, religion, colour, satisfaction level. Counted, not measured. Analysed by frequency, mode, themes.</p></div></div>
<table><tr><th>Classification basis</th><th>Groups data by</th><th>Example</th></tr>
<tr><td>Geographical (spatial)</td><td>Place</td><td>GST collection by state</td></tr>
<tr><td>Chronological (temporal)</td><td>Time</td><td>GDP by year (time series)</td></tr>
<tr><td>Qualitative</td><td>Attribute</td><td>Employees by gender</td></tr>
<tr><td>Quantitative</td><td>Class intervals of a variable</td><td>Workers by wage group 0–10k, 10–20k</td></tr>
</table>
<p><b>Levels of measurement</b> (S.S. Stevens, 1946) — remember <b>NOIR</b>:</p>
<table><tr><th>Level</th><th>Property</th><th>Example</th><th>Suitable average</th></tr>
<tr><td>Nominal</td><td>Names / labels only</td><td>Blood group, PIN code, jersey number</td><td>Mode</td></tr>
<tr><td>Ordinal</td><td>Order, but unequal gaps</td><td>Ranks, grades A/B/C, Likert scale</td><td>Median (and mode)</td></tr>
<tr><td>Interval</td><td>Equal gaps, no true zero</td><td>Temperature in °C, calendar year</td><td>Arithmetic mean</td></tr>
<tr><td>Ratio</td><td>Equal gaps + true zero</td><td>Income, weight, age, sales</td><td>All, incl. GM, ratios</td></tr>
</table>
<div class="box trap"><b>Traps</b><p>20°C is not "twice as hot" as 10°C (interval: no true zero). A PIN code is a number but nominal. Census uses a <b>schedule</b> (filled by enumerators), not a questionnaire. Parts of a table: table number, title, caption (column heads), stub (row heads), body, footnote, source note.</p></div>
<div class="box tip"><b>Other ways to label data</b><p>Cross-sectional (many units, one time), time series (one unit, many times), panel (many units over many times); structured vs unstructured; raw vs grouped.</p></div>
`}, {
  ex: [
    ['Primary vs secondary for a tea business', 'You want to open a chai stall near a college. Standing outside for a week and counting customers is primary data. Using the college\'s published student-strength report is secondary data. Both together give a better decision.'],
    ['Levels of measurement in a cricket team', 'Jersey numbers are nominal (just labels, number 18 is not "more" than 7). Batting order is ordinal. Temperature of the ground in °C is interval. Runs scored is ratio: 100 runs really is twice 50, and zero means no runs.'],
    ['Discrete vs continuous at home', 'The number of family members (4) is discrete, you cannot have 4.5 people. Your mother\'s weight (62.4 kg) is continuous, it can take any value in a range.'],
    ['Classification of a monthly electricity bill data', 'Units used month-wise is chronological; units by flat number in a society is geographical; flats by "AC / no AC" is qualitative; flats grouped as 0–100, 100–200 units is quantitative classification.']
  ],
  w: [
    ['Primary data', 'Data collected first-hand for the current purpose.'],
    ['Secondary data', 'Data already collected by someone else, reused.'],
    ['Schedule', 'A form filled in by the enumerator while asking the respondent.'],
    ['Questionnaire', 'A form filled in by the respondent himself.'],
    ['Discrete variable', 'Takes only separate, countable values.'],
    ['Continuous variable', 'Can take any value within a range.'],
    ['Nominal scale', 'Labels with no order.'],
    ['Ordinal scale', 'Ordered categories with unequal gaps.'],
    ['Interval scale', 'Equal gaps but no true zero.'],
    ['Ratio scale', 'Equal gaps and a true zero; ratios make sense.'],
    ['Stub and caption', 'Row headings and column headings of a table.']
  ],
  en: `Before we interpret data, we must know what data is and where it comes from. Data are raw facts and figures. When you arrange them and give them meaning, they become information.
There are two sources. Primary data is collected by you, first hand, for your own purpose. If you stand near a college for a week and count chai customers, that is primary data. It is fresh and exact, but costly and slow. Secondary data is already collected by someone else. The Census, RBI reports, the Economic Survey, all secondary. It is cheap and fast, but you must check if it suits your purpose.
How do we acquire primary data? Direct personal investigation, indirect oral investigation through witnesses, questionnaires, schedules, local correspondents and observation. Here is a favourite trap. A questionnaire is filled by the respondent. A schedule is filled by the enumerator. The Census uses schedules.
Next, two kinds of data. Quantitative is numbers you can measure, like income. It can be discrete, like the number of children, or continuous, like height. Qualitative is about qualities, like gender or satisfaction.
We also classify data four ways: by place, which is geographical, by time, which is chronological, by attribute, which is qualitative, and by class intervals, which is quantitative.
Now the levels of measurement, given by Stevens. Remember NOIR, like the French word for black. Nominal is just labels, like blood group or jersey number. Ordinal has order, like ranks. Interval has equal gaps but no true zero, like temperature in Celsius. Ratio has a true zero, like income or weight. For nominal, use mode. For ordinal, median. For interval and ratio, the mean.
UGC asks, which scale is a Likert scale, answer ordinal. Or why can we not say 20 degrees is twice as hot as 10 degrees, answer, interval scale has no true zero. And a PIN code may be a number, but it is nominal. Do not be fooled by digits.`,
  hi: `Data को interpret करने से पहले हमें पता होना चाहिए कि data क्या है और कहाँ से आता है। Data मतलब raw facts और figures. जब आप उन्हें arrange करके meaning देते हैं, तो वो information बन जाते हैं।
दो sources हैं। Primary data आप खुद, first hand, अपने purpose के लिए collect करते हैं। अगर आप एक हफ्ता college के पास खड़े होकर chai customers गिनें, तो वो primary data है। Fresh और exact, पर महंगा और slow. Secondary data पहले से किसी और ने collect किया है। Census, RBI reports, Economic Survey, सब secondary. Cheap और fast, पर check करना होगा कि आपके purpose के लिए suitable है या नहीं।
Primary data कैसे collect करते हैं? Direct personal investigation, witnesses से indirect oral investigation, questionnaires, schedules, local correspondents और observation. यहाँ एक favourite trap है। Questionnaire respondent खुद भरता है। Schedule enumerator भरता है। Census में schedules use होते हैं।
अब data के दो kinds. Quantitative यानी numbers जिन्हें measure कर सकें, जैसे income. यह discrete हो सकता है, जैसे बच्चों की संख्या, या continuous, जैसे height. Qualitative qualities के बारे में है, जैसे gender या satisfaction.
Data को चार तरह classify करते हैं: जगह से, यानी geographical, समय से, यानी chronological, attribute से, यानी qualitative, और class intervals से, यानी quantitative.
अब levels of measurement, जो Stevens ने दिए। NOIR याद रखिए। Nominal बस labels है, जैसे blood group या jersey number. Ordinal में order है, जैसे ranks. Interval में बराबर gaps हैं पर true zero नहीं, जैसे Celsius में temperature. Ratio में true zero है, जैसे income या weight. Nominal के लिए mode, ordinal के लिए median, interval और ratio के लिए mean.
UGC पूछता है Likert scale कौन सा scale है, जवाब ordinal. या क्यों नहीं कह सकते कि 20 degrees, 10 degrees से दुगना गरम है, जवाब, interval scale में true zero नहीं होता। और PIN code number दिखता है, पर nominal है। Digits देखकर धोखा मत खाइए।`
});

NEW('p1u7', { h: 'Graphical representation and mapping: which chart when', hy: 1, html: `
<table><tr><th>Chart</th><th>Best for</th><th>Key rule</th></tr>
<tr><td>Simple / multiple bar</td><td>Comparing discrete categories or a few years</td><td>Equal widths, gaps between bars; length ∝ value; start axis at 0</td></tr>
<tr><td>Sub-divided (stacked) / percentage bar</td><td>Total and its components</td><td>Percentage bar: every bar = 100%</td></tr>
<tr><td>Pie chart</td><td>Parts of ONE whole at one point in time</td><td>Angle = share × 360°; keep to about 5–7 slices</td></tr>
<tr><td>Line graph</td><td>Trend over time (time series)</td><td>Time on x-axis; slope = rate of change</td></tr>
<tr><td>Histogram</td><td>Frequency distribution of CONTINUOUS data</td><td>No gaps; AREA ∝ frequency (adjust for unequal class widths); locates mode</td></tr>
<tr><td>Frequency polygon</td><td>Comparing two distributions</td><td>Join mid-points of histogram tops</td></tr>
<tr><td>Ogive (cumulative frequency curve)</td><td>Median, quartiles, "how many below X"</td><td>Less-than and more-than ogives intersect at the median</td></tr>
<tr><td>Scatter diagram</td><td>Relationship / correlation between two variables</td><td>Upward pattern = positive correlation</td></tr>
<tr><td>Pictogram</td><td>Simple public communication</td><td>Each symbol = fixed quantity</td></tr>
</table>
<div class="vs"><div><h4>Bar chart</h4><p class="small">One dimension (length). Categories are separate, so bars have gaps. Width has no meaning.</p></div><div><h4>Histogram</h4><p class="small">Two dimensions (area). Classes are continuous, so bars touch. Width = class interval.</p></div></div>
<p><b>Mapping (thematic maps)</b> shows data that vary over space. Used with GIS (Geographic Information System) and remote sensing in planning and governance.</p>
<table><tr><th>Map</th><th>How it shows data</th><th>Example</th></tr>
<tr><td>Choropleth</td><td>Administrative areas shaded by value (darker = higher); best with rates/ratios</td><td>Literacy rate by state; district-wise sex ratio</td></tr>
<tr><td>Dot map</td><td>Each dot = a fixed number</td><td>1 dot = 10,000 people; distribution of population</td></tr>
<tr><td>Isopleth (isoline)</td><td>Lines joining equal values of a continuous phenomenon</td><td>Isotherms (temperature), isobars (pressure), isohyets (rainfall), contours (height)</td></tr>
<tr><td>Proportional symbol</td><td>Circle/symbol size ∝ value at a point</td><td>Population of cities</td></tr>
<tr><td>Flow map</td><td>Arrows whose width ∝ volume of movement</td><td>Migration, trade routes, traffic</td></tr>
<tr><td>Cartogram</td><td>Area of regions distorted in proportion to the variable</td><td>States sized by number of voters</td></tr>
</table>
<div class="box trick"><b>Pick-the-chart in one line</b><p>Compare → bar; Composition → pie / stacked bar; Change over time → line; Distribution → histogram; Relationship → scatter; Place → map (rates → choropleth, counts → dots, continuous surface → isolines).</p></div>
<div class="box trap"><b>Traps</b><p>A pie cannot show change over time well. Shading a choropleth by raw totals misleads because big states look "high" just for their size; use rates. A truncated y-axis exaggerates differences. Histogram bars for unequal classes must use frequency density (frequency ÷ class width).</p></div>
`}, {
  ex: [
    ['Choosing a chart for a kirana shop', 'To compare this month\'s sales of rice, dal, oil and sugar, use a bar chart. To show what share each item has in total sales, use a pie chart. To show daily sales over the month, use a line graph.'],
    ['Histogram of class marks', 'Marks of 60 students grouped as 0–10, 10–20 … 90–100 are continuous classes, so draw a histogram with touching bars. The tallest bar shows the modal class; an ogive of the same data gives the median.'],
    ['Choropleth on a weather app', 'News channels show a map of India with states coloured by COVID vaccination percentage or literacy rate: darker states have higher values. That is a choropleth map.'],
    ['Isohyets in the monsoon report', 'IMD maps join places with equal rainfall by lines called isohyets. Closely packed lines mean rainfall changes sharply over a short distance, like near the Western Ghats.']
  ],
  w: [
    ['Histogram', 'Adjacent bars for a continuous frequency distribution; area shows frequency.'],
    ['Frequency density', 'Frequency divided by class width; used for unequal class intervals.'],
    ['Ogive', 'Cumulative frequency curve; used to find median and quartiles.'],
    ['Frequency polygon', 'Line joining mid-points of the tops of histogram bars.'],
    ['Scatter diagram', 'Plot of paired values to show correlation.'],
    ['Choropleth map', 'Areas shaded or coloured according to the value of a variable.'],
    ['Isopleth', 'Map line joining places of equal value (isotherm, isobar, isohyet).'],
    ['Dot map', 'Map where each dot stands for a fixed quantity.'],
    ['Cartogram', 'Map where region size is changed to match a data value.'],
    ['GIS', 'Geographic Information System: software that stores, analyses and maps location data.']
  ],
  en: `Charts are like vehicles. A scooter, a truck and a train all move things, but each is best for a different job. Same with graphs.
If you want to compare separate categories, like sales of rice, dal and oil, use a bar chart. Bars have equal width and gaps in between, and only the length matters. If you want to show shares of one whole, like your monthly budget, use a pie chart. The full circle is 360 degrees. If you want a trend over time, like petrol prices month by month, use a line graph. If you want the spread of continuous data, like marks grouped in classes of ten, use a histogram. In a histogram the bars touch, and it is the area, not just the height, that shows frequency. If the classes are unequal, you plot frequency density, which is frequency divided by class width. To find the median from a graph, use an ogive. The less than and more than ogives cross exactly at the median. And to see a relationship between two variables, like advertising and sales, use a scatter diagram.
Memory trick: C C C D R P. Compare, bar. Composition, pie. Change, line. Distribution, histogram. Relationship, scatter. Place, map.
Now mapping. When data changes from place to place, we use thematic maps. A choropleth map shades each state or district by its value, like literacy rate. It works best with rates, not raw totals. A dot map uses dots, each worth a fixed number, like one dot for ten thousand people. An isopleth joins places of equal value with lines. Isotherms for temperature, isobars for pressure, isohyets for rainfall. A flow map uses arrows of different widths for migration or trade. A cartogram stretches the size of regions according to the data.
UGC asks, which graph is used for continuous frequency distribution, answer histogram. Which graph gives the median, answer ogive. A map showing literacy by state with shades, answer choropleth. The trap is bar versus histogram. Bars with gaps are for categories. Touching bars are for continuous classes.`,
  hi: `Charts गाड़ियों की तरह हैं। Scooter, truck और train तीनों सामान ले जाते हैं, पर हर एक अलग काम के लिए best है। Graphs के साथ भी ऐसा ही है।
अगर अलग अलग categories compare करनी हैं, जैसे चावल, दाल और तेल की sales, तो bar chart. Bars की width बराबर होती है, बीच में gaps होते हैं, और सिर्फ length मायने रखती है। अगर एक whole के shares दिखाने हैं, जैसे monthly budget, तो pie chart. पूरा circle 360 degrees है। अगर समय के साथ trend दिखाना है, जैसे हर महीने petrol price, तो line graph. अगर continuous data का spread दिखाना है, जैसे दस दस के classes में marks, तो histogram. Histogram में bars आपस में touch करते हैं, और frequency area दिखाता है, सिर्फ height नहीं। अगर classes unequal हैं, तो frequency density plot करते हैं, यानी frequency divided by class width. Graph से median निकालना है तो ogive. Less than और more than ogives ठीक median पर cross करते हैं। और दो variables का relationship देखना है, जैसे advertising और sales, तो scatter diagram.
Trick: C C C D R P. Compare, bar. Composition, pie. Change, line. Distribution, histogram. Relationship, scatter. Place, map.
अब mapping. जब data जगह के साथ बदलता है, तो thematic maps use करते हैं। Choropleth map हर state या district को उसकी value से shade करता है, जैसे literacy rate. यह rates के साथ best काम करता है, raw totals के साथ नहीं। Dot map में dots होते हैं, हर dot की fixed value, जैसे एक dot दस हज़ार लोग। Isopleth बराबर value वाली जगहों को lines से जोड़ता है। Temperature के लिए isotherms, pressure के लिए isobars, rainfall के लिए isohyets. Flow map migration या trade के लिए अलग width के arrows use करता है। Cartogram data के हिसाब से regions का size खींच देता है।
UGC पूछता है, continuous frequency distribution के लिए कौन सा graph, जवाब histogram. Median कौन सा graph देता है, जवाब ogive. States को shades से literacy दिखाने वाला map, जवाब choropleth. Trap है bar और histogram. Gaps वाले bars categories के लिए। Touching bars continuous classes के लिए।`
});

NEW('p1u7', { h: 'Data and governance: open data, Aadhaar-DBT and the DPDP Act, 2023', hy: 1, html: `
<p><b>Data-driven governance</b> means using data to design policy, target beneficiaries, deliver services and measure outcomes. It needs both <b>openness</b> (sharing non-personal public data) and <b>protection</b> (safeguarding personal data).</p>
<div class="flow"><div>Collect<small>Census, surveys, admin records</small></div><div>Integrate<small>IDs, databases</small></div><div>Analyse<small>dashboards, GIS</small></div><div>Deliver<small>DBT, e-services</small></div><div>Monitor<small>outcomes, audits</small></div></div>
<table><tr><th>Initiative</th><th>Key facts</th></tr>
<tr><td>National Data Sharing and Accessibility Policy (NDSAP), 2012</td><td>Government's non-sensitive data to be shared proactively in open formats</td></tr>
<tr><td>Open Government Data (OGD) Platform — <b>data.gov.in</b></td><td>Launched under NDSAP (2012); run by NIC under MeitY; datasets, APIs and visualisations from ministries, states and departments</td></tr>
<tr><td>Aadhaar (UIDAI)</td><td>12-digit unique identity based on biometric + demographic data; statutory backing by the Aadhaar Act, 2016; upheld with limits by the Supreme Court in 2018 (Puttaswamy, Aadhaar case)</td></tr>
<tr><td>Direct Benefit Transfer (DBT)</td><td>Started 1 January 2013; subsidies and benefits paid directly into beneficiaries' bank accounts (e.g., PAHAL for LPG); cuts leakages and ghost beneficiaries</td></tr>
<tr><td>JAM trinity</td><td>Jan Dhan (bank account) + Aadhaar (identity) + Mobile (communication) = the rails of DBT</td></tr>
<tr><td>National Statistical Office (MoSPI) / Census</td><td>Official surveys (PLFS, consumption surveys) and the decennial Census under the Census Act, 1948</td></tr>
</table>
<div class="box tip"><b>Right to privacy</b><p>In <i>K.S. Puttaswamy v. Union of India</i> (2017), a nine-judge bench held privacy to be a fundamental right, part of Article 21. This led to a personal data protection law.</p></div>
<p><b>Digital Personal Data Protection (DPDP) Act, 2023</b> (assent: 11 August 2023)</p>
<div class="mini-grid"><div><b>Data Principal</b>the individual whose data it is (for a child, includes the parent)</div><div><b>Data Fiduciary</b>entity that decides purpose and means of processing</div><div><b>Data Processor</b>processes data on behalf of a fiduciary</div><div><b>Consent Manager</b>registered entity through which a principal gives / withdraws consent</div><div><b>Significant Data Fiduciary</b>notified on volume / sensitivity; extra duties (DPO, audit, DPIA)</div><div><b>Data Protection Board of India</b>adjudicates breaches; appeal to TDSAT</div></div>
<table><tr><th>Feature</th><th>Provision</th></tr>
<tr><td>Scope</td><td>Digital personal data in India (and data collected offline and later digitised); also outside India if offering goods/services to people in India</td></tr>
<tr><td>Consent</td><td>Free, specific, informed, unconditional, unambiguous, by clear affirmative action; can be withdrawn as easily as given. Certain "legitimate uses" do not need consent</td></tr>
<tr><td>Rights of Data Principal</td><td>Information about processing, correction and erasure, grievance redressal, nominate a person (on death/incapacity)</td></tr>
<tr><td>Duties of Data Principal</td><td>No false or frivolous complaints, no impersonation</td></tr>
<tr><td>Children (below 18)</td><td>Verifiable parental consent; no tracking, behavioural monitoring or targeted ads at children</td></tr>
<tr><td>Penalty</td><td>Up to ₹250 crore per instance (e.g., failure to take reasonable security safeguards)</td></tr>
</table>
<p class="small">Rules under the Act (DPDP Rules, 2025) were notified in November 2025 with phased implementation.</p>
<div class="box trap"><b>Traps</b><p>Open data = non-personal, aggregated public data; it is NOT the release of personal records. The DPDP Act covers <b>digital</b> personal data, not purely paper records that are never digitised. The adjudicating body is the <b>Data Protection Board</b>, not the RBI or CERT-In.</p></div>
`}, {
  ex: [
    ['DBT for an LPG cylinder', 'Your family buys an LPG cylinder at the market price, and within days the subsidy amount lands in the bank account linked with Aadhaar. No middleman handles the money, so leakage reduces. That is DBT working on the JAM trinity.'],
    ['Open data for a CA practice', 'You want to know district-wise GST registrations or rainfall data for an agri-business client. Instead of filing a request, you download the dataset from data.gov.in for free. That is open government data.'],
    ['DPDP and a shopping app', 'A shopping app asks for location and contacts. Under the DPDP Act it must tell you why, take your clear consent, and let you withdraw it as easily as you gave it. If the app leaks your data due to weak security, it can face a penalty up to ₹250 crore.'],
    ['Child\'s data in a school app', 'A school learning app for Class 6 students needs verifiable consent of a parent and cannot show targeted ads to the child. Children here means anyone below 18.']
  ],
  w: [
    ['Open Government Data', 'Non-personal public data released by the government in usable formats for anyone to use.'],
    ['NDSAP', 'National Data Sharing and Accessibility Policy, 2012, the basis of data.gov.in.'],
    ['DBT', 'Direct Benefit Transfer: paying benefits straight into the beneficiary\'s bank account.'],
    ['JAM trinity', 'Jan Dhan accounts, Aadhaar and Mobile phones used together for welfare delivery.'],
    ['Data Principal', 'The person to whom personal data relates.'],
    ['Data Fiduciary', 'The organisation that decides why and how personal data is processed.'],
    ['Consent Manager', 'A registered platform to give, manage and withdraw consent.'],
    ['Data Protection Board', 'The body that inquires into breaches and imposes penalties under the DPDP Act.'],
    ['Biometric', 'Physical identity data such as fingerprints and iris scans.'],
    ['Leakage', 'Benefit money lost to fake beneficiaries or middlemen.']
  ],
  en: `Data and governance means one simple thing. The government uses data to decide, to deliver and to check. Think of a big joint family. To run the house well, the head must know how many members there are, who needs what, and whether the money reached the right person. A country works the same way.
First, open data. In 2012 India adopted the National Data Sharing and Accessibility Policy, called NDSAP. Under it came the Open Government Data platform, data dot gov dot in, run by NIC under the IT ministry. Ministries and states upload non-personal datasets there. Anyone, a student, a researcher, a startup, can download them free. Remember, open data means non-personal, aggregated data, not your personal records.
Second, Aadhaar and DBT. Aadhaar is a 12-digit identity number issued by UIDAI, based on biometric and demographic data. The Aadhaar Act of 2016 gave it legal backing. Direct Benefit Transfer started on 1 January 2013. Money goes straight into the beneficiary's bank account, for example the LPG subsidy. The rails are the JAM trinity, Jan Dhan, Aadhaar and Mobile. The benefit is fewer ghost beneficiaries and less leakage.
Third, privacy. In 2017, in the Puttaswamy case, the Supreme Court said privacy is a fundamental right under Article 21. So India passed the Digital Personal Data Protection Act in 2023. Learn four characters. The Data Principal is you, the person. The Data Fiduciary is the company that decides why and how your data is used. The Data Processor works on its behalf. And the Data Protection Board of India hears complaints. Consent must be free, specific, informed and clear, and you can withdraw it as easily as you gave it. Children below 18 need parental consent and cannot be shown targeted ads. Penalties can go up to 250 crore rupees.
Memory trick: P F P B, Principal, Fiduciary, Processor, Board.
UGC may ask, which body adjudicates under the DPDP Act, answer, the Data Protection Board. Or what JAM stands for. The trap is thinking open data means releasing personal data. It never does.`,
  hi: `Data और governance का मतलब एक simple बात है। सरकार data से decide करती है, deliver करती है और check करती है। एक बड़े joint family की तरह सोचिए। घर अच्छे से चलाने के लिए मुखिया को पता होना चाहिए कि कितने members हैं, किसे क्या चाहिए, और पैसा सही व्यक्ति तक पहुँचा या नहीं। देश भी ऐसे ही चलता है।
पहला, open data. 2012 में India ने National Data Sharing and Accessibility Policy अपनाई, जिसे NDSAP कहते हैं। इसके तहत Open Government Data platform आया, data dot gov dot in, जिसे IT ministry के तहत NIC चलाता है। Ministries और states वहाँ non-personal datasets upload करते हैं। कोई भी, student, researcher, startup, इन्हें free download कर सकता है। याद रखिए, open data मतलब non-personal, aggregated data, आपके personal records नहीं।
दूसरा, Aadhaar और DBT. Aadhaar UIDAI का 12-digit identity number है, जो biometric और demographic data पर आधारित है। 2016 के Aadhaar Act ने इसे legal backing दी। Direct Benefit Transfer 1 January 2013 को शुरू हुआ। पैसा सीधे beneficiary के bank account में जाता है, जैसे LPG subsidy. इसकी rails हैं JAM trinity, यानी Jan Dhan, Aadhaar और Mobile. फायदा है कम ghost beneficiaries और कम leakage.
तीसरा, privacy. 2017 में Puttaswamy case में Supreme Court ने कहा कि privacy Article 21 के तहत fundamental right है। फिर India ने 2023 में Digital Personal Data Protection Act पास किया। चार characters सीखिए। Data Principal आप हैं, यानी person. Data Fiduciary वो company है जो decide करती है कि आपका data क्यों और कैसे use होगा। Data Processor उसकी तरफ से काम करता है। और Data Protection Board of India complaints सुनता है। Consent free, specific, informed और clear होनी चाहिए, और आप उसे उतनी ही आसानी से withdraw कर सकते हैं जितनी आसानी से दी थी। 18 साल से कम के बच्चों के लिए parental consent चाहिए और उन्हें targeted ads नहीं दिखाए जा सकते। Penalty 250 crore rupees तक जा सकती है।
Trick: P F P B, यानी Principal, Fiduciary, Processor, Board.
UGC पूछ सकता है, DPDP Act में कौन सी body adjudicate करती है, जवाब Data Protection Board. या JAM का full form. Trap यह सोचना है कि open data मतलब personal data release करना। ऐसा कभी नहीं होता।`
});

NEW('p1u7', { h: 'Worked DI set: step-by-step solution with shortcut tricks', hy: 1, html: `
<p><b>Practice table:</b> Sales (₹ lakh) of four stores of a retail chain.</p>
<table><tr><th>Store</th><th>2023</th><th>2024</th><th>Change</th></tr>
<tr><td>A</td><td>120</td><td>150</td><td>+30</td></tr>
<tr><td>B</td><td>80</td><td>100</td><td>+20</td></tr>
<tr><td>C</td><td>150</td><td>180</td><td>+30</td></tr>
<tr><td>D</td><td>50</td><td>70</td><td>+20</td></tr>
<tr><td><b>Total</b></td><td><b>400</b></td><td><b>500</b></td><td><b>+100</b></td></tr>
</table>
<div class="box ex"><b>Q1. Percentage growth of total sales from 2023 to 2024?</b><p>(500 − 400) / 400 × 100 = 100/400 × 100 = <b>25%</b>.</p></div>
<div class="box ex"><b>Q2. Which store had the highest and the lowest percentage growth?</b><p>A: 30/120 = 25%. B: 20/80 = 25%. C: 30/150 = 20%. D: 20/50 = 40%. Highest = <b>D (40%)</b>; lowest = <b>C (20%)</b>. Note: A and C had the same absolute rise (+30) but different % growth.</p></div>
<div class="box ex"><b>Q3. Central angle of Store C in a pie chart of 2024 sales?</b><p>Share = 180/500 = 36%. Angle = 36 × 3.6 = <b>129.6°</b>. (Check: A 108°, B 72°, C 129.6°, D 50.4° → total 360°.)</p></div>
<div class="box ex"><b>Q4. Ratio of A's 2023 sales to C's 2024 sales?</b><p>120 : 180 → divide by HCF 60 → <b>2 : 3</b>.</p></div>
<div class="box ex"><b>Q5. Average sales per store in 2024, and how many stores were above it?</b><p>500 / 4 = <b>125</b>. Above 125: A (150) and C (180) → <b>two stores</b>.</p></div>
<div class="box ex"><b>Q6. By what % are B's 2024 sales less than A's 2024 sales?</b><p>(150 − 100) / 150 × 100 = 50/150 = <b>33.33%</b>. (But A is 50/100 = 50% <i>more</i> than B: the base changes.)</p></div>
<div class="box ex"><b>Q7. D's share of total: by how much did it change?</b><p>2023: 50/400 = 12.5%. 2024: 70/500 = 14%. Rise = <b>1.5 percentage points</b>, which is a relative rise of 1.5/12.5 = <b>12%</b>.</p></div>
<div class="box ex"><b>Q8. If total sales grow 20% in 2025, what is the growth over 2023 and the CAGR?</b><p>2025 = 500 × 1.2 = 600. Growth over 2023 = (600 − 400)/400 = <b>50%</b>. Shortcut for successive changes: a + b + ab/100 = 25 + 20 + (25×20)/100 = 50% ✔. CAGR (2 years) = √(600/400) − 1 = √1.5 − 1 ≈ 1.2247 − 1 ≈ <b>22.47%</b>.</p></div>
<p><b>Shortcut tricks</b></p>
<table><tr><th>Fraction</th><th>%</th><th>Fraction</th><th>%</th></tr>
<tr><td>1/2</td><td>50</td><td>1/7</td><td>14.29</td></tr>
<tr><td>1/3</td><td>33.33</td><td>1/8</td><td>12.5</td></tr>
<tr><td>1/4</td><td>25</td><td>1/9</td><td>11.11</td></tr>
<tr><td>1/5</td><td>20</td><td>1/11</td><td>9.09</td></tr>
<tr><td>1/6</td><td>16.67</td><td>1/12</td><td>8.33</td></tr>
</table>
<div class="mini-grid"><div><b>x% more → ?% less</b>x / (100 + x) × 100 (50% more → 33.33% less)</div><div><b>x% less → ?% more</b>x / (100 − x) × 100 (20% less → 25% more)</div><div><b>Successive % change</b>a + b + ab/100 (use −b for a fall)</div><div><b>Pie</b>1% = 3.6°; degree ÷ 3.6 = %</div><div><b>Ratio of growth</b>New/Old: 1.25 means +25%; highest ratio = highest % growth</div><div><b>Approximate</b>round to nearest easy number, then pick the closest option</div></div>
<div class="box trap"><b>Traps</b><p>Percent vs percentage points (Q7). Absolute vs relative growth (Q2). "Less than" vs "more than" changes the base (Q6). CAGR is not the simple average of yearly growth (Q8: 22.47%, not 25%).</p></div>
`}, {
  ex: [
    ['Percentage points in a bank FD', 'An FD rate rises from 6% to 7.5%. The rise is 1.5 percentage points, but the relative rise is 1.5 / 6 × 100 = 25%. News reports often mix these two.'],
    ['Successive change in onion prices', 'Onion price rises 20% in October and then falls 10% in November. Net change = 20 − 10 + (20 × −10)/100 = 10 − 2 = +8%. So ₹50 per kg becomes ₹54 per kg (50 × 1.2 = 60, then 60 × 0.9 = 54).'],
    ['More vs less between siblings', 'Elder brother earns ₹60,000, younger ₹48,000. Elder earns 12,000/48,000 = 25% more; younger earns 12,000/60,000 = 20% less. Same gap, different base.']
  ],
  w: [
    ['Absolute change', 'The plain difference between new and old values (in units).'],
    ['Relative (percentage) change', 'Absolute change divided by the base value, times 100.'],
    ['Percentage point', 'The simple difference between two percentages.'],
    ['Central angle', 'Angle of a pie sector = percentage share × 3.6.'],
    ['Successive percentage change', 'Two changes applied one after another; net = a + b + ab/100.'],
    ['CAGR', 'Steady yearly growth rate: (End/Start)^(1/n) − 1.'],
    ['HCF', 'Highest common factor; divides both terms of a ratio.'],
    ['Approximation', 'Rounding numbers to make quick calculations and choosing the nearest option.']
  ],
  en: `Let us solve one complete DI set together, slowly, like in a coaching class. We have four stores, A, B, C and D. In 2023 their sales were 120, 80, 150 and 50 lakh rupees. In 2024 they were 150, 100, 180 and 70. First habit, find the totals. 400 in 2023, and 500 in 2024.
Question one. Growth of total sales. 500 minus 400 is 100. Divide by the old value, 400. That is 25 percent.
Question two. Which store grew the fastest? A grew by 30 on 120, that is 25 percent. B grew by 20 on 80, also 25 percent. C grew by 30 on 150, only 20 percent. D grew by 20 on 50, that is 40 percent. So D is the highest and C is the lowest. Notice the trap. A and C both grew by 30 lakh, but their percentage growth is different, because the base is different.
Question three. Pie chart angle for C in 2024. Share is 180 out of 500, which is 36 percent. Multiply by 3.6 and you get 129.6 degrees.
Question four. Ratio of A in 2023 to C in 2024. 120 is to 180, divide both by 60, and it is 2 is to 3.
Question five. Average per store in 2024 is 500 divided by 4, which is 125. Only A and C are above it, so two stores.
Question six. B is what percent less than A in 2024? The gap is 50. Less than A means A is the base, so 50 divided by 150, which is 33.33 percent. But A is 50 percent more than B. Same gap, different base.
Question seven. D's share went from 12.5 percent to 14 percent. That is a rise of 1.5 percentage points, but a 12 percent relative rise.
Question eight. If sales grow another 20 percent, total becomes 600. Use the shortcut, a plus b plus a b by 100. 25 plus 20 plus 5 is 50 percent. But the CAGR is about 22.47 percent, not 25.
Memory trick: learn the fraction table. One eighth is 12.5, one sixth is 16.67, one ninth is 11.11. In UGC, the trap is almost always the base, so always ask, percent of what?`,
  hi: `चलिए एक पूरा DI set साथ में solve करते हैं, धीरे धीरे, जैसे coaching class में। चार stores हैं, A, B, C और D. 2023 में इनकी sales थी 120, 80, 150 और 50 lakh rupees. 2024 में 150, 100, 180 और 70. पहली आदत, totals निकालिए। 2023 में 400, और 2024 में 500.
Question one. Total sales की growth. 500 minus 400 है 100. Old value यानी 400 से divide कीजिए। 25 percent.
Question two. कौन सा store सबसे तेज़ बढ़ा? A 120 पर 30 बढ़ा, यानी 25 percent. B 80 पर 20 बढ़ा, यह भी 25 percent. C 150 पर 30 बढ़ा, सिर्फ 20 percent. D 50 पर 20 बढ़ा, यानी 40 percent. तो D सबसे ज़्यादा और C सबसे कम। Trap देखिए। A और C दोनों 30 lakh बढ़े, पर percentage growth अलग है, क्योंकि base अलग है।
Question three. 2024 में C का pie chart angle. Share है 500 में से 180, यानी 36 percent. 3.6 से multiply कीजिए, 129.6 degrees.
Question four. 2023 के A और 2024 के C का ratio. 120 is to 180, दोनों को 60 से divide कीजिए, 2 is to 3.
Question five. 2024 में per store average है 500 divided by 4, यानी 125. सिर्फ A और C इससे ऊपर हैं, तो two stores.
Question six. 2024 में B, A से कितने percent कम है? Gap 50 है। A से कम का मतलब A base है, तो 50 divided by 150, यानी 33.33 percent. पर A, B से 50 percent ज़्यादा है। Gap वही, base अलग।
Question seven. D का share 12.5 percent से 14 percent हुआ। यह 1.5 percentage points की rise है, पर relative rise 12 percent है।
Question eight. अगर sales और 20 percent बढ़ें, तो total 600 हो जाता है। Shortcut use कीजिए, a plus b plus a b by 100. 25 plus 20 plus 5, यानी 50 percent. पर CAGR लगभग 22.47 percent है, 25 नहीं।
Trick: fraction table याद कीजिए। One eighth है 12.5, one sixth है 16.67, one ninth है 11.11. UGC में trap लगभग हमेशा base होता है, तो हमेशा पूछिए, किसका percent?`
});
