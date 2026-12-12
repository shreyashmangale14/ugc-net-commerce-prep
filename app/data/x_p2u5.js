/* add-ons for p2u5 Business Statistics & Research Methods */

X('p2u5:0', {
  ex: [
    ['Batting average = mean, consistency = SD', 'Batsman A scores 20, 40, 60, 80, 100; Batsman B scores 55, 58, 60, 62, 65. Both have mean 60. But A\'s SD = √800 = 28.3 while B\'s SD = √11.6 = 3.4. CV: A = 47.1%, B = 5.7%. Same average, but B is far more consistent: lower CV means more consistent.'],
    ['Median for salaries', 'In an office, nine staff earn ₹20,000–30,000 and the owner\'s son earns ₹5 lakh a month. The mean salary jumps above ₹70,000, which describes nobody. The median (middle salary) stays near ₹25,000. Median is robust to such outliers.'],
    ['Mode for shoe sizes', 'A shoe shop wants to know which size to stock most. The average size (say 7.4) is useless because no such shoe exists. The most frequently sold size, the mode, say 8, is what matters.']
  ],
  w: [
    ['Arithmetic mean', 'Sum of values ÷ number of values.'],
    ['Median', 'Middle value when data are arranged in order.'],
    ['Mode', 'Most frequently occurring value.'],
    ['Geometric mean', 'nth root of the product of n values; used for growth rates and ratios.'],
    ['Harmonic mean', 'n ÷ sum of reciprocals; used for average speeds and rates.'],
    ['Outlier', 'An extreme value far from the rest of the data.'],
    ['Quartile deviation', '(Q3 − Q1) ÷ 2; half the inter-quartile range.'],
    ['Standard deviation', 'Square root of the average squared deviation from the mean.'],
    ['Coefficient of variation', 'SD ÷ mean × 100; relative measure for comparing consistency.'],
    ['Change of origin / scale', 'Adding/subtracting a constant (origin) vs multiplying/dividing (scale).']
  ],
  en: `Let us start with averages, or central tendency. It is one number that represents the whole data.
The arithmetic mean is the sum divided by the count, like a batting average. Its special property is that the sum of deviations from the mean is always zero. It allows algebraic treatment, but one extreme value can pull it badly. If nine staff earn twenty five thousand and the owner's son earns five lakh, the mean says seventy thousand, which describes nobody.
That is why we have the median, the middle value. It is positional and robust to outliers. The sum of absolute deviations is minimum when taken from the median. The mode is the most frequent value, useful for a shoe shop deciding which size to stock. Median and mode are not capable of algebraic treatment.
Geometric mean suits growth rates and ratios, harmonic mean suits speeds. And for positive values, AM is greater than or equal to GM, which is greater than or equal to HM.
Now dispersion, which means spread. Two batsmen can both average sixty. One scores twenty, forty, sixty, eighty, a hundred. The other scores fifty five to sixty five. The first has a standard deviation of about twenty eight, the second about three point four. Same average, very different consistency.
Measures are range, quartile deviation, mean deviation and standard deviation. Standard deviation is independent of change of origin but not of scale. If you add five runs to every score, SD does not change. If you double every score, SD doubles. To compare consistency, use the coefficient of variation, SD divided by mean, times a hundred. Lower CV means more consistent.
A box plot shows five numbers: minimum, Q1, median, Q3 and maximum.
Memory trick: A G H, always going higher to lower.
The trap: box plot does not show mean or mode.`,
  hi: `चलिए averages से शुरू करते हैं, यानी central tendency। यह एक number है जो पूरे data को represent करता है।
Arithmetic mean है sum भाग count, जैसे batting average। इसकी special property है कि mean से deviations का sum हमेशा zero होता है। इस पर algebraic treatment हो सकता है, पर एक extreme value इसे बुरी तरह खींच लेती है। अगर नौ staff पच्चीस हज़ार कमाते हैं और owner का बेटा पाँच लाख, तो mean कहेगा सत्तर हज़ार, जो किसी को describe नहीं करता।
इसीलिए median है, यानी बीच वाली value। यह positional है और outliers से robust। Absolute deviations का sum median से लेने पर minimum होता है। Mode सबसे ज़्यादा आने वाली value है, जैसे shoe shop तय करती है कौन सा size ज़्यादा रखे। Median और mode पर algebraic treatment नहीं होता।
Geometric mean growth rates और ratios के लिए, harmonic mean speeds के लिए। और positive values में AM बड़ा या बराबर GM से, और GM बड़ा या बराबर HM से।
अब dispersion, यानी फैलाव। दो batsmen दोनों का average साठ हो सकता है। एक बीस, चालीस, साठ, अस्सी, सौ बनाता है। दूसरा पचपन से पैंसठ के बीच। पहले का standard deviation लगभग अट्ठाईस, दूसरे का लगभग तीन दशमलव चार। Average same, पर consistency बिल्कुल अलग।
Measures हैं range, quartile deviation, mean deviation और standard deviation। Standard deviation change of origin से independent है, पर scale से नहीं। हर score में पाँच runs जोड़ दें तो SD नहीं बदलता। हर score double करें तो SD भी double। Consistency compare करने के लिए coefficient of variation, यानी SD भाग mean, गुणा सौ। कम CV मतलब ज़्यादा consistent।
Box plot पाँच numbers दिखाता है: minimum, Q1, median, Q3 और maximum।
Memory trick: A G H, बड़े से छोटे की तरफ।
Trap: box plot में mean या mode नहीं दिखता।`
});

X('p2u5:1', {
  ex: [
    ['Positive skew in incomes', 'In a town, most families earn ₹20,000–40,000 a month but a few business families earn ₹10 lakh. The long tail is on the right, so mean > median > mode: positive skewness. Most income data are positively skewed.'],
    ['Negative skew in an easy exam', 'In a very easy school test, most students score 85–100 and a few score 30–40. The tail stretches to the left, so mean < median < mode: negative skewness.'],
    ['Kurtosis in tea prices', 'If tea at every stall in a city costs almost exactly ₹10–12 with a few odd ones, the distribution has a sharp tall peak: leptokurtic. If prices are spread evenly from ₹5 to ₹25, the curve is flat: platykurtic.']
  ],
  w: [
    ['Skewness', 'Lack of symmetry in a distribution.'],
    ['Positive skew', 'Long tail on the right; mean > median > mode.'],
    ['Negative skew', 'Long tail on the left; mean < median < mode.'],
    ['Karl Pearson coefficient', '(Mean − Mode) ÷ σ, or 3(Mean − Median) ÷ σ.'],
    ['Bowley coefficient', 'Quartile-based skewness: (Q3 + Q1 − 2Md) ÷ (Q3 − Q1).'],
    ['Kelly coefficient', 'Percentile-based skewness using P90 and P10.'],
    ['Moments', 'Averages of powers of deviations; μ2 is variance, μ3 relates to skewness.'],
    ['Kurtosis', 'Peakedness or flatness of a curve compared with the normal.'],
    ['Leptokurtic', 'More peaked than normal; β2 greater than 3.'],
    ['Platykurtic', 'Flatter than normal; β2 less than 3.']
  ],
  en: `After average and spread, we ask about shape. Is the data balanced on both sides, or does it lean? That is skewness, which means lack of symmetry.
In a symmetric distribution, mean, median and mode are all equal. In positive skewness, the long tail is on the right. Think of incomes in a town. Most families earn modestly, a few are very rich, so the mean is pulled up. Mean is greater than median, which is greater than mode. In negative skewness, the tail is on the left, like scores in a very easy exam, where most students score high and a few score low. Mean is less than median, which is less than mode.
How to measure it. Karl Pearson's coefficient is mean minus mode divided by standard deviation, or three times mean minus median divided by standard deviation. Bowley's coefficient uses quartiles: Q3 plus Q1 minus two times median, divided by Q3 minus Q1, and lies between minus one and plus one. Kelly's uses the ninetieth and tenth percentiles. And the moment measure beta one equals mu three squared divided by mu two cubed.
Here is a real UGC question from December twenty twenty five. Mean six point eight two, median six point eight, standard deviation one point four. Three into zero point zero two is zero point zero six, divided by one point four, gives zero point zero four three. Very slight positive skew.
Next kurtosis, which is about the peak. Compare with the normal curve, where beta two equals three, called mesokurtic. More peaked is leptokurtic, more than three. Flatter is platykurtic, less than three. Trick: lepto sounds like leap, it leaps up high. Platy sounds like plate, flat.
Memory trick for skew: the tail tells the tale, the mean runs towards the tail.
The trap: skewness is about symmetry, kurtosis is about peakedness. Do not mix them.`,
  hi: `Average और spread के बाद हम shape पूछते हैं। Data दोनों तरफ balanced है, या एक तरफ झुका है? यही skewness है, यानी symmetry की कमी।
Symmetric distribution में mean, median और mode तीनों बराबर होते हैं। Positive skewness में लंबी tail right side पर होती है। एक town की incomes सोचिए। ज़्यादातर families सामान्य कमाती हैं, कुछ बहुत अमीर हैं, तो mean ऊपर खिंच जाता है। Mean बड़ा median से, median बड़ा mode से। Negative skewness में tail left side पर, जैसे बहुत आसान exam के marks, जहाँ ज़्यादातर students high score करते हैं और कुछ low। Mean छोटा median से, median छोटा mode से।
इसे measure कैसे करें। Karl Pearson का coefficient है mean minus mode भाग standard deviation, या तीन गुणा mean minus median भाग standard deviation। Bowley का coefficient quartiles use करता है: Q3 plus Q1 minus दो गुणा median, भाग Q3 minus Q1, और यह minus one और plus one के बीच रहता है। Kelly का ninetieth और tenth percentiles use करता है। और moment measure beta one बराबर mu three का square भाग mu two का cube।
दिसंबर दो हज़ार पच्चीस का real UGC सवाल। Mean छह दशमलव आठ दो, median छह दशमलव आठ, standard deviation एक दशमलव चार। तीन गुणा शून्य दशमलव शून्य दो है शून्य दशमलव शून्य छह, भाग एक दशमलव चार, यानी शून्य दशमलव शून्य चार तीन। बहुत हल्की positive skew।
अब kurtosis, जो peak के बारे में है। Normal curve से compare कीजिए, जहाँ beta two बराबर तीन, इसे mesokurtic कहते हैं। ज़्यादा peaked है leptokurtic, तीन से ज़्यादा। Flat है platykurtic, तीन से कम। Trick: lepto सुनने में leap जैसा, ऊँची छलांग। Platy सुनने में plate जैसा, flat।
Skew की memory trick: tail ही कहानी बताती है, mean tail की तरफ भागता है।
Trap: skewness symmetry के बारे में है, kurtosis peakedness के बारे में। दोनों को mix मत कीजिए।`
});

X('p2u5:2', {
  ex: [
    ['Correlation: temperature and ice-cream', 'On hotter days an ice-cream cart sells more cones: positive correlation. On hotter days a tea stall sells fewer cups of hot chai: negative correlation. Correlation shows direction and strength, not that one causes the other.'],
    ['r = −1 with a fixed total', 'Two friends share a ₹100 pizza bill every time. If one pays X, the other pays Y = 100 − X. Whenever X goes up, Y goes down by exactly the same amount, so r = −1 (perfect negative), the X + Y = constant rule.'],
    ['Regression to predict', 'A coaching centre finds marks (Y) rise with study hours (X): Y = 20 + 5X. A student who studies 10 hours a week is predicted to score 20 + 50 = 70. Regression gives the line for prediction; correlation only tells how tightly points hug it.']
  ],
  w: [
    ['Correlation', 'Degree and direction of linear relationship between two variables.'],
    ['Karl Pearson\'s r', 'Product-moment correlation coefficient, between −1 and +1.'],
    ['Spearman\'s rank correlation', 'Correlation based on ranks rather than actual values.'],
    ['Probable error', '0.6745 × (1 − r²) ÷ √n; used to judge significance of r.'],
    ['Coefficient of determination', 'r²; share of variation in Y explained by X.'],
    ['Coefficient of alienation', '1 − r²; unexplained share of variation.'],
    ['Regression', 'Equation used to estimate one variable from another.'],
    ['Regression coefficient', 'Slope (byx or bxy) showing change in one variable per unit of the other.'],
    ['Geometric mean of coefficients', 'r = ±√(byx × bxy).'],
    ['Spurious correlation', 'Correlation that appears by chance or due to a third factor, not cause.']
  ],
  en: `Correlation asks: do two things move together? On hot days, ice cream sales go up. That is positive correlation. On hot days, sales of hot chai go down. That is negative correlation.
Karl Pearson's coefficient r always lies between minus one and plus one. Plus one is perfect positive, minus one is perfect negative, and zero means no linear relation. A neat rule: if X plus Y is always a constant, like two friends always sharing a hundred rupee bill, then r is exactly minus one.
For ranked data, like judges ranking singers, use Spearman's rank correlation.
How reliable is r? Probable error equals zero point six seven four five into one minus r squared, divided by root n. Standard error is one minus r squared divided by root n. Coefficient of determination, r squared, tells how much of the variation is explained. If r is zero point eight, r squared is zero point six four, so sixty four percent is explained. The coefficient of alienation, one minus r squared, is the unexplained part.
Now regression, which is about prediction. It gives an equation like marks equals twenty plus five times study hours. There are two regression lines, Y on X and X on Y. Key facts. First, r is the geometric mean of the two regression coefficients, and all three have the same sign. Second, if one coefficient is more than one, the other must be less than one, because their product cannot exceed one. Third, regression coefficients are independent of change of origin but not of scale. Fourth, the two lines cross at the point of means, x bar and y bar. And when r is plus or minus one, the two lines coincide.
In June twenty twenty four, UGC gave two equations and asked for the means. Just solve them together. You get thirteen and seventeen.
The trap: correlation is not causation.`,
  hi: `Correlation पूछता है: क्या दो चीज़ें साथ साथ चलती हैं? गर्म दिनों में ice cream की sales बढ़ती है। यह positive correlation है। गर्म दिनों में गरम chai की sales घटती है। यह negative correlation है।
Karl Pearson का coefficient r हमेशा minus one और plus one के बीच होता है। Plus one perfect positive, minus one perfect negative, और zero मतलब कोई linear relation नहीं। एक बढ़िया rule: अगर X plus Y हमेशा constant हो, जैसे दो दोस्त हमेशा सौ रुपये का bill share करें, तो r exactly minus one होता है।
Ranked data के लिए, जैसे judges singers को rank दें, Spearman का rank correlation use करते हैं।
r कितना reliable है? Probable error बराबर शून्य दशमलव छह सात चार पाँच गुणा one minus r square, भाग root n। Standard error है one minus r square भाग root n। Coefficient of determination, यानी r square, बताता है कितना variation explain हुआ। r शून्य दशमलव आठ हो तो r square शून्य दशमलव छह चार, यानी चौंसठ percent explained। Coefficient of alienation, one minus r square, unexplained हिस्सा है।
अब regression, जो prediction के बारे में है। यह equation देता है, जैसे marks बराबर बीस plus पाँच गुणा study hours। दो regression lines होती हैं, Y on X और X on Y। Key facts। पहला, r दोनों regression coefficients का geometric mean है, और तीनों का sign same होता है। दूसरा, अगर एक coefficient एक से ज़्यादा है तो दूसरा एक से कम होना चाहिए, क्योंकि उनका product एक से ज़्यादा नहीं हो सकता। तीसरा, regression coefficients change of origin से independent हैं, scale से नहीं। चौथा, दोनों lines means के point, x bar और y bar, पर cross करती हैं। और r plus या minus one हो तो दोनों lines एक हो जाती हैं।
जून दो हज़ार चौबीस में UGC ने दो equations देकर means पूछे। बस दोनों को साथ solve कीजिए। तेरह और सत्रह आता है।
Trap: correlation का मतलब causation नहीं है।`
});

X('p2u5:3', {
  ex: [
    ['Bayes with a rain forecast', 'In your city it rains on 20% of days. The weather app says "rain" on 90% of rainy days, but also wrongly says "rain" on 20% of dry days. Today it says rain. P(rain | forecast) = (0.2 × 0.9) ÷ (0.2 × 0.9 + 0.8 × 0.2) = 0.18 ÷ 0.34 = 52.9%. Updating a prior (20%) with new evidence gives the posterior (about 53%).'],
    ['Binomial with penalty shots', 'A player scores 80% of penalties. In 5 shots, the number of goals is binomial with n = 5, p = 0.8. Expected goals = np = 4, variance = npq = 5 × 0.8 × 0.2 = 0.8.'],
    ['Poisson for rare events', 'A toll booth sees on average 2 accidents a month. The number of accidents in a month follows a Poisson distribution with λ = 2, so mean = variance = 2. Poisson suits rare, independent events over time or space.']
  ],
  w: [
    ['Probability', 'Chance of an event, between 0 and 1.'],
    ['Mutually exclusive', 'Events that cannot happen together; P(A∩B) = 0.'],
    ['Independent events', 'One does not affect the other; P(A∩B) = P(A) × P(B).'],
    ['Prior probability', 'Initial probability before new information.'],
    ['Posterior probability', 'Revised probability after new information (Bayes).'],
    ['Conditional probability', 'P(A | B): chance of A given that B has happened.'],
    ['Binomial distribution', 'Number of successes in n independent trials with constant p.'],
    ['Poisson distribution', 'Count of rare events in an interval; mean = variance = λ.'],
    ['Normal distribution', 'Continuous symmetric bell curve; mean = median = mode.'],
    ['Asymptotic', 'Approaches the axis but never touches it.']
  ],
  en: `Probability is a number between zero and one that tells how likely something is. The addition rule says P of A or B equals P of A plus P of B minus P of A and B. We subtract the overlap so we do not count it twice. In a PYQ, P of male is fifty seven percent, smoker twenty two percent, both twelve percent, so male or smoker is sixty seven percent.
Now Bayes' theorem, the art of updating your belief. Say it rains on twenty percent of days in your city. Your weather app says rain on ninety percent of rainy days, but also wrongly says rain on twenty percent of dry days. Today the app says rain. What is the real chance? Multiply prior by likelihood for each case. Rain and forecast is zero point one eight. No rain and forecast is zero point one six. So the chance of rain is zero point one eight out of zero point three four, about fifty three percent. Steps: prior, conditional, joint, posterior. Remember that order.
Three distributions. Binomial counts successes in n trials, like goals in five penalty shots. Mean is n p, variance is n p q. Since q is less than one, variance is less than mean. Poisson is for rare events, like accidents at a toll booth. Its special feature is mean equals variance equals lambda. If P of one equals four times P of two, lambda comes out as half. Normal distribution is continuous and bell shaped, symmetric, unimodal, asymptotic to the x axis, total area one, and mean, median and mode are all equal.
An estimator should be unbiased, consistent, efficient and sufficient. Consistent means it gets closer to the true value as sample size grows.
Memory trick: binomial, variance less than mean. Poisson, variance equal to mean.
The trap: the normal curve never touches the x axis.`,
  hi: `Probability zero और one के बीच का एक number है जो बताता है कुछ होने की कितनी संभावना है। Addition rule कहता है P of A or B बराबर P of A plus P of B minus P of A and B। Overlap को घटाते हैं ताकि दो बार न गिनें। एक PYQ में male सत्तावन percent, smoker बाईस percent, दोनों बारह percent, तो male या smoker सड़सठ percent।
अब Bayes theorem, यानी अपनी belief को update करने की कला। मान लीजिए आपके शहर में बीस percent दिन बारिश होती है। आपका weather app बारिश वाले दिनों में नब्बे percent बार rain बोलता है, पर सूखे दिनों में भी बीस percent बार गलती से rain बोल देता है। आज app ने rain बोला। असली chance क्या है? हर case में prior को likelihood से multiply कीजिए। Rain और forecast, शून्य दशमलव एक आठ। No rain और forecast, शून्य दशमलव एक छह। तो rain का chance है शून्य दशमलव एक आठ भाग शून्य दशमलव तीन चार, लगभग तिरपन percent। Steps: prior, conditional, joint, posterior। यह order याद रखिए।
तीन distributions। Binomial n trials में successes गिनता है, जैसे पाँच penalty shots में goals। Mean n p, variance n p q। q एक से कम है, इसलिए variance mean से कम। Poisson rare events के लिए, जैसे toll booth पर accidents। इसकी special बात है mean बराबर variance बराबर lambda। अगर P of one चार गुणा P of two हो, तो lambda आधा आता है। Normal distribution continuous और bell shaped है, symmetric, unimodal, x axis को asymptotic, total area one, और mean, median, mode तीनों बराबर।
Estimator unbiased, consistent, efficient और sufficient होना चाहिए। Consistent मतलब sample size बढ़ने पर true value के और पास आता है।
Memory trick: binomial में variance mean से कम। Poisson में variance mean के बराबर।
Trap: normal curve कभी x axis को touch नहीं करता।`
});

X('p2u5:4', {
  ex: [
    ['Chai cup claim as a hypothesis test', 'A chai chain claims every cup has 100 ml. A consumer group measures 36 cups: mean 97 ml, SD 6 ml. SE = 6 ÷ √36 = 1; Z = (97 − 100) ÷ 1 = −3. Since |Z| = 3 > 1.96, reject H₀ at 5%: the cups really are short.'],
    ['Type I vs Type II in a cricket review', 'H₀: the batsman is not out. Giving him out when he was actually not out is a Type I error (rejecting a true H₀). Giving him not out when he was actually out is a Type II error (accepting a false H₀). DRS tries to reduce both.'],
    ['Chi-square for preference', 'A survey asks whether tea or coffee preference depends on gender. Both variables are categories, not measurements, so the chi-square test of independence is used, not a t-test.']
  ],
  w: [
    ['Null hypothesis (H₀)', 'Statement of no difference or no effect, tested directly.'],
    ['Alternative hypothesis (H₁)', 'What we accept if H₀ is rejected.'],
    ['Level of significance (α)', 'Probability of Type I error we are willing to accept, e.g. 5%.'],
    ['Critical region', 'Values of the test statistic for which H₀ is rejected.'],
    ['Type I error', 'Rejecting a true null hypothesis.'],
    ['Type II error', 'Accepting (not rejecting) a false null hypothesis.'],
    ['Power of a test', '1 − β; chance of correctly rejecting a false H₀.'],
    ['Degrees of freedom', 'Number of values free to vary, e.g. n − 1.'],
    ['Parametric test', 'Assumes a distribution and needs interval/ratio data (Z, t, F).'],
    ['Non-parametric test', 'Distribution-free test for nominal/ordinal data (chi-square, U, H).']
  ],
  en: `Hypothesis testing is like a court case. The null hypothesis is innocent until proven guilty. It says there is no difference, no effect. We collect evidence, and only if it is strong do we reject it.
The steps are: state H zero and H one, choose the level of significance alpha, choose the test statistic, find the critical region, then compute and decide.
Example. A chai chain claims each cup has a hundred ml. We measure thirty six cups. Mean ninety seven, SD six. Standard error is six divided by six, so one. Z is minus three. Since three is more than one point nine six, we reject the claim at five percent.
Now choosing the test. Z test for large samples, more than thirty. t test for small samples, and paired t test when the same people are measured twice. The t critical value is always more than the z value, but it falls as sample size grows. F test and ANOVA compare three or more means, and F can never be negative because it is a ratio of variances. Chi square tests association between attributes or goodness of fit.
Non parametric tests suit nominal or ordinal data. Mann Whitney U for two independent groups. Kruskal Wallis H for three or more groups. Wilcoxon signed rank for paired data. Friedman for two way or repeated measures.
Two errors. Type one is rejecting a true null, like giving a batsman out when he was not out. Its probability is alpha. Type two is accepting a false null, like giving him not out when he was out. Its probability is beta. Power is one minus beta.
Memory trick: U for two, H for many, W for pairs, F for Friedman's repeated.
UGC asks: the parametric test for paired samples. Answer, t test. The trap: t critical always exceeds z.`,
  hi: `Hypothesis testing एक court case जैसा है। Null hypothesis तब तक innocent है जब तक guilty prove न हो। यह कहता है कोई difference नहीं, कोई effect नहीं। हम evidence collect करते हैं, और evidence strong हो तभी इसे reject करते हैं।
Steps हैं: H zero और H one लिखना, level of significance alpha चुनना, test statistic चुनना, critical region निकालना, फिर compute करके decide करना।
Example। एक chai chain कहती है हर cup में सौ ml है। हम छत्तीस cups measure करते हैं। Mean सत्तानवे, SD छह। Standard error है छह भाग छह, यानी एक। Z है minus तीन। तीन, एक दशमलव नौ छह से ज़्यादा है, इसलिए पाँच percent पर claim reject।
अब test कैसे चुनें। Large samples, तीस से ज़्यादा, के लिए Z test। Small samples के लिए t test, और paired t test जब same लोगों को दो बार measure किया हो। t की critical value हमेशा z से ज़्यादा होती है, पर sample size बढ़ने पर घटती है। F test और ANOVA तीन या ज़्यादा means compare करते हैं, और F कभी negative नहीं हो सकता क्योंकि यह variances का ratio है। Chi square attributes के association या goodness of fit के लिए।
Non parametric tests nominal या ordinal data के लिए। दो independent groups के लिए Mann Whitney U। तीन या ज़्यादा groups के लिए Kruskal Wallis H। Paired data के लिए Wilcoxon signed rank। Two way या repeated measures के लिए Friedman।
दो errors। Type one यानी true null को reject करना, जैसे batsman not out था पर out दे दिया। इसकी probability alpha। Type two यानी false null को accept करना, जैसे out था पर not out दे दिया। इसकी probability beta। Power है one minus beta।
Memory trick: U दो के लिए, H कई के लिए, W pairs के लिए, F Friedman repeated के लिए।
UGC पूछता है: paired samples के लिए parametric test कौन सा? जवाब, t test। Trap: t critical हमेशा z से ज़्यादा होता है।`
});

X('p2u5:5', {
  ex: [
    ['Exploratory to causal at Swiggy', 'A food app sees orders falling in one city. First it talks informally to a few customers and restaurants (exploratory) to find possible reasons. Then it runs a survey of 2,000 users on who orders what and when (descriptive). Finally it gives a discount to one random group and not to another to see if price causes the change (causal/experimental).'],
    ['Leading and double-barrelled questions', '"Don\'t you agree our tasty chai is the best in town?" is leading, it pushes an answer. "How satisfied are you with the price and taste of our chai?" is double-barrelled, it asks two things at once. Good questionnaires avoid both.'],
    ['Cross-sectional vs longitudinal', 'Asking 500 families about their mobile spending this month is cross-sectional (one point in time). Tracking the same 500 families\' spending every year for five years is longitudinal.']
  ],
  w: [
    ['Research design', 'Blueprint or plan for collecting and analysing data.'],
    ['Exploratory research', 'Loose, flexible study to understand a problem and form hypotheses.'],
    ['Descriptive research', 'Describes who, what, when, where, how; often surveys.'],
    ['Causal research', 'Tests cause-and-effect by manipulating variables.'],
    ['Independent variable', 'The variable changed by the researcher (the cause).'],
    ['Dependent variable', 'The outcome measured (the effect).'],
    ['Extraneous variable', 'Outside factor that may affect results and must be controlled.'],
    ['Solomon four-group', 'True experimental design with four groups to control pretest effects.'],
    ['Cross-sectional', 'Data collected at a single point in time.'],
    ['Coding', 'Assigning numbers or symbols to answers for analysis.']
  ],
  en: `Research is a careful, step by step search for answers. The process goes like this: define the problem, decide the approach, prepare the research design, collect and prepare data, analyse it, and write the report. The first step, problem definition, is the most important. A wrong question gives a perfectly useless answer.
A research design is the blueprint. Three main types. Exploratory research is loose and flexible, like chatting with a few customers to understand why orders fell. It ends when you have clear dimensions, questions and hypotheses. Descriptive research answers who, what, where and when, usually through surveys. Causal or experimental research is the most precise. You change one thing, the independent variable or treatment, and measure the effect on the dependent variable, while controlling outside or extraneous factors.
Experimental designs come in levels. Pre experimental designs are weak, like one shot case study, one group pre test post test, and static group comparison. True experimental designs use random assignment and control groups, like pre test post test control group, Solomon four group, and factorial designs. Latin square is a statistical design.
Cooper and Schindler describe designs by degree of crystallisation, time dimension, topical scope and purpose. Cross sectional means one point in time. Longitudinal means the same people over time.
After collection, data preparation means editing, coding and data entry. Editing checks errors, coding gives numbers to answers.
Questionnaire tips: use the funnel technique, from broad to narrow. Use filter questions. Avoid leading questions like, don't you agree our chai is best. Avoid double barrelled questions that ask two things at once.
Memory trick: E D C, explore, describe, cause, from loose to tight.
UGC asks the order of steps and matches designs. The trap: exploratory research is the least structured, and causal is the most precise.`,
  hi: `Research एक careful, step by step जवाब की खोज है। Process ऐसा है: problem define करना, approach तय करना, research design बनाना, data collect और prepare करना, analyse करना, और report लिखना। पहला step, problem definition, सबसे important है। गलत सवाल का जवाब बिल्कुल बेकार होता है।
Research design एक blueprint है। तीन main types। Exploratory research loose और flexible है, जैसे कुछ customers से बात करके समझना कि orders क्यों गिरे। यह तब खत्म होता है जब dimensions, questions और hypotheses clear हो जाएँ। Descriptive research who, what, where और when का जवाब देता है, आमतौर पर surveys से। Causal या experimental research सबसे precise है। आप एक चीज़ बदलते हैं, यानी independent variable या treatment, और dependent variable पर effect measure करते हैं, बाहरी या extraneous factors को control करते हुए।
Experimental designs के levels हैं। Pre experimental designs कमज़ोर हैं, जैसे one shot case study, one group pre test post test, और static group comparison। True experimental designs में random assignment और control groups होते हैं, जैसे pre test post test control group, Solomon four group, और factorial designs। Latin square एक statistical design है।
Cooper और Schindler designs को degree of crystallisation, time dimension, topical scope और purpose से describe करते हैं। Cross sectional मतलब एक point of time। Longitudinal मतलब same लोग समय के साथ।
Collection के बाद data preparation मतलब editing, coding और data entry। Editing errors check करती है, coding answers को numbers देती है।
Questionnaire tips: funnel technique use कीजिए, broad से narrow। Filter questions use कीजिए। Leading questions से बचिए, जैसे क्या आप नहीं मानते हमारी chai best है। Double barrelled questions से बचिए जो एक साथ दो चीज़ें पूछें।
Memory trick: E D C, explore, describe, cause, loose से tight।
UGC steps का order और designs की matching पूछता है। Trap: exploratory research सबसे कम structured है, और causal सबसे precise।`
});

X('p2u5:6', {
  ex: [
    ['Exit polls and sampling', 'An exit poll cannot ask all 90 crore voters, so it asks a sample of a few lakh as they leave booths. If it picks booths only in cities, the result is biased. Good polls use stratified and multistage random sampling: states → constituencies → booths → voters.'],
    ['Stratified vs quota', 'A college wants views of 100 students from 60% boys and 40% girls. Stratified sampling picks 60 boys and 40 girls at random from lists (probability). Quota sampling lets the interviewer pick any 60 boys and 40 girls he meets at the canteen (non-probability).'],
    ['Snowball sampling', 'To study home bakers who sell through Instagram, a researcher finds three, and each refers others they know. The sample grows like a snowball. Useful for hard-to-reach groups, but not random.']
  ],
  w: [
    ['Population', 'The whole group the researcher wants to study.'],
    ['Sampling frame', 'The actual list from which the sample is drawn.'],
    ['Simple random sampling', 'Every unit has an equal chance of selection.'],
    ['Systematic sampling', 'Every kth unit selected after a random start.'],
    ['Stratified sampling', 'Population split into homogeneous groups, then random selection from each.'],
    ['Cluster sampling', 'Whole groups (clusters) selected at random, e.g. entire villages.'],
    ['Quota sampling', 'Non-random selection to fill fixed quotas of categories.'],
    ['Snowball sampling', 'Respondents refer other respondents; for hidden populations.'],
    ['Letter of transmittal', 'Covering letter that hands over the report to the client.'],
    ['Executive summary', 'Short overview of findings and recommendations at the start of a report.']
  ],
  en: `Sampling is like tasting a spoon of dal to judge the whole pot. You do not drink the entire pot. If you stir well first, one spoon tells the truth.
The sampling design process has five steps in order. Define the target population. Choose the sampling frame, which is the actual list. Select the sampling technique. Decide the sample size. And execute the process. UGC has asked this order in June and December twenty twenty five. Remember: population, frame, technique, size, execute.
Two families of methods. Probability methods give every unit a known chance. Simple random is like a lottery. Systematic picks every kth person after a random start. Stratified divides the population into groups, like boys and girls, and picks randomly from each. Cluster picks whole groups, like entire villages. Multistage combines steps, which is how exit polls work: states, then constituencies, then booths, then voters.
Non probability methods do not give known chances. Convenience picks whoever is easy. Judgement uses the expert's choice. Quota fills fixed numbers, like sixty boys and forty girls, but the interviewer chooses whom. Snowball asks each respondent to refer others, useful for hidden groups.
Now the research report. It has four parts. Prefatory parts come first: title page, letter of transmittal, letter of authorisation, executive summary and table of contents. Then the introduction with the problem statement and objectives. Then the main body with methodology, findings and conclusions. Finally the supplementary parts: appendices, bibliography and glossary.
Memory trick: P I M S, prefatory, introduction, main body, supplementary.
UGC asks which method is non random. Quota and snowball are non probability. The trap: stratified and systematic look organised, but they are probability methods. And quota looks like stratified, but it is non random.`,
  hi: `Sampling ऐसा है जैसे पूरे पतीले की दाल judge करने के लिए एक चम्मच चखना। पूरा पतीला नहीं पीते। अगर पहले अच्छे से हिला लिया, तो एक चम्मच सच बता देता है।
Sampling design process के पाँच steps इस order में हैं। Target population define करना। Sampling frame चुनना, यानी असली list। Sampling technique चुनना। Sample size तय करना। और process execute करना। UGC ने यह order जून और दिसंबर दो हज़ार पच्चीस में पूछा है। याद रखिए: population, frame, technique, size, execute।
Methods के दो families। Probability methods में हर unit का chance known होता है। Simple random lottery जैसा। Systematic में random start के बाद हर kth व्यक्ति। Stratified में population को groups में बाँटते हैं, जैसे boys और girls, और हर group से random चुनते हैं। Cluster में पूरे groups चुनते हैं, जैसे पूरे गाँव। Multistage कई steps मिलाता है, exit polls ऐसे ही होते हैं: states, फिर constituencies, फिर booths, फिर voters।
Non probability methods में chance known नहीं होता। Convenience में जो आसानी से मिले। Judgement में expert की choice। Quota में fixed numbers भरते हैं, जैसे साठ boys और चालीस girls, पर किसे पूछें यह interviewer तय करता है। Snowball में हर respondent दूसरों को refer करता है, hidden groups के लिए useful।
अब research report। इसके चार parts हैं। पहले prefatory parts: title page, letter of transmittal, letter of authorisation, executive summary और table of contents। फिर introduction, जिसमें problem statement और objectives। फिर main body, जिसमें methodology, findings और conclusions। आखिर में supplementary parts: appendices, bibliography और glossary।
Memory trick: P I M S, prefatory, introduction, main body, supplementary।
UGC पूछता है कौन सा method non random है। Quota और snowball non probability हैं। Trap: stratified और systematic organised दिखते हैं, पर वो probability methods हैं। और quota stratified जैसा दिखता है, पर non random है।`
});

/* ================= NEW SECTIONS ================= */

NEW('p2u5', { h: 'Data collection, classification and frequency distribution', hy: 0, html: `
<div class="vs"><div><h4>Primary data</h4><p class="small">Collected first-hand for the current study · original, specific, costly and time-consuming · methods: observation, personal interview, telephone/online survey, mailed questionnaire, schedule (filled by enumerator), experiment, focus group</p></div><div><h4>Secondary data</h4><p class="small">Already collected by someone else for another purpose · cheap and quick, but may be outdated or unsuitable · sources: published (Census, RBI bulletins, Economic Survey, NSO reports, company annual reports, journals) and unpublished (internal records)</p></div></div>
<div class="mini-grid"><div><b>Questionnaire vs schedule</b>Questionnaire is filled by the respondent; schedule is filled by the enumerator asking questions</div><div><b>Check secondary data for</b>Reliability, suitability and adequacy</div><div><b>Scales of measurement</b>Nominal (labels) → ordinal (rank) → interval (no true zero, e.g. °C) → ratio (true zero, e.g. income)</div><div><b>Data preparation</b>Editing → coding → classification → tabulation</div></div>
<table><tr><th>Classification basis</th><th>Example</th></tr>
<tr><td>Geographical (spatial)</td><td>Sales by state</td></tr>
<tr><td>Chronological (temporal)</td><td>GDP by year (time series)</td></tr>
<tr><td>Qualitative (attributes)</td><td>Employees by gender, literacy; simple or manifold</td></tr>
<tr><td>Quantitative (variables)</td><td>Students by marks, families by income: frequency distribution</td></tr></table>
<h4>Frequency distribution terms</h4>
<table><tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Class interval</td><td>Range like 10–20; width = upper limit − lower limit</td></tr>
<tr><td>Exclusive method</td><td>10–20, 20–30: upper limit excluded (20 goes to 20–30)</td></tr>
<tr><td>Inclusive method</td><td>10–19, 20–29: both limits included</td></tr>
<tr><td>Class mark (mid-point)</td><td>(Lower + upper) ÷ 2</td></tr>
<tr><td>Cumulative frequency</td><td>"Less than" or "more than" running totals; graph = ogive</td></tr>
<tr><td>Sturges' rule</td><td>Number of classes k = 1 + 3.322 log₁₀N (N = 100 → about 8)</td></tr></table>
<div class="box tip"><b>Parts of a table</b><p>Table number → title → head note → captions (column headings) and stubs (row headings) → body → footnote → source note.</p></div>
<div class="box trap"><b>Trap</b><p>Classification is arranging data into groups; tabulation is presenting the classified data in rows and columns. Classification comes first. Census data used by a researcher is secondary for that researcher.</p></div>` }, {
  ex: [
    ['Primary vs secondary for a chai stall', 'Raju standing at his stall and counting how many customers come each hour is primary data. Raju reading a newspaper report on tea consumption in India is secondary data, someone else collected it for another purpose.'],
    ['Frequency distribution of school marks', 'Marks of 40 students are grouped as 0–20 (3 students), 20–40 (7), 40–60 (15), 60–80 (10), 80–100 (5). Exclusive classes: a student with exactly 40 goes into 40–60. Class marks are 10, 30, 50, 70, 90. Now the messy list becomes easy to read.'],
    ['Classification of a WhatsApp group', 'A family WhatsApp group of 60 members can be classified by city (geographical), by year of joining (chronological), by male/female (qualitative), or by age groups 0–20, 20–40, 40–60, 60–80 (quantitative).']
  ],
  w: [
    ['Primary data', 'Original data collected first-hand for the present study.'],
    ['Secondary data', 'Data already collected by others for a different purpose.'],
    ['Schedule', 'List of questions filled in by an enumerator during an interview.'],
    ['Enumerator', 'Trained person who collects data from respondents.'],
    ['Classification', 'Grouping data into classes by common features.'],
    ['Tabulation', 'Arranging classified data in rows and columns.'],
    ['Class interval', 'Range of values forming one class, e.g. 20–40.'],
    ['Class mark', 'Mid-point of a class interval.'],
    ['Ogive', 'Graph of a cumulative frequency distribution.'],
    ['Stub', 'Row headings of a table; captions are column headings.']
  ],
  en: `Before any analysis, we need data. Data comes in two kinds. Primary data is collected first hand, for your own study. If Raju stands at his chai stall and counts customers every hour, that is primary data. It is original and fits your purpose, but it costs time and money. Methods include observation, personal interview, telephone or online survey, questionnaire, schedule, experiment and focus groups.
A classic difference: a questionnaire is filled by the respondent, while a schedule is filled by the enumerator who asks the questions.
Secondary data is already collected by someone else for another purpose, like Census reports, RBI bulletins or company annual reports. It is cheap and quick, but check it for reliability, suitability and adequacy.
Raw data is messy, so we classify it, which means grouping by common features. Four bases. Geographical, like sales by state. Chronological, like GDP by year. Qualitative, by attributes like gender. Quantitative, by numbers like marks or income, which gives a frequency distribution.
In a frequency distribution, a class interval is a range like twenty to forty. In the exclusive method, the upper limit is excluded, so a student with exactly forty goes into forty to sixty. In the inclusive method, both limits are included, like twenty to thirty nine. The class mark is the mid point. Cumulative frequencies are running totals, and their graph is called an ogive. Sturges' rule suggests the number of classes: one plus three point three two two times log of N. For a hundred items, about eight classes.
After classification comes tabulation, rows and columns. Parts of a table: number, title, head note, captions and stubs, body, footnote and source.
Memory trick: classify first, then tabulate.
The trap: census data used by you is secondary for you, and a schedule is not filled by the respondent.`,
  hi: `कोई भी analysis करने से पहले data चाहिए। Data दो तरह का होता है। Primary data first hand, अपनी study के लिए collect किया जाता है। अगर Raju अपने chai stall पर खड़े होकर हर घंटे customers गिनता है, तो यह primary data है। यह original है और आपके purpose के लिए fit है, पर time और पैसा लगता है। Methods हैं observation, personal interview, telephone या online survey, questionnaire, schedule, experiment और focus groups।
एक classic difference: questionnaire respondent खुद भरता है, जबकि schedule enumerator भरता है जो सवाल पूछता है।
Secondary data पहले से किसी और ने किसी दूसरे purpose के लिए collect किया होता है, जैसे Census reports, RBI bulletins या company annual reports। यह सस्ता और जल्दी मिलता है, पर इसे reliability, suitability और adequacy के लिए check कीजिए।
Raw data messy होता है, इसलिए classify करते हैं, यानी common features से group करना। चार bases। Geographical, जैसे state wise sales। Chronological, जैसे साल wise GDP। Qualitative, attributes जैसे gender से। Quantitative, numbers जैसे marks या income से, जिससे frequency distribution बनता है।
Frequency distribution में class interval एक range है, जैसे बीस से चालीस। Exclusive method में upper limit exclude होती है, तो exactly चालीस marks वाला student चालीस से साठ में जाएगा। Inclusive method में दोनों limits include होती हैं, जैसे बीस से उनतालीस। Class mark mid point है। Cumulative frequencies running totals हैं, और उनका graph ogive कहलाता है। Sturges rule classes की संख्या बताता है: one plus तीन दशमलव तीन दो दो गुणा log of N। सौ items के लिए लगभग आठ classes।
Classification के बाद tabulation, यानी rows और columns। Table के parts: number, title, head note, captions और stubs, body, footnote और source।
Memory trick: पहले classify, फिर tabulate।
Trap: आप census data use करें तो वो आपके लिए secondary है, और schedule respondent नहीं भरता।`
});

NEW('p2u5', { h: 'Sampling distribution, central limit theorem, standard error and estimation', hy: 1, html: `
<p>Draw many samples of size n from a population and compute the mean of each. The distribution of these sample means is the <b>sampling distribution</b> of the mean. Its standard deviation is the <b>standard error (SE)</b>.</p>
<div class="formula">Mean of x̄ = μ · SE(x̄) = σ/√n · SE(proportion) = √(pq/n) · Finite population correction: × √[(N − n)/(N − 1)]</div>
<div class="box tip"><b>Central limit theorem (CLT)</b><p>Whatever the shape of the population, the sampling distribution of the mean becomes approximately <b>normal</b> as n becomes large (rule of thumb n ≥ 30), with mean μ and SE σ/√n. If the population itself is normal, x̄ is normal for any n.</p></div>
<div class="mini-grid"><div><b>SE falls as n rises</b>Quadruple n → SE halves (because of √n)</div><div><b>SD vs SE</b>SD = spread of individual values; SE = spread of sample statistics</div><div><b>Sampling error</b>Difference between a sample statistic and the parameter; reduced by bigger n</div><div><b>Non-sampling error</b>Bias, wrong frame, non-response, recording mistakes; not reduced by bigger n</div></div>
<div class="box pyq"><b>PYQ (Jun 2023)</b><p>μ = 200, σ = 50, n = 100 → SE = 50/10 = 5. P(195 &lt; x̄ &lt; 205) = P(−1 &lt; Z &lt; 1) = <b>0.6826</b>. Dec 2024: SD of a sampling distribution is called the <b>standard error</b>.</p></div>
<h4>Estimation</h4>
<div class="vs"><div><h4>Point estimate</h4><p class="small">A single value as the best guess, e.g. sample mean ₹300 for average monthly mobile spend</p></div><div><h4>Interval estimate</h4><p class="small">A range with a stated confidence: statistic ± z × SE</p></div></div>
<table><tr><th>Confidence</th><th>z value</th></tr>
<tr><td>90%</td><td>1.645</td></tr><tr><td>95%</td><td>1.96</td></tr><tr><td>99%</td><td>2.576 (≈ 2.58)</td></tr></table>
<div class="box ex"><b>Confidence interval for a mean</b><p>n = 100 students, mean mobile recharge ₹300 a month, σ = ₹50. SE = 50/√100 = 5. 95% CI = 300 ± 1.96 × 5 = 300 ± 9.8 = <b>₹290.2 to ₹309.8</b>. 99% CI = 300 ± 2.576 × 5 = 300 ± 12.88 = <b>₹287.12 to ₹312.88</b> (wider: more confidence, less precision).</p></div>
<div class="box ex"><b>Confidence interval for a proportion (exit poll)</b><p>n = 1,600 voters, 50% support party A. SE = √(0.5 × 0.5/1,600) = 0.0125 = 1.25%. 95% margin = 1.96 × 1.25% = 2.45% → <b>47.55% to 52.45%</b>.</p></div>
<div class="box ex"><b>Sample size</b><p>n = (zσ/E)². For σ = 50, error E = 5, 95%: (1.96 × 50/5)² = 19.6² = 384.16 → take <b>385</b>.</p></div>
<div class="mini-grid"><div><b>Unbiased</b>Expected value of estimator = parameter (x̄ for μ)</div><div><b>Consistent</b>Gets closer to the parameter as n grows</div><div><b>Efficient</b>Smallest variance among unbiased estimators</div><div><b>Sufficient</b>Uses all information in the sample about the parameter</div></div>
<div class="box trap"><b>Trap</b><p>A 95% CI does not mean the parameter has a 95% chance of lying in this one interval; it means 95% of intervals built this way would contain it. Higher confidence = wider interval. For t-based small samples use t instead of z.</p></div>` }, {
  ex: [
    ['Exit poll margin of error', 'A TV channel asks 1,600 voters and finds 50% for party A. SE = √(0.5 × 0.5 ÷ 1,600) = 1.25%, so the 95% margin is about ±2.45%. That is why channels say "plus or minus 2–3 percent". Asking 6,400 voters (four times) would halve the margin to about 1.2%.'],
    ['CLT with dice-rolls', 'One die gives 1 to 6 equally, a flat (not bell) distribution. But if each student in a class of 50 rolls 30 dice and reports the average, the 50 averages will cluster around 3.5 in a bell shape. That is the central limit theorem: averages of large samples become normal.'],
    ['Interval estimate for chai sales', 'A tea-stall chain samples 100 days: average 300 cups, SD 50. The best single guess (point estimate) is 300 cups. With 95% confidence the true daily average lies between 290 and 310 cups (300 ± 1.96 × 5). Planning milk for 290–310 cups is safer than one exact number.']
  ],
  w: [
    ['Parameter', 'A value describing the population, e.g. μ, σ.'],
    ['Statistic', 'A value computed from a sample, e.g. x̄, s.'],
    ['Sampling distribution', 'Distribution of a statistic over all possible samples.'],
    ['Standard error', 'Standard deviation of a sampling distribution, e.g. σ/√n.'],
    ['Central limit theorem', 'Sample means are approximately normal for large n, whatever the population.'],
    ['Point estimate', 'Single value used as the estimate of a parameter.'],
    ['Interval estimate', 'Range of values likely to contain the parameter.'],
    ['Confidence level', 'Percent of such intervals that would contain the parameter, e.g. 95%.'],
    ['Margin of error', 'z × SE; half the width of a confidence interval.'],
    ['Finite population correction', '√[(N − n)/(N − 1)]; reduces SE when the sample is a large part of a small population.']
  ],
  en: `Here is a lovely idea. Suppose many students each take a sample from the same population and calculate the mean. They will get slightly different answers. If you plot all these sample means, you get the sampling distribution of the mean. Its standard deviation has a special name, the standard error. UGC asked this directly in December twenty twenty four.
Standard error of the mean equals sigma divided by root n. As the sample gets bigger, the error gets smaller. But because of the square root, to halve the error you must make the sample four times bigger.
Now the central limit theorem, the superstar of statistics. Whatever the shape of the population, even flat like a single dice roll, the sample means become approximately normal when the sample is large, usually thirty or more. Their mean equals the population mean, and their spread is the standard error.
A PYQ from June twenty twenty three. Population mean two hundred, SD fifty, sample of a hundred. Standard error is fifty divided by ten, which is five. The chance that the sample mean lies between one ninety five and two hundred five is the area within one standard error, which is zero point six eight two six.
Next, estimation. A point estimate is one best guess, like an average mobile recharge of three hundred rupees. An interval estimate gives a range with confidence. The formula is the statistic plus or minus z times standard error. Use one point nine six for ninety five percent, and two point five seven six for ninety nine percent. With three hundred rupees and an SE of five, the ninety five percent interval is two ninety point two to three hundred nine point eight. More confidence means a wider interval.
Exit polls work the same way. Sixteen hundred voters give a margin of about two and a half percent.
Memory trick: four times the sample, half the error.
The trap: SD describes individuals, SE describes sample statistics.`,
  hi: `एक बहुत सुंदर idea है। मान लीजिए कई students same population से एक एक sample लेते हैं और mean निकालते हैं। सबके answers थोड़े अलग आएँगे। इन सारे sample means को plot करें तो मिलता है sampling distribution of the mean। इसके standard deviation का special नाम है, standard error। UGC ने यह दिसंबर दो हज़ार चौबीस में सीधा पूछा था।
Standard error of mean बराबर sigma भाग root n। Sample जितना बड़ा, error उतना छोटा। पर square root की वजह से error आधा करने के लिए sample चार गुना बड़ा करना पड़ता है।
अब central limit theorem, statistics का superstar। Population की shape कुछ भी हो, एक dice roll जैसी flat भी, sample बड़ा हो, आमतौर पर तीस या ज़्यादा, तो sample means लगभग normal हो जाते हैं। इनका mean population mean के बराबर होता है, और spread होता है standard error।
जून दो हज़ार तेईस का एक PYQ। Population mean दो सौ, SD पचास, sample सौ का। Standard error है पचास भाग दस, यानी पाँच। Sample mean के एक सौ पंचानवे और दो सौ पाँच के बीच होने का chance है एक standard error के अंदर का area, यानी शून्य दशमलव छह आठ दो छह।
अब estimation। Point estimate एक best guess है, जैसे average mobile recharge तीन सौ रुपये। Interval estimate confidence के साथ एक range देता है। Formula है statistic plus minus z गुणा standard error। पंचानवे percent के लिए एक दशमलव नौ छह, और निन्यानवे percent के लिए दो दशमलव पाँच सात छह। तीन सौ रुपये और SE पाँच हो, तो पंचानवे percent interval है दो सौ नब्बे दशमलव दो से तीन सौ नौ दशमलव आठ। ज़्यादा confidence मतलब चौड़ा interval।
Exit polls भी ऐसे ही काम करते हैं। सोलह सौ voters से लगभग ढाई percent का margin आता है।
Memory trick: चार गुना sample, आधा error।
Trap: SD individuals को describe करता है, SE sample statistics को।`
});

NEW('p2u5', { h: 'Rank correlation: Spearman\'s method with worked example', hy: 1, html: `
<div class="formula">R = 1 − 6Σd² / [n(n² − 1)] · d = difference between the two ranks of each item</div>
<div class="box ex"><b>Worked example: two judges rank 5 singers</b>
<table><tr><th>Singer</th><th>Judge A</th><th>Judge B</th><th>d²</th></tr>
<tr><td>P</td><td>1</td><td>2</td><td>1</td></tr>
<tr><td>Q</td><td>2</td><td>1</td><td>1</td></tr>
<tr><td>R</td><td>3</td><td>4</td><td>1</td></tr>
<tr><td>S</td><td>4</td><td>3</td><td>1</td></tr>
<tr><td>T</td><td>5</td><td>5</td><td>0</td></tr></table>
<p>Σd² = 4, n = 5 → R = 1 − (6 × 4)/(5 × 24) = 1 − 24/120 = <b>0.8</b>: high agreement.</p></div>
<div class="box ex"><b>From actual values</b><p>Marks in Maths: 80, 60, 70; marks in Stats: 75, 50, 65. Ranks Maths 1, 3, 2; Stats 1, 3, 2 → all d = 0 → R = +1 (perfect agreement even though marks differ).</p></div>
<div class="mini-grid"><div><b>Range</b>−1 ≤ R ≤ +1; Σd = 0 always (check)</div><div><b>R = +1</b>Identical ranks</div><div><b>R = −1</b>Ranks exactly reversed (Σd² = n(n² − 1)/3)</div><div><b>Tied ranks</b>Give average rank (two items tied for 2nd and 3rd both get 2.5); add m(m² − 1)/12 to Σd² for each tie of m items</div></div>
<table><tr><th>When to use</th><th>Why</th></tr>
<tr><td>Qualitative traits (beauty, honesty, taste)</td><td>Cannot be measured, only ranked</td></tr>
<tr><td>Ordinal data / judges' rankings</td><td>Data are ranks already</td></tr>
<tr><td>Outliers or non-normal data</td><td>Non-parametric; not distorted by extreme values</td></tr></table>
<div class="vs"><div><h4>Karl Pearson r</h4><p class="small">Uses actual values · interval/ratio data · parametric · sensitive to outliers</p></div><div><h4>Spearman R</h4><p class="small">Uses ranks · ordinal data · non-parametric · robust; Kendall's tau is another rank measure</p></div></div>
<div class="box trap"><b>Trap</b><p>Denominator is n(n² − 1), not n²(n − 1). Rank correlation is listed in the syllabus under non-parametric tests.</p></div>` }, {
  ex: [
    ['School singing competition', 'Two judges rank 5 singers. Judge A: 1, 2, 3, 4, 5; Judge B: 2, 1, 4, 3, 5. Σd² = 4, so R = 1 − 24 ÷ 120 = 0.8. The judges largely agree, they only swapped neighbours.'],
    ['IPL team rankings', 'If the points-table ranks of 4 teams this year are 1, 2, 3, 4 and last year they were exactly reversed, 4, 3, 2, 1, then d = −3, −1, 1, 3, Σd² = 20, R = 1 − 120 ÷ (4 × 15) = 1 − 2 = −1: perfect negative rank correlation.'],
    ['Tied ranks at a cooking contest', 'Three dishes get scores 9, 8, 8. Rank 1 goes to the 9; the two 8s share ranks 2 and 3, so both get 2.5. Ties take the average rank.']
  ],
  w: [
    ['Rank', 'Position of an item when arranged in order (1st, 2nd…).'],
    ['Spearman\'s R', 'Correlation coefficient computed from ranks.'],
    ['d', 'Difference between the two ranks of the same item.'],
    ['Ordinal data', 'Data that can be ordered but not measured exactly.'],
    ['Tied ranks', 'Equal values; each gets the average of the ranks they occupy.'],
    ['Correction factor', 'm(m² − 1)/12 added to Σd² for each group of m ties.'],
    ['Non-parametric', 'Not assuming any particular population distribution.'],
    ['Kendall\'s tau', 'Another rank correlation measure based on concordant and discordant pairs.']
  ],
  en: `Sometimes we cannot measure things, we can only rank them. Beauty, honesty, the taste of biryani, a singer's voice. For such cases Charles Spearman gave the rank correlation coefficient.
The formula is R equals one minus six times sum of d squared, divided by n into n squared minus one. Here d is the difference between the two ranks of each item.
Let us do an example. Two judges rank five singers in a school competition. Judge A gives one, two, three, four, five. Judge B gives two, one, four, three, five. The differences are minus one, plus one, minus one, plus one and zero. Squares are one, one, one, one and zero. Sum of d squared is four. Now six times four is twenty four. And n into n squared minus one is five into twenty four, a hundred and twenty. Twenty four divided by a hundred and twenty is zero point two. So R is one minus zero point two, which is zero point eight. High agreement. The judges only swapped neighbours.
A quick check: the sum of d, without squaring, is always zero. If it is not, you made a mistake.
If ranks are identical, R is plus one. If ranks are exactly reversed, like an IPL table turning upside down, R is minus one.
Ties are common. If two items share second and third place, both get two point five, the average. Then for each tie, add m into m squared minus one, divided by twelve, to the sum of d squared.
When to use it? For qualitative traits, for ranked data, and when data have outliers, because it is non parametric and robust. Karl Pearson uses actual values and is parametric.
Memory trick: one minus six d square by n n square minus one. Say it like a chant.
The trap: the denominator is n into n squared minus one, not n squared into n minus one.`,
  hi: `कभी कभी चीज़ों को measure नहीं कर सकते, सिर्फ rank कर सकते हैं। Beauty, honesty, biryani का taste, किसी singer की आवाज़। ऐसे cases के लिए Charles Spearman ने rank correlation coefficient दिया।
Formula है R बराबर one minus छह गुणा sum of d square, भाग n गुणा n square minus one। यहाँ d हर item के दो ranks का difference है।
एक example करते हैं। School competition में दो judges पाँच singers को rank देते हैं। Judge A देता है एक, दो, तीन, चार, पाँच। Judge B देता है दो, एक, चार, तीन, पाँच। Differences हैं minus one, plus one, minus one, plus one और zero। Squares हैं एक, एक, एक, एक और zero। Sum of d square है चार। अब छह गुणा चार चौबीस। और n गुणा n square minus one है पाँच गुणा चौबीस, यानी एक सौ बीस। चौबीस भाग एक सौ बीस है शून्य दशमलव दो। तो R है one minus शून्य दशमलव दो, यानी शून्य दशमलव आठ। High agreement। Judges ने बस पड़ोसियों को आपस में बदला।
एक quick check: d का sum, बिना square किए, हमेशा zero होता है। अगर नहीं है, तो गलती हुई है।
Ranks identical हों तो R plus one। Ranks बिल्कुल उल्टे हों, जैसे IPL table उलटी हो जाए, तो R minus one।
Ties आम हैं। अगर दो items दूसरे और तीसरे स्थान पर बराबर हैं, तो दोनों को दो दशमलव पाँच, यानी average rank। फिर हर tie के लिए m गुणा m square minus one, भाग बारह, sum of d square में जोड़िए।
कब use करें? Qualitative traits के लिए, ranked data के लिए, और जब data में outliers हों, क्योंकि यह non parametric और robust है। Karl Pearson actual values use करता है और parametric है।
Memory trick: one minus six d square by n n square minus one। इसे मंत्र की तरह बोलिए।
Trap: denominator n गुणा n square minus one है, n square गुणा n minus one नहीं।`
});

NEW('p2u5', { h: 'Using normal-curve areas (Z table)', hy: 1, html: `
<div class="formula">Z = (X − μ)/σ · Z has mean 0 and SD 1 (standard normal)</div>
<table><tr><th>Range</th><th>Area</th><th>Outside / tail</th></tr>
<tr><td>μ ± 1σ</td><td>68.27%</td><td>31.73% (15.87% each side)</td></tr>
<tr><td>μ ± 1.96σ</td><td>95%</td><td>5% (2.5% each side)</td></tr>
<tr><td>μ ± 2σ</td><td>95.45%</td><td>4.55%</td></tr>
<tr><td>μ ± 2.576σ</td><td>99%</td><td>1%</td></tr>
<tr><td>μ ± 3σ</td><td>99.73%</td><td>0.27%</td></tr></table>
<table><tr><th>From table (0 to Z)</th><th>Area</th></tr>
<tr><td>0 to 1</td><td>0.3413</td></tr><tr><td>0 to 1.5</td><td>0.4332</td></tr><tr><td>0 to 1.645</td><td>0.4500</td></tr><tr><td>0 to 1.96</td><td>0.4750</td></tr><tr><td>0 to 2</td><td>0.4772</td></tr><tr><td>0 to 3</td><td>0.49865</td></tr></table>
<div class="flow"><div>Standardise<small>Z = (X − μ)/σ</small></div><div>Sketch<small>shade the required area</small></div><div>Read table<small>area 0 to Z</small></div><div>Combine<small>add to / subtract from 0.5</small></div></div>
<div class="mini-grid"><div><b>P(Z &gt; z)</b>0.5 − area(0 to z)</div><div><b>P(Z &lt; z), z &gt; 0</b>0.5 + area(0 to z)</div><div><b>P(z₁ &lt; Z &lt; z₂), same side</b>Subtract the two areas</div><div><b>Opposite sides</b>Add the two areas</div></div>
<div class="box pyq"><b>PYQ (Dec 2023)</b><p>A firm's P/E ratio has Z = 1. Percentage of firms with a higher P/E: P(Z &gt; 1) = 0.5 − 0.3413 = 0.1587 = <b>15.87%</b>.</p></div>
<div class="box ex"><b>Worked examples: exam marks, μ = 60, σ = 10</b><p>P(X &gt; 75): Z = 1.5 → 0.5 − 0.4332 = <b>6.68%</b>.<br>P(50 &lt; X &lt; 70): Z = −1 to +1 → 0.3413 + 0.3413 = <b>68.26%</b>.<br>P(X &lt; 40): Z = −2 → 0.5 − 0.4772 = <b>2.28%</b>.<br>P(70 &lt; X &lt; 80): 0.4772 − 0.3413 = <b>13.59%</b>.</p></div>
<div class="box trap"><b>Trap</b><p>The table usually gives area from 0 to Z, not the tail. Total area = 1, each half = 0.5. Normal curve is asymptotic: P is never exactly zero far out. Properties: symmetric, unimodal, mean = median = mode, points of inflection at μ ± σ.</p></div>` }, {
  ex: [
    ['Board exam marks', 'Marks are normal with mean 60 and SD 10. A student scoring 75 has Z = 1.5. Only 6.68% of students score more than 75, so he is in roughly the top 7%. Z converts any marks into a common scale.'],
    ['Height of army recruits', 'If heights have mean 170 cm and SD 5 cm and the army needs at least 160 cm, Z = (160 − 170) ÷ 5 = −2. Below −2 lies 2.28%, so about 2–3 out of 100 applicants would be rejected for height.'],
    ['Delivery time of a food app', 'Delivery time averages 30 minutes with SD 5. A "late" order takes more than 35 minutes: Z = 1, so P = 15.87%. Roughly 1 in 6 orders is late, the same 15.87% as the PYQ.']
  ],
  w: [
    ['Standard normal', 'Normal distribution with mean 0 and SD 1.'],
    ['Z score', 'Number of SDs a value lies above or below the mean.'],
    ['Z table', 'Table of areas under the standard normal curve, usually from 0 to Z.'],
    ['Tail area', 'Area beyond a Z value; probability of more extreme values.'],
    ['Empirical rule', '68–95–99.7 rule for ±1, ±2, ±3 SD.'],
    ['Point of inflection', 'Where the curve changes from concave to convex; at μ ± σ.'],
    ['Symmetric', 'Both halves are mirror images; each half has area 0.5.'],
    ['Percentile', 'Value below which a given percent of observations fall.']
  ],
  en: `The normal curve is the famous bell. Most values sit in the middle and fewer at the ends. To use it, we change any value into a Z score. Z equals X minus mean, divided by standard deviation. It tells how many standard deviations a value is from the mean.
Remember the empirical rule, sixty eight, ninety five, ninety nine point seven. About sixty eight point two seven percent lies within one SD of the mean. About ninety five point four five percent within two SD. And ninety nine point seven three percent within three SD. Also, exactly ninety five percent lies within one point nine six SD.
The Z table usually gives the area from zero to Z. The area from zero to one is zero point three four one three. Each half of the curve is zero point five.
So, a UGC PYQ from December twenty twenty three. A firm's price earnings ratio has a Z value of one. What percent of firms have a higher ratio? Take zero point five minus zero point three four one three, which is zero point one five eight seven. Fifteen point eight seven percent. Easy marks.
Simple steps. Standardise, sketch and shade, read the table, then add or subtract from zero point five. For the right tail, zero point five minus the table area. If both Z values are on the same side, subtract the areas. If they are on opposite sides, add them.
Example. Exam marks with mean sixty and SD ten. Scoring above seventy five means Z is one point five. The table gives zero point four three three two. So zero point five minus that gives six point six eight percent. Between fifty and seventy is Z minus one to plus one, so sixty eight point two six percent.
Memory trick: half minus table for the tail.
The trap: the table is not the tail. Always check whether you need the area from zero or the area beyond.`,
  hi: `Normal curve वो famous bell है। ज़्यादातर values बीच में होती हैं और किनारों पर कम। इसे use करने के लिए हर value को Z score में बदलते हैं। Z बराबर X minus mean, भाग standard deviation। यह बताता है कि value mean से कितने standard deviations दूर है।
Empirical rule याद रखिए, अड़सठ, पंचानवे, निन्यानवे दशमलव सात। लगभग अड़सठ दशमलव दो सात percent mean से एक SD के अंदर। लगभग पंचानवे दशमलव चार पाँच percent दो SD के अंदर। और निन्यानवे दशमलव सात तीन percent तीन SD के अंदर। और exactly पंचानवे percent एक दशमलव नौ छह SD के अंदर।
Z table आमतौर पर zero से Z तक का area देती है। Zero से one तक का area है शून्य दशमलव तीन चार एक तीन। Curve का हर half शून्य दशमलव पाँच है।
तो दिसंबर दो हज़ार तेईस का UGC PYQ। एक firm के price earnings ratio का Z value one है। कितने percent firms का ratio इससे ज़्यादा है? शून्य दशमलव पाँच minus शून्य दशमलव तीन चार एक तीन, यानी शून्य दशमलव एक पाँच आठ सात। पंद्रह दशमलव आठ सात percent। आसान marks।
Simple steps। Standardise कीजिए, sketch बनाकर shade कीजिए, table पढ़िए, फिर शून्य दशमलव पाँच में जोड़िए या घटाइए। Right tail के लिए शून्य दशमलव पाँच minus table area। अगर दोनों Z values same side हों, तो areas घटाइए। Opposite sides हों, तो जोड़िए।
Example। Exam marks, mean साठ और SD दस। पचहत्तर से ज़्यादा मतलब Z एक दशमलव पाँच। Table देती है शून्य दशमलव चार तीन तीन दो। तो शून्य दशमलव पाँच minus वो, छह दशमलव छह आठ percent। पचास और सत्तर के बीच मतलब Z minus one से plus one, तो अड़सठ दशमलव दो छह percent।
Memory trick: tail के लिए half minus table।
Trap: table tail नहीं है। हमेशा check कीजिए कि zero से area चाहिए या उसके आगे का area।`
});
