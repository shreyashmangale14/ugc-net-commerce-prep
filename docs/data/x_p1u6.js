/* add-ons for p1u6 Logical Reasoning */
X('p1u6:0', {
  ex: [
    ['Chai stall claim (A vs O)', 'The chaiwala says "All my cups are clean" (A). You find one dirty cup, so "Some cups are not clean" (O) is true. One true O is enough to make the A claim false, because A and O are contradictories: exactly one of them is true.'],
    ['Cricket team (E vs I)', 'Coach says "No player in our team is injured" (E). The physio says "Some players are injured" (I). Both cannot be true and both cannot be false; one must be right. That is the contradictory pair E and I.'],
    ['Exam results (A and E, contrary)', '"All students passed" and "No student passed" can both be false at the same time, for example when 30 out of 40 pass. But they can never both be true. That is the contrary relation.'],
    ['Distribution in a WhatsApp group', '"All members of the family group are relatives" (A) tells you something about every member (subject distributed) but not about every relative (predicate undistributed), because many relatives are not in the group.']
  ],
  w: [
    ['Categorical proposition', 'A statement that relates two classes, a subject class S and a predicate class P.'],
    ['Quantity', 'Whether the statement is about all (universal) or some (particular) members.'],
    ['Quality', 'Whether the statement affirms (is) or denies (is not).'],
    ['Distributed term', 'A term about which the statement says something regarding every member of its class.'],
    ['Contradictory', 'Pair that always has opposite truth values: A and O, E and I.'],
    ['Contrary', 'A and E: cannot both be true, can both be false.'],
    ['Sub-contrary', 'I and O: cannot both be false, can both be true.'],
    ['Subalternation', 'Relation from universal to particular of the same quality: A to I, E to O. Truth flows down, falsity flows up.'],
    ['Undetermined', 'Truth value cannot be fixed from the given information.']
  ],
  en: `Let us understand categorical propositions with a simple idea. Every such sentence links two groups, a subject group and a predicate group. There are only four shapes. A means all S are P. E means no S is P. I means some S are P. O means some S are not P. A simple memory trick: A and I come from the Latin word affirmo, I affirm. E and O come from nego, I deny.
Now, distribution. A term is distributed when the sentence talks about every member of that group. Remember this line: universals distribute the subject, negatives distribute the predicate. So A distributes only S, E distributes both, I distributes none, and O distributes only P.
Next, the square of opposition. Picture A and E on top, I and O at the bottom. The diagonals are contradictories, A with O and E with I. They are like a light switch, exactly one is on. The top pair A and E are contraries. Both cannot be true, but both can be false. The bottom pair I and O are sub-contraries. Both cannot be false, but both can be true. And the vertical lines are subalternation. If the top is true, the bottom is true. If the bottom is false, the top is false. Truth flows down, falsity flows up.
Now the most common UGC pattern. They give you one statement as true and ask what is immediately false. If O is true, then A is false, and that is all you can say for sure. E and I stay undetermined. The trap is to think that if some birds are not mammals, then no birds are mammals. That does not follow.
Another favourite question asks which pairs cannot both be false but can both be true. That is I and O, the sub-contraries. Keep the four relations clear and these marks are yours.`,
  hi: `चलिए categorical propositions को आसान तरीके से समझते हैं। हर ऐसा sentence दो groups को जोड़ता है, एक subject group और एक predicate group. सिर्फ चार shapes होते हैं। A मतलब all S are P. E मतलब no S is P. I मतलब some S are P. O मतलब some S are not P. Trick याद रखिए: A और I आते हैं Latin word affirmo से, यानी मैं मानता हूँ। E और O आते हैं nego से, यानी मैं मना करता हूँ।
अब distribution. कोई term distributed तब है जब sentence उस group के हर member के बारे में बात करे। यह line याद कर लीजिए: universal subject को distribute करता है, negative predicate को distribute करता है। तो A सिर्फ S को distribute करता है, E दोनों को, I किसी को नहीं, और O सिर्फ P को।
अब square of opposition. सोचिए ऊपर A और E हैं, नीचे I और O. Diagonals contradictories हैं, A के साथ O और E के साथ I. ये light switch की तरह हैं, एक समय में ठीक एक ही on होगा। ऊपर वाला pair A और E contraries है। दोनों true नहीं हो सकते, पर दोनों false हो सकते हैं। नीचे वाला pair I और O sub-contraries है। दोनों false नहीं हो सकते, पर दोनों true हो सकते हैं। और vertical lines subalternation हैं। ऊपर true है तो नीचे true. नीचे false है तो ऊपर false. Truth नीचे बहता है, falsity ऊपर।
अब UGC का सबसे common pattern. वो एक statement true देते हैं और पूछते हैं कि कौन सा immediately false है। अगर O true है, तो A false है, और पक्का बस इतना ही कह सकते हैं। E और I undetermined रहते हैं। Trap यह है कि लोग सोचते हैं कि some birds are not mammals से no birds are mammals निकल आएगा। ऐसा नहीं होता।
एक और favourite question पूछता है कि कौन से pair दोनों false नहीं हो सकते पर दोनों true हो सकते हैं। वो है I और O, यानी sub-contraries. चारों relations clear रखिए, ये marks आपके हैं।`
});

X('p1u6:1', {
  ex: [
    ['Swiggy delivery (conversion of E)', '"No Swiggy rider is a robot" can be converted to "No robot is a Swiggy rider". Both say the same thing, so E converts simply and stays equivalent.'],
    ['Why A does not convert simply', '"All cricketers are sportspersons" is true. Its simple converse "All sportspersons are cricketers" is false, because footballers exist. You can only say "Some sportspersons are cricketers", which is conversion by limitation.'],
    ['Obversion at the kirana shop', '"All items on this shelf are imported" becomes, by obversion, "No item on this shelf is non-imported". Quality changes from affirmative to negative and P becomes non-P, but the meaning is the same.'],
    ['Contraposition in school', '"All toppers are hard workers" gives the contrapositive "All non-hard-workers are non-toppers". Both are equivalent: if you do not work hard, you are not a topper.']
  ],
  w: [
    ['Immediate inference', 'Drawing a conclusion from just one premise, without a second premise.'],
    ['Conversion', 'Interchanging subject and predicate.'],
    ['Obversion', 'Changing the quality (affirmative to negative or back) and replacing the predicate by its complement.'],
    ['Contraposition', 'Replacing subject with complement of predicate and predicate with complement of subject.'],
    ['Complement (non-P)', 'Everything that is not in class P.'],
    ['By limitation', 'A valid inference only after reducing universal to particular, for example A to I.'],
    ['Converse', 'The new proposition produced by conversion.'],
    ['Obverse', 'The new proposition produced by obversion.'],
    ['Equivalent', 'Two propositions that are always true together and false together.']
  ],
  en: `Today's topic is immediate inference. Immediate means you have only one statement, and from it you produce another statement that must also be true. Three tools do this: conversion, obversion and contraposition.
Conversion is the simplest. Just swap the subject and the predicate. It works for E and I. No dogs are cats becomes no cats are dogs. Some teachers are singers becomes some singers are teachers. But for A it fails. All cricketers are sportspersons cannot become all sportspersons are cricketers. You can only say some sportspersons are cricketers, and we call that conversion by limitation. For O, conversion is not valid at all.
Obversion is a two-step move. Change the quality, so affirmative becomes negative or negative becomes affirmative. Then replace P with non-P. All students are honest becomes no students are non-honest. The good news, obversion works for all four, A, E, I and O.
Contraposition is a swap plus complements. All S are P becomes all non-P are non-S. It is valid for A and O. For E it works only by limitation, and for I it is not valid. Here is a memory trick: conversion likes E and I, contraposition likes A and O. They are mirror images.
Think of it like a kirana shop label. All items on this shelf are imported. The obverse says no item here is non-imported. Same shelf, same meaning, just said differently.
What does UGC ask? Two things. First, a direct question like contraposition is not valid in which proposition, and the answer is I. Second, a set of four sentences and you must pick which are logically equivalent. For that, find the original, then check the converse, the obverse and the contrapositive one by one. The trap is to accept the simple converse of an A statement. Never do that.`,
  hi: `आज का topic है immediate inference. Immediate मतलब आपके पास सिर्फ एक statement है, और उससे आप दूसरा statement बनाते हैं जो ज़रूर true होगा। तीन tools हैं: conversion, obversion और contraposition.
Conversion सबसे आसान है। बस subject और predicate की जगह बदल दीजिए। यह E और I के लिए काम करता है। No dogs are cats बन जाता है no cats are dogs. Some teachers are singers बन जाता है some singers are teachers. पर A के लिए यह fail होता है। All cricketers are sportspersons से all sportspersons are cricketers नहीं बनता। आप सिर्फ कह सकते हैं some sportspersons are cricketers, इसे conversion by limitation कहते हैं। O के लिए conversion बिल्कुल valid नहीं है।
Obversion दो step का move है। पहले quality बदलिए, यानी affirmative को negative या negative को affirmative. फिर P की जगह non-P लिखिए। All students are honest बन जाता है no students are non-honest. अच्छी खबर यह है कि obversion चारों के लिए काम करता है, A, E, I और O.
Contraposition है swap और साथ में complements. All S are P बन जाता है all non-P are non-S. यह A और O के लिए valid है। E के लिए सिर्फ limitation से, और I के लिए valid नहीं है। Trick याद रखिए: conversion को E और I पसंद हैं, contraposition को A और O पसंद हैं। दोनों mirror images हैं।
इसे kirana shop के label की तरह सोचिए। All items on this shelf are imported. इसका obverse कहता है no item here is non-imported. वही shelf, वही meaning, बस अलग तरीके से कहा गया।
UGC क्या पूछता है? दो चीज़ें। पहला, direct question जैसे contraposition किस proposition में valid नहीं है, जवाब है I. दूसरा, चार sentences देकर पूछते हैं कि कौन से logically equivalent हैं। उसके लिए original पहचानिए, फिर converse, obverse और contrapositive एक एक करके check कीजिए। Trap यह है कि A statement का simple converse मान लेना। ऐसा कभी मत कीजिए।`
});

X('p1u6:2', {
  ex: [
    ['Barbara at home (AAA-1)', 'All fruits in our fridge are fresh (M is P). All mangoes in the house are in the fridge (S is M). So all mangoes in the house are fresh (S is P). Middle term "in the fridge" links the two, so the conclusion is valid.'],
    ['Undistributed middle on WhatsApp', '"All terrorists use phones. All my neighbours use phones. So my neighbours are terrorists." The middle term "phone users" is never distributed, so the argument is invalid (AAA-2).'],
    ['Two negatives give nothing', '"No teacher is lazy. No lazy person is rich." You cannot conclude anything about teachers and rich people. Two negative premises: fallacy of exclusive premises.'],
    ['Four terms by double meaning', '"A bank is beside the river. SBI is a bank. So SBI is beside the river." "Bank" has two senses, so there are really four terms.']
  ],
  w: [
    ['Syllogism', 'A deductive argument with two premises and one conclusion.'],
    ['Major term', 'Predicate of the conclusion (P).'],
    ['Minor term', 'Subject of the conclusion (S).'],
    ['Middle term', 'The term that appears in both premises but not in the conclusion (M).'],
    ['Mood', 'The letters of the three propositions in order, such as AAA or EIO.'],
    ['Figure', 'The position of the middle term in the two premises (1 to 4).'],
    ['Illicit major or minor', 'Error when a term is distributed in the conclusion but not in its premise.'],
    ['Exclusive premises', 'Fallacy of having two negative premises.'],
    ['Existential fallacy', 'Drawing a particular conclusion from two universal premises in the modern (Boolean) view.']
  ],
  en: `A syllogism is like a bridge with two pillars. The two premises are the pillars and the conclusion is the road on top. The middle term is the cement that joins both pillars. If the cement is weak, the bridge falls.
There are three terms. The major term is the predicate of the conclusion. The minor term is the subject of the conclusion. The middle term appears in both premises and disappears in the conclusion. A small trap here, UGC once asked if the predicate of the conclusion is the minor term. No, it is the major term.
Now the rules. The middle term must be distributed at least once. If it is not, you get the undistributed middle. Any term distributed in the conclusion must be distributed in its premise, or you get illicit major or illicit minor. Two negative premises give no conclusion, that is exclusive premises. If one premise is negative, the conclusion must be negative. And there must be exactly three terms, otherwise it is the fallacy of four terms.
Mood is simply the three letters, like AAA. Figure is where the middle term sits. In figure one, the middle is subject of the major premise and predicate of the minor premise. In figure two, the middle is the predicate in both. Memory trick: think of the shape of a shirt collar for the four figures, or just remember one, two, three, four as M P S M, P M S M, M P M S, P M M S.
Famous valid ones are Barbara, AAA-1, and Celarent, EAE-1. Now the December 2025 trap. AAA-2 is invalid, but not because of exclusive premises, since both premises are affirmative. It is invalid because the middle term is the predicate of two A statements, so it is never distributed. That is the undistributed middle. Read the reason carefully, because UGC loves assertion and reason questions where the assertion is right but the reason is wrong.`,
  hi: `Syllogism को एक bridge की तरह सोचिए जिसके दो pillars हैं। दो premises pillars हैं और conclusion ऊपर की road है। Middle term वो cement है जो दोनों pillars को जोड़ता है। Cement कमज़ोर तो bridge गिर जाएगा।
तीन terms होते हैं। Major term conclusion का predicate है। Minor term conclusion का subject है। Middle term दोनों premises में आता है और conclusion में गायब हो जाता है। यहाँ एक छोटा trap, UGC ने एक बार पूछा कि क्या conclusion का predicate minor term है। नहीं, वो major term है।
अब rules. Middle term कम से कम एक बार distributed होना चाहिए। नहीं हुआ तो undistributed middle. जो term conclusion में distributed है, वो अपने premise में भी distributed होना चाहिए, वरना illicit major या illicit minor. दो negative premises से कोई conclusion नहीं निकलता, इसे exclusive premises कहते हैं। एक premise negative है तो conclusion भी negative होगा। और ठीक तीन terms होने चाहिए, वरना fallacy of four terms.
Mood बस तीन letters हैं, जैसे AAA. Figure बताता है कि middle term कहाँ बैठा है। Figure one में middle term major premise का subject और minor premise का predicate है। Figure two में middle दोनों में predicate है। Trick: बस याद कर लीजिए M P S M, P M S M, M P M S, P M M S, यानी figure one से four.
Famous valid forms हैं Barbara यानी AAA-1, और Celarent यानी EAE-1. अब December 2025 का trap. AAA-2 invalid है, पर exclusive premises की वजह से नहीं, क्योंकि दोनों premises affirmative हैं। यह invalid है क्योंकि middle term दो A statements का predicate है, तो वो कभी distributed नहीं होता। यह undistributed middle है। Reason ध्यान से पढ़िए, क्योंकि UGC को assertion और reason वाले questions पसंद हैं जहाँ assertion सही होता है पर reason गलत।`
});

X('p1u6:3', {
  ex: [
    ['Post hoc after a cricket match', '"I wore my blue shirt and India won. So my blue shirt makes India win." The win came after the shirt, but the shirt did not cause it. That is false cause (post hoc).'],
    ['Ad hominem in a society meeting', 'Mrs Sharma proposes rainwater harvesting. Someone replies, "She cannot even manage her own kitchen, ignore her idea." This attacks the person, not the proposal, so it is ad hominem.'],
    ['Composition at the dhaba', '"Every ingredient in this dish is tasty, so the dish will be tasty." Good parts do not guarantee a good whole. That is the fallacy of composition, like the Qutub Minar PYQ.'],
    ['Slippery slope from parents', '"If you get a phone now, you will stop studying, fail the board exam and never get a job." One step is assumed to lead to a chain of disasters without proof.']
  ],
  w: [
    ['Informal fallacy', 'An error in the content or meaning of an argument, not in its form.'],
    ['Ad hominem', 'Latin "to the person": attacking the arguer instead of the argument.'],
    ['Post hoc ergo propter hoc', 'Latin "after this, therefore because of this": false cause.'],
    ['Petitio principii', 'Begging the question: the conclusion is hidden inside a premise.'],
    ['Ad populum', 'Appeal to popularity: "everyone believes it, so it is true".'],
    ['Ad verecundiam', 'Appeal to an authority who is not an expert on the issue.'],
    ['Ad ignorantiam', 'Appeal to ignorance: "not proved false, so true".'],
    ['Equivocation', 'Using a word in two different meanings in one argument.'],
    ['Red herring', 'Diverting attention to an unrelated issue.'],
    ['Straw man', 'Twisting the opponent\'s view into a weak version and attacking that.']
  ],
  en: `A fallacy is a mistake in reasoning that looks convincing. Informal fallacies are mistakes in the content, not in the shape of the argument. UGC asks one fallacy question in almost every paper, so let us make them easy.
Start with ad hominem, which means to the person. Instead of answering the argument, you attack the speaker. You cannot talk about women's rights because you have no sympathy. That was a June 2025 question, and the answer was ad hominem.
Next, false cause. Something happened after something else, so you assume the first caused the second. More laws were passed and crime went up, so remove the laws to reduce crime. That was December 2023. The reasoning assumes laws caused crime, which is false cause.
Composition and division are a pair. Composition goes from parts to whole. Molecules move, the Qutub Minar is made of molecules, so the Qutub Minar moves. Division goes from whole to parts. The team is the best, so every player is the best.
Hasty generalisation means a big conclusion from tiny evidence. One Bengaluru auto driver cheated me, so all Bengaluru autos cheat. Slippery slope means one small step will surely lead to disaster. Straw man means you twist someone's view and then attack the weaker version. Red herring means you change the topic. Begging the question means the conclusion is already sitting in the premise. Equivocation means one word used in two senses.
Then the Latin appeals. Ad populum is appeal to the crowd. Ad verecundiam is appeal to a wrong authority, like a film star advising on medicine. Ad ignorantiam says nobody proved ghosts do not exist, so ghosts exist.
Memory trick: ask three questions. Is the person attacked? Ad hominem. Is time confused with cause? False cause. Are parts and whole mixed? Composition or division. The trap is to confuse hasty generalisation with composition. Generalisation is about many members of a class, composition is about parts of one whole.`,
  hi: `Fallacy reasoning की वो गलती है जो देखने में convincing लगती है। Informal fallacies content की गलतियाँ हैं, argument के shape की नहीं। UGC लगभग हर paper में एक fallacy question पूछता है, तो इन्हें आसान बना लेते हैं।
शुरू करते हैं ad hominem से, मतलब to the person. Argument का जवाब देने के बजाय आप बोलने वाले पर attack करते हैं। आप women's rights पर बात नहीं कर सकते क्योंकि आप में sympathy नहीं है। यह June 2025 का question था, और answer था ad hominem.
अब false cause. कोई चीज़ किसी दूसरी चीज़ के बाद हुई, तो आप मान लेते हैं कि पहली ने दूसरी को cause किया। ज़्यादा laws बने और crime बढ़ा, तो crime कम करने के लिए laws हटा दो। यह December 2023 का question था। यहाँ मान लिया गया कि laws ने crime बढ़ाया, यही false cause है।
Composition और division एक pair हैं। Composition parts से whole की तरफ जाता है। Molecules move करते हैं, Qutub Minar molecules से बना है, तो Qutub Minar move करता है। Division whole से parts की तरफ जाता है। Team best है, तो हर player best है।
Hasty generalisation मतलब छोटे evidence से बड़ा conclusion. एक auto वाले ने cheat किया, तो सारे auto वाले cheat करते हैं। Slippery slope मतलब एक छोटा step ज़रूर disaster तक ले जाएगा। Straw man मतलब किसी के view को तोड़ मरोड़ कर weak बनाओ और फिर उस पर attack करो। Red herring मतलब topic बदल देना। Begging the question मतलब conclusion पहले से premise में बैठा है। Equivocation मतलब एक word दो meanings में।
फिर Latin appeals. Ad populum मतलब भीड़ की appeal. Ad verecundiam मतलब गलत authority, जैसे film star medicine की advice दे। Ad ignorantiam कहता है किसी ने prove नहीं किया कि भूत नहीं होते, तो भूत होते हैं।
Trick: तीन सवाल पूछिए। क्या person पर attack है? Ad hominem. क्या time को cause समझ लिया? False cause. क्या parts और whole mix हुए? Composition या division. Trap है hasty generalisation और composition में confusion. Generalisation class के कई members के बारे में है, composition एक whole के parts के बारे में।`
});

X('p1u6:4', {
  ex: [
    ['Smoke from the neighbour\'s kitchen (anumana)', 'You see smoke coming from the neighbour\'s window and infer that something is cooking on the fire. Paksha is the house, hetu is smoke, sadhya is fire. This is inference, not perception, because you did not see the fire.'],
    ['Upamana at a zoo', 'A villager is told "a gavaya (wild ox) looks like a cow". Later in the forest he sees such an animal and recognises it as a gavaya. Knowledge by comparison is upamana.'],
    ['Arthapatti: the fat cousin', 'Your cousin keeps gaining weight but never eats at lunch or at office. You postulate that he must be eating at night. Explaining an apparent conflict this way is arthapatti.'],
    ['Shabda: doctor\'s advice', 'You accept that a medicine should be taken after food because your trusted doctor says so. Knowledge from the words of a reliable person (apta) is shabda.']
  ],
  w: [
    ['Pramana', 'A valid means or source of knowledge.'],
    ['Pratyaksha', 'Perception through the senses.'],
    ['Anumana', 'Inference: knowing something unseen through a sign that is invariably connected with it.'],
    ['Upamana', 'Comparison or analogy as a source of knowledge.'],
    ['Shabda', 'Verbal testimony of a trustworthy person or scripture.'],
    ['Paksha', 'The subject where something is to be proved (the hill); like the minor term.'],
    ['Sadhya', 'What is to be proved (fire); like the major term.'],
    ['Hetu or linga', 'The reason or mark (smoke); like the middle term.'],
    ['Hetvabhasa', 'A fallacious reason: a hetu that looks valid but is not.'],
    ['Svarthanumana and pararthanumana', 'Inference for oneself, and inference stated for others in five steps.']
  ],
  en: `Indian logic is easier than it sounds. The Nyaya school asks one question: how do we validly know something? The answer is pramanas, the means of knowledge. Nyaya accepts four. Pratyaksha is perception, seeing with your own eyes. Anumana is inference. Upamana is comparison. Shabda is the word of a reliable person. Two more come from other schools. Arthapatti, or postulation, is accepted by Mimamsa and Vedanta. Anupalabdhi, or non-perception, is accepted by Bhatta Mimamsa and Advaita.
Now anumana, the star of this unit. The classic example is the hill. There is smoke on the hill, so there is fire on the hill. The hill is the paksha, like the minor term. Fire is the sadhya, like the major term. Smoke is the hetu, like the middle term. And the rule, wherever there is smoke there is fire, is called vyapti.
When you infer for yourself, it is svarthanumana. When you explain it to others, you use the five-step form called pararthanumana. Pratijna, the hill has fire. Hetu, because it has smoke. Udaharana, wherever smoke, there is fire, like in a kitchen. Upanaya, this hill has such smoke. Nigamana, therefore the hill has fire. Memory trick: P H U U N, promise, hint, usual example, apply, now conclude.
When the hetu is faulty, it is called hetvabhasa, which literally means a reason that only appears to be a reason. There are five: savyabhichara, viruddha, satpratipaksha, asiddha and badhita.
What does UGC ask? Which pramana is used in "the world is an effect, so it has an intelligent cause". The answer is inference, because we go from an effect we see to a cause we do not see. Another trap from December 2023: sound is eternal because it is audible. It is fallacious, but the reason is too narrow, not too wide. Audibility is found only in sound itself, so it is asadharana.`,
  hi: `Indian logic जितना मुश्किल सुनाई देता है, उतना है नहीं। Nyaya school एक सवाल पूछता है: हम किसी चीज़ को validly कैसे जानते हैं? जवाब है pramanas, यानी knowledge के साधन। Nyaya चार मानता है। Pratyaksha यानी perception, अपनी आँखों से देखना। Anumana यानी inference. Upamana यानी comparison. Shabda यानी किसी भरोसेमंद व्यक्ति के शब्द। दो और दूसरे schools से आते हैं। Arthapatti यानी postulation, जिसे Mimamsa और Vedanta मानते हैं। Anupalabdhi यानी non-perception, जिसे Bhatta Mimamsa और Advaita मानते हैं।
अब anumana, इस unit का star. Classic example है पहाड़। पहाड़ पर धुआँ है, तो पहाड़ पर आग है। पहाड़ है paksha, minor term की तरह। आग है sadhya, major term की तरह। धुआँ है hetu, middle term की तरह। और rule, जहाँ धुआँ वहाँ आग, इसे vyapti कहते हैं।
जब आप खुद के लिए infer करते हैं तो वो svarthanumana है। जब दूसरों को समझाते हैं तो पाँच step वाला form, pararthanumana. Pratijna, पहाड़ पर आग है। Hetu, क्योंकि धुआँ है। Udaharana, जहाँ धुआँ वहाँ आग, जैसे रसोई में। Upanaya, इस पहाड़ पर वैसा धुआँ है। Nigamana, इसलिए पहाड़ पर आग है। Trick: P H U U N, क्रम याद रखिए।
जब hetu गलत हो, तो उसे hetvabhasa कहते हैं, मतलब ऐसा reason जो सिर्फ reason जैसा दिखता है। पाँच हैं: savyabhichara, viruddha, satpratipaksha, asiddha और badhita.
UGC क्या पूछता है? World is an effect, so it has an intelligent cause, इसमें कौन सा pramana है? जवाब है inference, क्योंकि हम दिखने वाले effect से न दिखने वाले cause तक जाते हैं। December 2023 का trap: sound is eternal because it is audible. यह fallacious है, पर reason बहुत narrow है, wide नहीं। Audibility सिर्फ sound में ही मिलती है, इसलिए यह asadharana है।`
});

X('p1u6:5', {
  ex: [
    ['Denotation in a thali', '"Paneer butter masala" applies to one dish, "paneer dishes" to more, "North Indian dishes" to even more, "food" to the most. As the group grows (denotation up), the list of shared qualities shrinks (connotation down).'],
    ['Analogy: worker and tool', 'Tailor : Needle :: Carpenter : Saw. The relation is worker to the tool he uses. First find the relation in the given pair, then pick the option with the same relation.'],
    ['Venn diagram for a class', 'In a class of 40, 25 play cricket, 20 play football and 10 play both. Using a Venn diagram, cricket only = 15, football only = 10, both = 10, so 35 play at least one and 5 play neither.']
  ],
  w: [
    ['Denotation (extension)', 'The set of objects to which a term applies.'],
    ['Connotation (intension)', 'The set of qualities that a term implies.'],
    ['Inverse variation', 'As denotation increases, connotation decreases, and vice versa.'],
    ['Genus and species', 'Wider class (genus) and narrower class within it (species).'],
    ['Analogy', 'A comparison based on a similar relationship between two pairs.'],
    ['Venn diagram', 'Overlapping circles that show relations between classes.'],
    ['Shading', 'In a Venn diagram, marks a region as empty (used for A and E).'],
    ['Cross (×)', 'In a Venn diagram, marks that at least one member exists (used for I and O).']
  ],
  en: `This section has three small tools. Denotation, analogy and Venn diagrams.
Denotation is how many things a word points to. Connotation is the list of qualities the word carries. They move in opposite directions, like a seesaw. Take chess. Chess is a narrow term with many specific qualities. Board games is wider. Indoor games is wider still. Sports is the widest. So in increasing denotation, the order is chess, board games, indoor games, sports. That exact question came in June 2025. If they ask increasing connotation, just reverse the order. Memory trick: more members, fewer features.
Now analogy. An analogy question gives a pair and asks you to find another pair with the same relation. Doctor is to hospital as teacher is to school, that is worker and workplace. Pen is to write as knife is to cut, that is tool and function. The secret is to make a short sentence for the first pair, like a tailor uses a needle. Then test each option in the same sentence. A carpenter uses a saw fits. A carpenter uses wood does not fit as well, because wood is material, not a tool.
Venn diagrams are pictures for propositions. Draw circles for S and P. For A, all S are P, shade the part of S outside P. For E, no S is P, shade the overlap. For I, put a cross in the overlap. For O, put a cross in S outside P. To test a syllogism, draw three circles, put the universals first because shading is certain, then the particulars. If the conclusion is already shown, the argument is valid.
In counting questions, always use total equals A plus B minus both, plus neither.
The trap in this section is ordering. Read whether they want increasing or decreasing, and denotation or connotation. One word changes the answer completely.`,
  hi: `इस section में तीन छोटे tools हैं। Denotation, analogy और Venn diagrams.
Denotation मतलब एक word कितनी चीज़ों की तरफ इशारा करता है। Connotation मतलब उस word में कौन कौन सी qualities हैं। दोनों उल्टी दिशा में चलते हैं, seesaw की तरह। Chess लीजिए। Chess narrow term है, इसमें बहुत specific qualities हैं। Board games उससे wide है। Indoor games और wide. Sports सबसे wide. तो increasing denotation का order है chess, board games, indoor games, sports. यही question June 2025 में आया था। अगर increasing connotation पूछें तो order उल्टा कर दीजिए। Trick: ज़्यादा members, कम features.
अब analogy. Analogy question एक pair देता है और ऐसा दूसरा pair ढूँढने को कहता है जिसमें same relation हो। Doctor और hospital, जैसे teacher और school, यानी worker और workplace. Pen और write, जैसे knife और cut, यानी tool और function. Secret यह है कि पहले pair के लिए एक छोटा sentence बनाइए, जैसे tailor needle use करता है। फिर हर option को उसी sentence में डालकर देखिए। Carpenter saw use करता है, fit होता है। Carpenter wood use करता है, उतना fit नहीं, क्योंकि wood material है, tool नहीं।
Venn diagrams propositions की picture हैं। S और P के circles बनाइए। A के लिए, S का वो हिस्सा जो P के बाहर है, shade कीजिए। E के लिए overlap shade कीजिए। I के लिए overlap में cross लगाइए। O के लिए S में, P के बाहर, cross लगाइए। Syllogism test करने के लिए तीन circles बनाइए, पहले universals डालिए क्योंकि shading पक्की होती है, फिर particulars. अगर conclusion पहले से दिख रहा है, तो argument valid है।
Counting questions में हमेशा formula: total बराबर A plus B minus both, plus neither.
इस section का trap है ordering. ध्यान से पढ़िए कि increasing पूछा है या decreasing, और denotation पूछा है या connotation. एक word पूरा answer बदल देता है।`
});

/* ---------------- NEW SECTIONS ---------------- */

NEW('p1u6', { h: 'Structure of arguments: premise, conclusion and indicator words', hy: 1, html: `
<p>An <b>argument</b> is a group of statements in which some statements (<b>premises</b>) are offered as reasons to accept another statement (the <b>conclusion</b>). Only statements (sentences that are either true or false) can be premises or conclusions; questions, commands and exclamations cannot.</p>
<div class="vs"><div><h4>Premise indicators</h4><p class="small">since, because, for, as, given that, inasmuch as, owing to, in view of the fact that, may be inferred from</p></div><div><h4>Conclusion indicators</h4><p class="small">therefore, hence, thus, so, consequently, accordingly, it follows that, which proves that, we may conclude that</p></div></div>
<div class="box trick"><b>Find the conclusion first</b><p>Ask: "What is the writer trying to make me believe?" That is the conclusion. Then ask: "Why should I believe it?" Those are the premises. The conclusion can come first, last or in the middle.</p></div>
<table><tr><th>Item</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Standard form</td><td>Premises listed first, conclusion last, marked ∴</td><td>P1, P2 ∴ C</td></tr>
<tr><td>Simple argument</td><td>One conclusion supported directly by premises</td><td>Smoke, so fire</td></tr>
<tr><td>Complex (chain) argument</td><td>A sub-conclusion becomes a premise for the main conclusion</td><td>A so B; B so C</td></tr>
<tr><td>Enthymeme</td><td>An argument with an unstated premise or conclusion</td><td>"He is a CA, so he knows accounting" (hidden: all CAs know accounting)</td></tr>
</table>
<p><b>Not arguments</b> (no claim that something follows): simple reports, illustrations, explanations, warnings, loosely associated statements and plain conditional (if…then) sentences.</p>
<div class="vs"><div><h4>Argument</h4><p class="small">Tries to prove THAT something is true. "The roads are wet, so it must have rained."</p></div><div><h4>Explanation</h4><p class="small">Accepts the fact and tells WHY it happened. "The roads are wet because it rained last night."</p></div></div>
<div class="box trap"><b>"Because" does not always mean argument</b><p>"Because" in an explanation gives a cause, not a premise. Also, an argument is <b>valid or invalid</b> (or strong/weak); a single statement is <b>true or false</b>. Never call a statement valid.</p></div>
`}, {
  ex: [
    ['Mother\'s argument at breakfast', '"You have an exam today, so eat a proper breakfast." Premise: you have an exam today. Conclusion: eat a proper breakfast. The word "so" is the conclusion indicator.'],
    ['Hidden premise (enthymeme) at the railway station', '"The Rajdhani is late, since there is fog in the north." The unstated premise is "fog in the north delays trains". Arguments in daily life often hide one premise.'],
    ['Explanation, not argument', '"The milk turned sour because it was kept outside the fridge." Nobody is trying to prove that the milk is sour; we already know it. The sentence explains why, so it is an explanation.'],
    ['Chain argument on salary day', '"Salary is credited, so I can pay the rent. Since the rent is paid, the landlord will not call." The first conclusion becomes the premise for the second: a complex argument.']
  ],
  w: [
    ['Argument', 'A set of statements where premises are given as support for a conclusion.'],
    ['Premise', 'A statement given as a reason or evidence.'],
    ['Conclusion', 'The statement that the premises are meant to support.'],
    ['Indicator word', 'A word like "therefore" or "because" that signals a conclusion or a premise.'],
    ['Proposition', 'The meaning of a statement that can be true or false.'],
    ['Enthymeme', 'An argument with a missing (unstated) premise or conclusion.'],
    ['Standard form', 'Writing premises first and the conclusion last.'],
    ['Inference', 'The mental step of moving from premises to a conclusion.'],
    ['Explanation', 'Statements that tell why an accepted fact happened, not that it is true.']
  ],
  en: `Let us start at the very base of logic, the structure of an argument. In daily language, an argument means a fight. In logic, an argument is simply a set of statements where some statements give reasons, and one statement is supported by those reasons. The reasons are called premises. The statement they support is the conclusion.
Only statements can be premises or conclusions. A statement is a sentence that can be true or false. Questions like "are you coming", orders like "close the door", and exclamations like "wow" are not statements.
How do you spot the parts? Look for indicator words. Words like therefore, hence, thus, so, consequently and it follows that point to the conclusion. Words like since, because, for, as and given that point to a premise. Think of them as road signs. Therefore says the destination is coming. Because says here is the reason.
But road signs are not always there. Then ask yourself, what is the speaker trying to make me believe? That is the conclusion. Why should I believe it? Those are the premises. And remember, the conclusion can sit at the start, in the middle or at the end.
Sometimes one premise is hidden. He is a chartered accountant, so he knows accounting. The hidden premise is that all chartered accountants know accounting. Such an argument is called an enthymeme.
Now an important difference, argument versus explanation. The milk is sour because it was kept outside. Nobody is proving the milk is sour. We already know it. We are only telling why. So that is an explanation, even though it uses the word because.
What does UGC ask? They give a passage and ask which sentence is the conclusion, or which statement is a premise, or whether a passage is an argument at all. The trap is to treat every because as a premise. Also remember the vocabulary. Statements are true or false. Arguments are valid or invalid. Never mix the two.`,
  hi: `चलिए logic की बिल्कुल नींव से शुरू करते हैं, argument का structure. रोज़ की भाषा में argument मतलब झगड़ा। Logic में argument बस statements का एक set है, जहाँ कुछ statements reasons देते हैं, और एक statement उन reasons से support होता है। Reasons को premises कहते हैं। जिसे support मिलता है वो conclusion है।
सिर्फ statements ही premise या conclusion बन सकते हैं। Statement वो sentence है जो true या false हो सके। "क्या तुम आ रहे हो" जैसे questions, "दरवाज़ा बंद करो" जैसे orders, और "वाह" जैसे exclamations statements नहीं हैं।
Parts कैसे पहचानें? Indicator words देखिए। Therefore, hence, thus, so, consequently और it follows that conclusion की तरफ इशारा करते हैं। Since, because, for, as और given that premise की तरफ इशारा करते हैं। इन्हें road signs समझिए। Therefore कहता है मंज़िल आने वाली है। Because कहता है यह रहा reason.
पर road signs हमेशा नहीं होते। तब खुद से पूछिए, बोलने वाला मुझसे क्या मनवाना चाहता है? वही conclusion है। मैं क्यों मानूँ? वो premises हैं। और याद रखिए, conclusion शुरुआत में, बीच में या आखिर में कहीं भी हो सकता है।
कभी कभी एक premise छुपा होता है। वो chartered accountant है, तो उसे accounting आती है। छुपा premise है कि सभी chartered accountants को accounting आती है। ऐसे argument को enthymeme कहते हैं।
अब एक ज़रूरी फर्क, argument और explanation. दूध खट्टा हो गया क्योंकि वो बाहर रखा था। यहाँ कोई prove नहीं कर रहा कि दूध खट्टा है। वो तो हमें पता है। हम सिर्फ बता रहे हैं कि क्यों। तो यह explanation है, भले ही इसमें because word है।
UGC क्या पूछता है? एक passage देकर पूछते हैं कि conclusion कौन सा sentence है, या कौन सा statement premise है, या passage argument है भी या नहीं। Trap यह है कि हर because को premise मान लेना। और vocabulary याद रखिए। Statements true या false होते हैं। Arguments valid या invalid होते हैं। दोनों को कभी mix मत कीजिए।`
});

NEW('p1u6', { h: 'Deductive vs inductive reasoning: validity, soundness, strength', hy: 1, html: `
<div class="vs"><div><h4>Deductive</h4><p class="small">Claims the conclusion follows <b>necessarily</b>. General → particular (usually). Judged as <b>valid / invalid</b>. Conclusion adds no new information beyond the premises. Example: All men are mortal; Ram is a man; ∴ Ram is mortal.</p></div><div><h4>Inductive</h4><p class="small">Claims the conclusion is <b>probably</b> true. Particular → general (usually). Judged as <b>strong / weak</b>. Conclusion goes beyond the premises (ampliative). Example: Every crow seen so far is black; ∴ all crows are black.</p></div></div>
<table><tr><th>Term</th><th>Applies to</th><th>Meaning</th></tr>
<tr><td>Valid</td><td>Deductive</td><td>Impossible for premises to be true and conclusion false (depends on FORM)</td></tr>
<tr><td>Sound</td><td>Deductive</td><td>Valid + all premises actually true</td></tr>
<tr><td>Strong</td><td>Inductive</td><td>If premises true, conclusion is probably true</td></tr>
<tr><td>Cogent</td><td>Inductive</td><td>Strong + all premises actually true</td></tr>
</table>
<div class="box tip"><b>Validity vs truth: the only forbidden combination</b><p>A valid argument may have false premises and a false conclusion ("All fish fly; a cow is a fish; ∴ a cow flies" is valid but unsound). The one thing a valid argument can NEVER have is <b>true premises + false conclusion</b>.</p></div>
<table><tr><th>Common deductive forms</th><th>Pattern</th><th>Status</th></tr>
<tr><td>Modus ponens</td><td>If p then q; p ∴ q</td><td>Valid</td></tr>
<tr><td>Modus tollens</td><td>If p then q; not q ∴ not p</td><td>Valid</td></tr>
<tr><td>Hypothetical syllogism</td><td>If p then q; if q then r ∴ if p then r</td><td>Valid</td></tr>
<tr><td>Disjunctive syllogism</td><td>p or q; not p ∴ q</td><td>Valid</td></tr>
<tr><td>Affirming the consequent</td><td>If p then q; q ∴ p</td><td>Invalid (formal fallacy)</td></tr>
<tr><td>Denying the antecedent</td><td>If p then q; not p ∴ not q</td><td>Invalid (formal fallacy)</td></tr>
</table>
<div class="mini-grid"><div><b>Generalisation</b>sample → whole population</div><div><b>Analogy</b>A and B alike in many ways → alike in one more</div><div><b>Causal inference</b>cause ↔ effect (Mill's methods)</div><div><b>Prediction</b>past pattern → future event</div><div><b>Statistical</b>"90% of X are Y, so this X is probably Y"</div><div><b>Sign / authority</b>reliable sign or expert → conclusion</div></div>
<div class="box ex"><b>J.S. Mill's methods of causal induction</b><p>Agreement (common factor in all cases), Difference (only difference between a case with and without the effect), Joint method, Residues (subtract known causes; the rest causes the rest), Concomitant variation (they vary together, e.g., more fertiliser, more yield).</p></div>
<div class="box trap"><b>Traps</b><p>"General to particular" is only a rule of thumb: "Some students are toppers" style syllogisms are still deductive, and predicting one future case from past cases is inductive. Decide by the <b>claim of necessity</b>, not by direction. Adding premises can weaken or strengthen induction, but cannot make a valid deduction invalid.</p></div>
`}, {
  ex: [
    ['Deduction with an ATM', 'If your card PIN is wrong, the ATM will refuse cash. The ATM did not refuse; it gave cash. So the PIN was not wrong. This is modus tollens, and the conclusion follows necessarily.'],
    ['Induction at the mango market', 'You taste 5 mangoes from a crate of 100 and all are sweet, so you conclude the whole crate is sweet. The conclusion is probable, not certain. Tasting 30 would make the argument stronger.'],
    ['Valid but unsound', '"All Mumbai locals are free. The Virar fast is a Mumbai local. So the Virar fast is free." The form is perfect (valid), but the first premise is false, so it is unsound.'],
    ['Affirming the consequent on exam day', '"If I study, I pass. I passed. So I studied." Maybe you passed because the paper was easy. Getting the consequent does not prove the antecedent.']
  ],
  w: [
    ['Deductive argument', 'One that claims its conclusion follows with certainty from its premises.'],
    ['Inductive argument', 'One that claims its conclusion is probably true given its premises.'],
    ['Validity', 'Property of a deductive argument whose form makes a false conclusion impossible when the premises are true.'],
    ['Soundness', 'A valid argument whose premises are all true.'],
    ['Strength', 'Degree to which inductive premises make the conclusion probable.'],
    ['Cogency', 'A strong inductive argument with true premises.'],
    ['Antecedent', 'The "if" part of a conditional statement.'],
    ['Consequent', 'The "then" part of a conditional statement.'],
    ['Modus ponens', 'Latin "mode that affirms": if p then q, p, so q.'],
    ['Modus tollens', 'Latin "mode that denies": if p then q, not q, so not p.'],
    ['Ampliative', 'Adds new information beyond the premises; typical of induction.']
  ],
  en: `There are two big families of reasoning, deductive and inductive. Here is the cleanest way to tell them apart. Deduction says, if my premises are true, my conclusion must be true. Induction says, if my premises are true, my conclusion is probably true.
Think of a lock and a weather forecast. Deduction is like a lock with the correct key. If the key fits, the lock opens, every time. Induction is like the weather report. It has rained every day this week, so it will probably rain tomorrow. Good chance, but no guarantee.
For deduction we use the words valid and invalid. An argument is valid when it is impossible for the premises to be true and the conclusion false. Validity depends only on the form. An argument can be valid even with silly premises. All fish can fly, a cow is a fish, so a cow can fly. The form is valid. But it is not sound, because a sound argument is valid and also has true premises. So remember, sound equals valid plus true premises.
For induction we say strong or weak. A strong argument with true premises is called cogent.
Now four patterns you must know. Modus ponens: if p then q, p, so q. Valid. Modus tollens: if p then q, not q, so not p. Valid. Affirming the consequent: if p then q, q, so p. Invalid. Denying the antecedent: if p then q, not p, so not q. Invalid. Memory trick: you may affirm the front or deny the back. Never affirm the back or deny the front.
Inductive types include generalisation, analogy, causal reasoning, prediction and statistical reasoning. For causes, remember John Stuart Mill's methods: agreement, difference, joint method, residues and concomitant variation.
UGC traps: they say a valid argument must have true premises. False. They say deduction always goes from general to particular. Only usually. Decide by the claim, necessary or probable. And the one forbidden combination for a valid argument is true premises with a false conclusion.`,
  hi: `Reasoning की दो बड़ी families हैं, deductive और inductive. इन्हें अलग करने का सबसे साफ तरीका यह है। Deduction कहता है, अगर मेरे premises true हैं तो conclusion ज़रूर true है। Induction कहता है, अगर premises true हैं तो conclusion probably true है।
एक ताले और weather forecast की तरह सोचिए। Deduction सही चाबी वाले ताले जैसा है। चाबी fit हुई तो ताला खुलेगा, हर बार। Induction weather report जैसा है। इस हफ्ते रोज़ बारिश हुई, तो कल भी probably होगी। Chance अच्छा है, पर guarantee नहीं।
Deduction के लिए हम valid और invalid words use करते हैं। Argument valid है जब यह impossible हो कि premises true हों और conclusion false. Validity सिर्फ form पर depend करती है। बेतुके premises के साथ भी argument valid हो सकता है। All fish can fly, a cow is a fish, so a cow can fly. Form valid है। पर यह sound नहीं है, क्योंकि sound argument valid भी होता है और उसके premises true भी होते हैं। तो याद रखिए, sound बराबर valid plus true premises.
Induction के लिए हम strong या weak कहते हैं। Strong argument जिसके premises true हों, उसे cogent कहते हैं।
अब चार patterns ज़रूर याद कीजिए। Modus ponens: if p then q, p, so q. Valid. Modus tollens: if p then q, not q, so not p. Valid. Affirming the consequent: if p then q, q, so p. Invalid. Denying the antecedent: if p then q, not p, so not q. Invalid. Trick: आगे वाले को affirm कर सकते हैं, पीछे वाले को deny कर सकते हैं। पीछे वाले को affirm या आगे वाले को deny कभी नहीं।
Inductive types में generalisation, analogy, causal reasoning, prediction और statistical reasoning आते हैं। Causes के लिए John Stuart Mill के methods याद रखिए: agreement, difference, joint method, residues और concomitant variation.
UGC के traps: वो कहते हैं valid argument के premises true होने चाहिए। गलत। वो कहते हैं deduction हमेशा general से particular जाता है। सिर्फ अक्सर। Claim से decide कीजिए, necessary या probable. और valid argument के लिए एक ही combination मना है, true premises के साथ false conclusion.`
});

NEW('p1u6', { h: 'Logical equivalence of propositions (solving the PYQ sets)', hy: 1, html: `
<p>Two propositions are <b>logically equivalent</b> when they must have the same truth value in every case. In UGC sets of four sentences, find the original form (A/E/I/O), then test each option as its converse, obverse or contrapositive.</p>
<table><tr><th>Original</th><th>Equivalent forms</th><th>NOT equivalent</th></tr>
<tr><td><b>A</b>: All S are P</td><td>Obverse: No S are non-P<br>Contrapositive: All non-P are non-S</td><td>All P are S (converse)</td></tr>
<tr><td><b>E</b>: No S are P</td><td>Converse: No P are S<br>Obverse: All S are non-P</td><td>No non-P are non-S; All non-S are non-P</td></tr>
<tr><td><b>I</b>: Some S are P</td><td>Converse: Some P are S<br>Obverse: Some S are not non-P</td><td>Some non-P are non-S (contrapositive)</td></tr>
<tr><td><b>O</b>: Some S are not P</td><td>Obverse: Some S are non-P<br>Contrapositive: Some non-P are not non-S</td><td>Some P are not S (converse)</td></tr>
</table>
<div class="box pyq"><b>Dec 2023: "No liquids are beverages" (E)</b><p>B "No beverages are liquids" = converse ✔. C "All non-beverages are non-liquids" is the contrapositive of an A (All liquids are beverages) ✘. D "All non-liquids are non-beverages" ✘. <b>Answer: A and B only.</b></p></div>
<div class="box pyq"><b>Jun 2024: "Some birds are not mammals" (O)</b><p>d "Some non-mammals are not non-birds" = contrapositive of O ✔. a "Some non-birds are mammals" ✘; c "Some non-mammals are non-birds" ✘ (that is an I). <b>Answer: b and d only.</b></p></div>
<div class="box pyq"><b>Jun 2025: "No soaps are writing-tools" (E)</b><p>B "All soaps are non-writing tools" = obverse ✔; D "No writing-tools are soaps" = converse ✔; C "No non-writing tools are soaps" ✘ (it would mean every soap is a writing tool). <b>Answer: A, B and D.</b></p></div>
<div class="flow"><div>Identify form<small>A / E / I / O</small></div><div>Converse?<small>valid only for E, I</small></div><div>Obverse?<small>always valid</small></div><div>Contrapositive?<small>valid only for A, O</small></div><div>Pick matches</div></div>
<p><b>Equivalences in propositional (truth-functional) logic</b></p>
<table><tr><th>Statement</th><th>Equivalent to</th><th>Name</th></tr>
<tr><td>If p then q (p ⊃ q)</td><td>If not q then not p</td><td>Contraposition</td></tr>
<tr><td>If p then q</td><td>Not p or q</td><td>Material implication</td></tr>
<tr><td>Not (p and q)</td><td>Not p or not q</td><td>De Morgan</td></tr>
<tr><td>Not (p or q)</td><td>Not p and not q</td><td>De Morgan</td></tr>
<tr><td>Not (not p)</td><td>p</td><td>Double negation</td></tr>
</table>
<div class="box trap"><b>Traps</b><p>"If p then q" is NOT equivalent to "If q then p" (converse) or "If not p then not q" (inverse). The negation of "All S are P" is "Some S are not P", not "No S are P".</p></div>
`}, {
  ex: [
    ['Ticket checker (E converse)', '"No ticketless passenger is allowed in the AC coach" means exactly the same as "No one allowed in the AC coach is ticketless". E converts simply, so the two are equivalent.'],
    ['Exam hall rule (A contrapositive)', '"All students who enter must have an admit card" equals "Anyone without an admit card is not allowed to enter". That is the contrapositive of A: all non-P are non-S.'],
    ['Mobile recharge (if-then contrapositive)', '"If you recharge, your number stays active" is equivalent to "If your number is not active, you did not recharge". But it is NOT the same as "If you did not recharge, your number is inactive"; there may be a free validity period.'],
    ['De Morgan at the canteen', '"It is not true that the canteen has both samosa and vada" means "Either there is no samosa or there is no vada (or neither)". It does not mean both are missing.']
  ],
  w: [
    ['Logical equivalence', 'Two statements that are true in exactly the same situations.'],
    ['Converse', 'Proposition formed by interchanging subject and predicate.'],
    ['Obverse', 'Proposition formed by changing quality and replacing predicate with its complement.'],
    ['Contrapositive', 'Proposition formed by replacing S by non-P and P by non-S.'],
    ['Inverse', '"If not p then not q": not equivalent to "if p then q".'],
    ['Material implication', '"If p then q" is false only when p is true and q is false.'],
    ['De Morgan\'s laws', 'Rules for negating "and" and "or" statements.'],
    ['Negation', 'The statement that is true exactly when the original is false (its contradictory).'],
    ['Truth value', 'Whether a statement is true or false.']
  ],
  en: `This topic gives you almost a sure mark every year, because UGC repeats the same pattern. They give four sentences and ask which are logically equivalent. Equivalent means they are true together and false together, always. Like two different routes to the same railway station.
Here is the method in four steps. First, identify the original sentence as A, E, I or O. Second, check the converse, which is only valid for E and I. Third, check the obverse, which is always valid. Fourth, check the contrapositive, which is only valid for A and O.
Let us apply it. December 2023. No liquids are beverages. That is E. Its converse, no beverages are liquids, is equivalent. The options all non-beverages are non-liquids and all non-liquids are non-beverages look clever, but they are contrapositives of A sentences, not of our E. So the answer is A and B only.
June 2024. Some birds are not mammals. That is O. The contrapositive of O is valid, so some non-mammals are not non-birds is equivalent. The answer was b and d.
June 2025. No soaps are writing tools. The obverse is all soaps are non-writing tools. The converse is no writing tools are soaps. Both equivalent. So A, B and D.
Memory trick: E and I can turn around, A and O can flip with complements, and anyone can change dress with obversion.
There is one more family, if-then statements. If p then q is equivalent to if not q then not p. It is also equivalent to not p or q. But it is not equivalent to if q then p, and not equivalent to if not p then not q. De Morgan's law says not both p and q means not p or not q. And not either p or q means neither p nor q.
The biggest trap: the negation of all S are P is not no S are P. It is some S are not P, its contradictory. Write each option in symbols before choosing, and you will not slip.`,
  hi: `यह topic लगभग हर साल पक्का एक mark देता है, क्योंकि UGC वही pattern repeat करता है। चार sentences देते हैं और पूछते हैं कौन से logically equivalent हैं। Equivalent मतलब हमेशा साथ में true और साथ में false. जैसे एक ही railway station तक पहुँचने के दो अलग रास्ते।
Method चार steps में। पहला, original sentence को A, E, I या O पहचानिए। दूसरा, converse check कीजिए, जो सिर्फ E और I के लिए valid है। तीसरा, obverse check कीजिए, जो हमेशा valid है। चौथा, contrapositive check कीजिए, जो सिर्फ A और O के लिए valid है।
अब apply करते हैं। December 2023. No liquids are beverages. यह E है। इसका converse, no beverages are liquids, equivalent है। All non-beverages are non-liquids और all non-liquids are non-beverages clever दिखते हैं, पर ये A sentences के contrapositives हैं, हमारे E के नहीं। तो answer है A और B only.
June 2024. Some birds are not mammals. यह O है। O का contrapositive valid है, तो some non-mammals are not non-birds equivalent है। Answer था b और d.
June 2025. No soaps are writing tools. Obverse है all soaps are non-writing tools. Converse है no writing tools are soaps. दोनों equivalent. तो A, B और D.
Trick: E और I घूम सकते हैं, A और O complements के साथ flip कर सकते हैं, और obversion से कोई भी कपड़े बदल सकता है।
एक और family है, if-then statements. If p then q equivalent है if not q then not p के। यह not p or q के भी equivalent है। पर यह if q then p के equivalent नहीं है, और if not p then not q के भी नहीं। De Morgan का law कहता है, not both p and q मतलब not p or not q. और not either p or q मतलब neither p nor q.
सबसे बड़ा trap: all S are P का negation no S are P नहीं है। वो है some S are not P, यानी उसका contradictory. Choose करने से पहले हर option को symbols में लिखिए, गलती नहीं होगी।`
});

NEW('p1u6', { h: 'Vyapti, kinds of anumana and the five marks of a valid hetu', hy: 1, html: `
<p><b>Vyapti</b> (invariable concomitance) is the universal, unconditional relation between the hetu (smoke) and the sadhya (fire). It is the backbone of anumana: without vyapti there is no inference. Nyaya was systematised by Gautama (Akshapada) in the <i>Nyaya Sutra</i>; Navya-Nyaya was founded by Gangesha (<i>Tattvachintamani</i>).</p>
<div class="vs"><div><h4>Anvaya vyapti (positive)</h4><p class="small">Wherever there is smoke, there is fire (kitchen). Agreement in presence.</p></div><div><h4>Vyatireka vyapti (negative)</h4><p class="small">Wherever there is no fire, there is no smoke (lake). Agreement in absence.</p></div></div>
<div class="box tip"><b>Upadhi: the hidden condition</b><p>"Wherever there is fire, there is smoke" is false: fire produces smoke only with wet fuel (ardrendhana-samyoga). Such an extra condition is an <b>upadhi</b>, and it breaks vyapti. Vyapti is grasped by repeated observation (bhuyodarshana) of co-presence and co-absence, with no exception and no upadhi.</p></div>
<table><tr><th>Classification</th><th>Kinds</th><th>Example</th></tr>
<tr><td>By purpose</td><td>Svarthanumana (for self); Pararthanumana (for others, five members)</td><td>Your own thought vs a debate</td></tr>
<tr><td>Old Nyaya (Gautama)</td><td>Purvavat: cause → effect<br>Sheshavat: effect → cause<br>Samanyatodrishta: from general observation, not causal</td><td>Dark clouds → rain will come<br>Flooded river → it rained upstream<br>Sun changes position → it moves</td></tr>
<tr><td>Navya-Nyaya (by vyapti)</td><td>Kevalanvayi: only positive<br>Kevala-vyatireki: only negative<br>Anvaya-vyatireki: both</td><td>"The pot is nameable because knowable"<br>"Earth differs from other elements because it has smell"<br>Smoke–fire</td></tr>
</table>
<p><b>Sapaksha</b> = similar instance where sadhya is known to be present (kitchen). <b>Vipaksha</b> = instance where sadhya is known to be absent (lake).</p>
<table><tr><th>Five marks of a valid hetu</th><th>Hetvabhasa if violated</th><th>Classic example</th></tr>
<tr><td>Pakshadharmata: present in paksha</td><td>Asiddha (unproved)</td><td>"Sound is a quality because it is visible"; "Sky-lotus is fragrant because it is a lotus" (ashrayasiddha)</td></tr>
<tr><td>Sapaksha-sattva: present in similar cases</td><td>Viruddha / asadharana</td><td>"Sound is eternal because it is produced" (viruddha: produced things are non-eternal)</td></tr>
<tr><td>Vipaksha-asattva: absent in dissimilar cases</td><td>Savyabhichara (anaikantika)</td><td>"The hill has fire because it is knowable" (sadharana: too wide)</td></tr>
<tr><td>Abadhita-vishayatva: not contradicted</td><td>Badhita (kalatyayapadishta)</td><td>"Fire is cold because it is a substance" (perception contradicts)</td></tr>
<tr><td>Asatpratipakshitatva: no equal counter-reason</td><td>Satpratipaksha (prakaranasama)</td><td>"Sound is eternal because audible" vs "Sound is non-eternal because produced" (taken alone, "because audible" is also asadharana, as in the Dec 2023 PYQ)</td></tr>
</table>
<div class="box pyq"><b>Dec 2025 (Assertion–Reason)</b><p>In Indian logic a material fallacy is called <b>hetvabhasa</b>, because the defect lies in the hetu (middle term): A and R both true, R explains A.</p></div>
<div class="box trick"><b>Memory hook: "SaVi-SaT-AB"</b><p>Savyabhichara, Viruddha, Satpratipaksha, Asiddha, Badhita: the five hetvabhasas of Nyaya.</p></div>
`}, {
  ex: [
    ['Vyapti with tea and sugar', 'Your mother always adds sugar when she makes tea for guests. Every time you see guests\' tea, you know it is sweet. That fixed link (guests\' tea, so sugar) is like vyapti. If once she made sugar-free tea for a diabetic uncle, the link would have an exception (upadhi) and the vyapti would break.'],
    ['Sheshavat at the railway platform', 'The platform is wet and people carry umbrellas, so you infer it rained a while ago. You move from effect (wet platform) to cause (rain). That is sheshavat anumana.'],
    ['Purvavat from dark clouds', 'You see dark clouds and a strong wind before the cricket match and infer the match will be delayed by rain. Cause to effect: purvavat anumana.'],
    ['Savyabhichara in a WhatsApp rumour', '"This news is true because it is being forwarded." Forwarding is found with true and false news both, so the hetu is too wide (sadharana savyabhichara).']
  ],
  w: [
    ['Vyapti', 'Invariable, universal concomitance between the hetu and the sadhya.'],
    ['Anvaya', 'Positive concomitance: where hetu, there sadhya.'],
    ['Vyatireka', 'Negative concomitance: where no sadhya, there no hetu.'],
    ['Upadhi', 'A hidden extra condition that makes a supposed vyapti false.'],
    ['Sapaksha', 'A similar case where the sadhya is known to be present.'],
    ['Vipaksha', 'A dissimilar case where the sadhya is known to be absent.'],
    ['Pakshadharmata', 'The hetu being present in the paksha (subject).'],
    ['Purvavat', 'Inference from cause to effect.'],
    ['Sheshavat', 'Inference from effect to cause.'],
    ['Samanyatodrishta', 'Inference based on general co-observation, not cause and effect.'],
    ['Kevalanvayi', 'Inference whose vyapti has only positive instances.']
  ],
  en: `We already know the hill example. Smoke on the hill, so fire on the hill. Today we ask, why does that inference work? Because of vyapti. Vyapti means invariable concomitance. In simple words, smoke and fire always go together, without exception and without any extra condition.
There are two ways to state vyapti. Anvaya, the positive way: wherever there is smoke, there is fire, like in a kitchen. Vyatireka, the negative way: wherever there is no fire, there is no smoke, like in a lake.
Now be careful. The reverse, wherever there is fire there is smoke, is not true. A red hot iron ball has fire but no smoke. Smoke comes only when fire meets wet fuel. That extra condition is called upadhi. Whenever an upadhi is needed, the vyapti fails.
How do we learn vyapti? By repeated observation of the two together and their absence together, with no single exception.
Next, kinds of anumana. By purpose, svartha for oneself and parartha for others. Gautama's Nyaya Sutra gives three: purvavat, from cause to effect, like dark clouds so rain will come. Sheshavat, from effect to cause, like a flooded river so it rained upstream. Samanyatodrishta, from general observation. Navya Nyaya gives another three based on vyapti: kevalanvayi with only positive cases, kevala vyatireki with only negative cases, and anvaya vyatireki with both.
Finally, a good hetu has five marks. It must be in the paksha. It must be in similar cases. It must be absent from dissimilar cases. It must not be contradicted by stronger proof. And there must be no equally strong counter reason. Break each mark and you get one of the five hetvabhasas: asiddha, viruddha, savyabhichara, badhita and satpratipaksha. Memory trick, SaVi SaT AB.
UGC asks things like, which fallacy is committed, or why a material fallacy is called hetvabhasa. The answer: because the defect is in the hetu, the middle term. The trap is to mix up viruddha, which proves the opposite, with savyabhichara, which is simply too wide.`,
  hi: `पहाड़ वाला example हमें पता है। पहाड़ पर धुआँ, तो पहाड़ पर आग। आज हम पूछते हैं, यह inference काम क्यों करता है? Vyapti की वजह से। Vyapti मतलब invariable concomitance. आसान शब्दों में, धुआँ और आग हमेशा साथ चलते हैं, बिना किसी exception और बिना किसी extra condition के।
Vyapti कहने के दो तरीके हैं। Anvaya, positive तरीका: जहाँ धुआँ वहाँ आग, जैसे रसोई में। Vyatireka, negative तरीका: जहाँ आग नहीं वहाँ धुआँ नहीं, जैसे तालाब में।
अब ध्यान दीजिए। उल्टा, जहाँ आग वहाँ धुआँ, true नहीं है। लाल गरम लोहे के गोले में आग है पर धुआँ नहीं। धुआँ तभी आता है जब आग गीले ईंधन से मिले। इस extra condition को upadhi कहते हैं। जहाँ upadhi की ज़रूरत पड़े, वहाँ vyapti fail हो जाती है।
Vyapti सीखते कैसे हैं? दोनों को बार बार साथ देखकर, और दोनों की absence को साथ देखकर, बिना एक भी exception के।
अब anumana के kinds. Purpose से, svartha खुद के लिए और parartha दूसरों के लिए। Gautama के Nyaya Sutra में तीन हैं: purvavat, cause से effect, जैसे काले बादल तो बारिश आएगी। Sheshavat, effect से cause, जैसे नदी में बाढ़ तो ऊपर बारिश हुई। Samanyatodrishta, general observation से। Navya Nyaya vyapti के आधार पर तीन और देता है: kevalanvayi सिर्फ positive cases के साथ, kevala vyatireki सिर्फ negative cases के साथ, और anvaya vyatireki दोनों के साथ।
आखिर में, अच्छे hetu के पाँच marks हैं। वो paksha में होना चाहिए। Similar cases में होना चाहिए। Dissimilar cases में नहीं होना चाहिए। किसी stronger proof से contradict नहीं होना चाहिए। और कोई बराबर strong counter reason नहीं होना चाहिए। हर mark टूटने पर पाँच में से एक hetvabhasa मिलता है: asiddha, viruddha, savyabhichara, badhita और satpratipaksha. Trick याद रखिए, SaVi SaT AB.
UGC पूछता है कौन सी fallacy है, या material fallacy को hetvabhasa क्यों कहते हैं। जवाब: क्योंकि defect hetu में है, यानी middle term में। Trap है viruddha, जो उल्टा prove करता है, और savyabhichara, जो बस बहुत wide है, इन दोनों को mix करना।`
});
