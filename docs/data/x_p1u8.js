/* add-ons for p1u8 (ICT) */
X('p1u8:0', {
  ex: [
    ['RAM is the kitchen counter, SSD is the store room', 'At home, your mother keeps today\'s vegetables on the kitchen counter and the monthly stock of rice in the store room. The counter is small but very quick to reach, like RAM. The store room is big but slower, like a hard disk or SSD. When the power goes off, the counter is cleared, just as RAM loses everything, while the store room stays full.'],
    ['Phone storage maths', 'Your phone records a cricket match at 180 MB per minute for 2 hours. That is 180 × 120 = 21,600 MB. Divide by 1024 and you get about 21.1 GB. This is exactly the type of storage sum UGC asked in Dec 2023.'],
    ['ROM is the instruction leaflet stuck inside', 'A new mixer-grinder comes with a printed leaflet glued inside the lid that tells it how to start safely. You cannot erase it. ROM is like that: it permanently holds the start-up program (BIOS) the computer needs every time you switch it on.']
  ],
  w: [
    ['CPU', 'Central Processing Unit, the "brain" that carries out instructions.'],
    ['ALU', 'Arithmetic Logic Unit, the part of the CPU that adds, compares and does logic.'],
    ['Control Unit (CU)', 'Part of the CPU that directs the flow of data and instructions.'],
    ['Register', 'Tiny, fastest memory inside the CPU itself.'],
    ['Cache', 'Small high-speed memory between CPU and RAM that keeps frequently used data.'],
    ['Volatile', 'Loses its contents when power is switched off (RAM).'],
    ['Non-volatile', 'Keeps data even without power (ROM, SSD, HDD).'],
    ['BIOS', 'Basic Input Output System, the boot-up program stored in ROM.'],
    ['EEPROM / Flash', 'ROM that can be erased and rewritten electrically; pen drives use flash.'],
    ['GHz', 'Gigahertz, a measure of how many cycles per second the CPU clock runs.']
  ],
  en: `Let's understand how a computer is built, using a simple picture. Every computer does four things. It takes input, it processes, it stores, and it gives output. Keyboard and mouse give input. The CPU processes. Memory stores. Monitor and printer give output.
The CPU is the brain. Inside it are three parts. The ALU does arithmetic and logic, like adding or comparing. The control unit is the traffic police, directing what goes where. And registers are tiny storage spots right inside the CPU, the fastest memory of all.
Now the memory ladder. Think of your kitchen. Registers are the spoon in your hand. Cache is the plate in front of you. RAM is the kitchen counter. The SSD or hard disk is the store room. And tape, optical disc or cloud is the godown outside the city. As you go down the ladder, things become bigger and cheaper, but slower.
RAM is volatile. Power cut, and the counter is wiped clean. ROM is non-volatile. It holds the BIOS, the start-up program. Types of ROM are PROM, EPROM, EEPROM and flash. Static RAM is used for cache, and dynamic RAM is used for main memory.
Memory trick: R-C-R-S. Register, Cache, RAM, Storage, fastest to slowest.
For storage sums, remember one GB equals 1024 MB in the exam.
What does UGC ask? A favourite statement is: compared to secondary storage, primary storage is faster, more expensive per unit and not persistent. All three words matter. The trap is choosing an option that says primary storage is cheaper or permanent. It is neither.`,
  hi: `चलिए एक simple picture से समझते हैं कि computer कैसे बना है। हर computer चार काम करता है। Input लेता है, process करता है, store करता है और output देता है। Keyboard और mouse input देते हैं। CPU process करता है। Memory store करती है। Monitor और printer output देते हैं।
CPU computer का दिमाग है। इसके अंदर तीन हिस्से हैं। ALU arithmetic और logic करता है, जैसे जोड़ना या compare करना। Control unit traffic police की तरह है, जो बताता है कौन सा data कहाँ जाएगा। और registers CPU के अंदर की सबसे छोटी और सबसे fast memory हैं।
अब memory की सीढ़ी समझिए। अपनी रसोई सोचिए। Register आपके हाथ का चम्मच है। Cache सामने रखी थाली है। RAM रसोई का counter है। SSD या hard disk store room है। और tape, optical disc या cloud शहर के बाहर का गोदाम है। नीचे जाते जाते चीज़ें बड़ी और सस्ती होती जाती हैं, लेकिन धीमी भी।
RAM volatile है। बिजली गई और counter साफ। ROM non-volatile है। इसमें BIOS रहता है, यानी start-up program. ROM के types हैं PROM, EPROM, EEPROM और flash. Static RAM cache में लगती है और dynamic RAM main memory में।
Memory trick याद रखिए: R C R S. Register, Cache, RAM, Storage, सबसे fast से सबसे slow तक।
Storage के sums में exam में एक GB बराबर 1024 MB लीजिए। जैसे 180 MB per minute के हिसाब से 120 minute का video लगभग 21.1 GB बनता है।
UGC क्या पूछता है? एक favourite statement है कि secondary storage की तुलना में primary storage faster है, per unit ज़्यादा महँगी है और persistent नहीं है। तीनों बातें ज़रूरी हैं। Trap यह है कि कोई option कहे primary storage सस्ती है या permanent है। दोनों गलत हैं।`
});

X('p1u8:1', {
  ex: [
    ['Counting cricket runs in different bases', 'In decimal we count 0 to 9 and then write 10. A binary scoreboard has bulbs with only two states, off and on, so it counts 0, 1, 10, 11, 100. The number five is 101 in binary because 4 + 0 + 1 = 5. Same runs, different way of writing.'],
    ['Packing laddoos in boxes of 8', 'A sweet shop packs laddoos in boxes of 8. If you have 100 laddoos, you get 1 big crate of 64, 4 boxes of 8 (32) and 4 loose pieces. So 100 in decimal is 144 in octal. That is how base conversion works: count how many of each "box size" you have.'],
    ['Hex colour codes on Instagram', 'When you pick a colour in an editing app, you see codes like #FF0000 for pure red. FF is hexadecimal for 255, the maximum. Hexadecimal is used because one hex digit neatly stands for four binary digits.']
  ],
  w: [
    ['Base (radix)', 'The number of different digits a number system uses.'],
    ['Binary', 'Base-2 system using only 0 and 1; the language of computers.'],
    ['Octal', 'Base-8 system using digits 0 to 7.'],
    ['Hexadecimal', 'Base-16 system using 0 to 9 and A to F (A = 10, F = 15).'],
    ['Bit', 'A single binary digit, 0 or 1.'],
    ['Byte', 'A group of 8 bits.'],
    ['Nibble', 'A group of 4 bits; one hex digit.'],
    ['Place value', 'The weight of a digit depending on its position, a power of the base.']
  ],
  en: `Number systems look scary, but they are just different ways of counting. In daily life we use decimal, base 10, because we have ten fingers. Computers use binary, base 2, because a switch is either off or on, zero or one.
There are four systems you need. Binary, base 2, digits zero and one. Octal, base 8, digits zero to seven. Decimal, base 10, digits zero to nine. Hexadecimal, base 16, digits zero to nine and then A to F, where A is ten and F is fifteen.
To convert any number into decimal, multiply each digit by the base raised to its position and add. Take one four four in octal. One times sixty four, plus four times eight, plus four times one. Sixty four plus thirty two plus four gives one hundred. So one four four octal is one hundred decimal.
Now a shortcut between binary, octal and hex. For octal, group binary digits in threes from the right. For hex, group them in fours. One one one one one one one in binary becomes one seven seven in octal and seven F in hex.
Memory trick: eight is two raised to three, and sixteen is two raised to four. So three bits for octal, four bits for hex.
For adding in octal, add normally, and whenever a column reaches eight or more, carry one and subtract eight.
What does UGC ask? Sums like one four four octal plus one seven five octal, which equals three four one octal. They also ask whether a fraction converts correctly. The trap is forgetting that a digit can never be equal to or bigger than the base. So the digit eight can never appear in octal.`,
  hi: `Number systems डरावने लगते हैं, लेकिन ये सिर्फ गिनती के अलग अलग तरीके हैं। रोज़ की ज़िंदगी में हम decimal यानी base 10 use करते हैं, क्योंकि हमारी दस उँगलियाँ हैं। Computer binary यानी base 2 use करता है, क्योंकि switch या तो off होता है या on, यानी zero या one.
चार systems याद रखिए। Binary, base 2, digits zero और one. Octal, base 8, digits zero से seven. Decimal, base 10, digits zero से nine. Hexadecimal, base 16, digits zero से nine और फिर A से F, जहाँ A मतलब ten और F मतलब fifteen.
किसी भी number को decimal में बदलने के लिए हर digit को base की power से multiply कीजिए और जोड़ दीजिए। Octal का one four four लीजिए। One गुणा sixty four, plus four गुणा eight, plus four गुणा one. Sixty four plus thirty two plus four बराबर one hundred. यानी octal का one four four, decimal में सौ है।
अब binary, octal और hex के बीच shortcut. Octal के लिए binary digits को right से तीन तीन के group में बाँटिए। Hex के लिए चार चार के group में। Binary का one one one one one one one, octal में one seven seven और hex में seven F बनता है।
Memory trick: octal के लिए तीन, hex के लिए चार। बस इतना याद रखिए।
Octal में जोड़ते समय normal तरीके से जोड़िए, और जब भी किसी column में eight या ज़्यादा आए, तो one carry कीजिए और eight घटा दीजिए।
UGC क्या पूछता है? ऐसे sums जैसे octal one four four plus octal one seven five, जिसका answer octal three four one है। Fraction conversion भी पूछते हैं। Trap यह है कि कोई digit base के बराबर या उससे बड़ा नहीं हो सकता। इसलिए octal में digit eight कभी नहीं आएगा।`
});

X('p1u8:2', {
  ex: [
    ['Topologies in a housing society', 'If every flat\'s cable goes to one guard room switch, that is a star; if the switch fails, everyone is cut off. If one long cable runs past every flat, that is a bus. If each flat is wired to every other flat, that is a mesh: costly, but if one wire breaks, messages still find another route.'],
    ['DNS is your phone\'s contact list', 'You tap "Mummy" in your contacts, and the phone dials the actual 10-digit number. DNS does the same: you type a website name, and DNS finds the numeric IP address behind it.'],
    ['IP vs MAC like address vs Aadhaar', 'Your home address changes when you shift from Pune to Delhi, but your Aadhaar number stays the same. An IP address is the changeable location on a network; a MAC address is the fixed identity burnt into the device\'s network card.']
  ],
  w: [
    ['LAN / MAN / WAN', 'Local, Metropolitan and Wide Area Networks: building, city, country or world.'],
    ['Topology', 'The layout pattern in which devices of a network are connected.'],
    ['Protocol', 'An agreed set of rules for sending data between devices.'],
    ['HTTPS', 'Secure version of HTTP that encrypts web traffic using SSL/TLS.'],
    ['DNS', 'Domain Name System; converts website names into IP addresses.'],
    ['IP address', 'Logical address of a device on a network; IPv4 is 32-bit, IPv6 is 128-bit.'],
    ['MAC address', 'Media Access Control address; a unique physical ID of a network card.'],
    ['Blog', 'Website of chronological posts, usually by one author.'],
    ['Wiki', 'Website that many users can edit together, like Wikipedia.'],
    ['RSS', 'Really Simple Syndication; a feed you subscribe to for updates.']
  ],
  en: `Let's talk about the internet. A network is simply computers joined together to share information. By size, a LAN covers a building, like your college lab. A MAN covers a city. A WAN covers a country or the whole world, and the internet is the biggest WAN.
The way devices are connected is called topology. In star, all devices connect to a central hub, like spokes of a cycle wheel. In bus, all devices sit on one long backbone cable. In ring, they form a closed loop. In mesh, every device is connected to every other device. Mesh is the most reliable but most expensive.
Protocols are rules of conversation. HTTP moves web pages, and HTTPS does the same with encryption. FTP transfers files. SMTP sends email. POP3 and IMAP receive email. DNS is the phone book of the internet; it converts a name into an IP address.
Now IP versus MAC. The IP address tells where a device is on the network, like a postal address. The MAC address tells which device it is, like an Aadhaar number. IPv4 is thirty two bits and IPv6 is one hundred twenty eight bits, so IPv6 is four times larger.
Memory trick for email: S for SMTP, S for Send. P for POP, P for Pick up.
Web terms: a blog is a chronological list of posts, usually by one person. A wiki is edited by many people together. A podcast is a series of audio or video episodes.
What does UGC ask? Which is not a browser. The answer is Google, because Google is a search engine, while Chrome is the browser. Also, in which topology is every device connected to every other: mesh.`,
  hi: `चलिए internet की बात करते हैं। Network का मतलब है computers को आपस में जोड़ना ताकि वे information share कर सकें। Size के हिसाब से LAN एक building को cover करता है, जैसे आपकी college lab. MAN एक city को। WAN पूरे देश या पूरी दुनिया को, और internet सबसे बड़ा WAN है।
Devices कैसे जुड़े हैं, उसे topology कहते हैं। Star में सारे devices एक central hub से जुड़ते हैं, जैसे cycle के पहिए की तीलियाँ। Bus में सब एक लंबे backbone cable पर बैठे होते हैं। Ring में एक closed loop बनता है। Mesh में हर device बाकी हर device से जुड़ा होता है। Mesh सबसे reliable है लेकिन सबसे महँगा भी।
Protocols बातचीत के rules हैं। HTTP web pages लाता है, और HTTPS वही काम encryption के साथ करता है। FTP files transfer करता है। SMTP email भेजता है। POP3 और IMAP email receive करते हैं। DNS internet की phone book है, जो नाम को IP address में बदलती है।
अब IP और MAC का फर्क. IP address बताता है कि device network पर कहाँ है, जैसे घर का पता। MAC address बताता है कि device कौन सा है, जैसे Aadhaar number. IPv4 thirty two bits का है और IPv6 one hundred twenty eight bits का, यानी IPv6 चार गुना बड़ा है।
Email के लिए memory trick: SMTP का S मतलब Send. POP का P मतलब Pick up.
Web terms: blog एक chronological list of posts है, आमतौर पर एक author की। Wiki को बहुत लोग मिलकर edit करते हैं। Podcast audio या video episodes की series है।
UGC क्या पूछता है? कौन सा browser नहीं है। Answer है Google, क्योंकि Google search engine है, browser तो Chrome है। और किस topology में हर device हर दूसरे device से जुड़ा है: mesh.`
});

X('p1u8:3', {
  ex: [
    ['Fake KYC SMS is phishing', 'You get an SMS: "Your bank KYC expires today, click this link." The page looks exactly like your bank and asks for your password and OTP. That is phishing: a fake message designed to steal credentials. Real banks never ask for OTPs this way.'],
    ['Trojan horse in a free game app', 'Your cousin downloads a "free" premium game from an unknown site. It runs fine, but quietly sends his contacts and photos to someone. Looking useful while doing hidden harm is exactly what a Trojan horse does.'],
    ['Ransomware at a CA office', 'One morning every Tally file in a small office shows a message: pay money to unlock your data. The files were encrypted by ransomware. Regular offline backups are the cure, because you can restore without paying.']
  ],
  w: [
    ['Malware', 'Any malicious software designed to harm or misuse a computer.'],
    ['Virus', 'Malware that attaches to a host file and spreads when that file runs.'],
    ['Worm', 'Self-replicating malware that spreads over networks without a host file.'],
    ['Trojan horse', 'Program that looks useful but secretly does something harmful.'],
    ['Logic bomb', 'Code that activates when a set condition or date is met.'],
    ['Rootkit', 'Malware that hides itself by hooking into operating-system calls.'],
    ['Phishing', 'Fake emails or messages that trick people into giving passwords.'],
    ['Cookie', 'Small file a website stores in your browser to remember you.'],
    ['Sandboxing', 'Running a suspicious program in an isolated space to test it safely.'],
    ['Firewall', 'A barrier that filters network traffic between trusted and untrusted networks.']
  ],
  en: `Now let's meet the villains of the computer world, called malware. Malware means malicious software.
First, the virus. A virus is like a cold that needs a person to travel. It attaches itself to a file, and spreads only when that file is opened. Second, the worm. A worm does not need any host. It copies itself across networks on its own, like a rumour spreading in a WhatsApp group.
Third, the Trojan horse. Remember the story of the wooden horse of Troy. It looks like a gift, but hides soldiers inside. So a Trojan looks useful but has a hidden harmful effect. Fourth, the logic bomb. It sits quietly and explodes when a condition is met, like a particular date. Fifth, the rootkit, which hides malware by hooking into the operating system.
Others are easy. Ransomware locks your files and demands ransom. Spyware spies and steals information. Adware shows unwanted ads. Phishing is a fake message pretending to be your bank, to steal your password.
Memory trick: Virus needs a Vehicle, Worm Walks alone, Trojan Tricks, Logic bomb Lies in wait, Rootkit Remains hidden.
Cookies store your browsing information so a site remembers you. Sandboxing means testing a suspicious program in a locked room. File formats: images are jpg, png, gif, bmp, tiff. Audio is mp3 and wav. Video is mp4 and avi.
What does UGC ask? Match the malware with its behaviour, and which is not an image format. The answer is wav, because wav is audio. Another trap: a worm is software, not hardware. So a statement saying a worm can be hardware is wrong.`,
  hi: `अब computer दुनिया के villains से मिलते हैं, जिन्हें malware कहते हैं। Malware मतलब malicious software, यानी नुकसान करने वाला software.
पहला है virus. Virus ज़ुकाम की तरह है, जिसे फैलने के लिए किसी इंसान की ज़रूरत होती है। यह किसी file से चिपक जाता है और तभी फैलता है जब वो file खोली जाए। दूसरा है worm. Worm को किसी host की ज़रूरत नहीं। यह खुद ही network पर अपनी copies बनाता है, जैसे WhatsApp group में अफवाह फैलती है।
तीसरा है Trojan horse. Troy के लकड़ी के घोड़े की कहानी याद कीजिए। बाहर से gift लगता था, अंदर सैनिक छिपे थे। तो Trojan useful दिखता है लेकिन उसका hidden harmful effect होता है। चौथा है logic bomb. यह चुपचाप बैठा रहता है और कोई condition पूरी होने पर फटता है, जैसे कोई खास date. पाँचवाँ है rootkit, जो operating system में hook करके malware को छिपा देता है।
बाकी आसान हैं। Ransomware आपकी files lock करके पैसे माँगता है। Spyware जासूसी करके information चुराता है। Adware बेकार ads दिखाता है। Phishing एक fake message है जो bank बनकर आपका password चुराता है।
Memory trick: Virus को Vehicle चाहिए, Worm अकेला चलता है, Trojan धोखा देता है, Logic bomb इंतज़ार करता है, Rootkit छिपा रहता है।
Cookies आपकी browsing information store करती हैं ताकि site आपको याद रखे। Sandboxing मतलब suspicious program को बंद कमरे में test करना। File formats: images हैं jpg, png, gif, bmp, tiff. Audio है mp3 और wav. Video है mp4 और avi.
UGC क्या पूछता है? Malware को उसके behaviour से match करना, और कौन सा image format नहीं है। Answer है wav, क्योंकि wav audio है। एक और trap: worm software है, hardware नहीं। तो कोई statement कहे कि worm hardware हो सकता है, तो वह गलत है।`
});

X('p1u8:4', {
  ex: [
    ['DigiLocker at the RTO', 'A traffic policeman stops you and you have forgotten your driving licence at home. You open DigiLocker on your phone and show the digital copy issued by the transport department. DigiLocker is a government cloud wallet for official documents.'],
    ['UPI at the chai stall', 'You pay 15 rupees for chai by scanning the stall\'s QR code through BHIM or any UPI app. UPI, built by NPCI, moves money instantly from your bank account to the vendor\'s, 24x7.'],
    ['SWAYAM for a working CA', 'A working professional who cannot attend regular classes enrols in a free SWAYAM course on research methods and studies at night. SWAYAM is the government MOOC platform, and its credits can be transferred to a university.']
  ],
  w: [
    ['e-Governance', 'Using ICT to deliver government services and information to citizens.'],
    ['Digital India', 'Umbrella programme launched in 2015 to make India digitally empowered.'],
    ['DigiLocker', 'Government cloud locker for issuing and storing official documents.'],
    ['UMANG', 'Unified Mobile Application for New-age Governance; one app for many services.'],
    ['NPCI', 'National Payments Corporation of India; runs UPI, RuPay and BHIM.'],
    ['MOOC', 'Massive Open Online Course, open to anyone over the internet.'],
    ['SWAYAM', 'Government MOOC platform for school to post-graduate courses.'],
    ['INFLIBNET', 'Information and Library Network centre of UGC, Gandhinagar; runs Shodhganga.'],
    ['Shodhganga', 'Online repository of Indian PhD theses.'],
    ['NDLI', 'National Digital Library of India, a single-window learning library.']
  ],
  en: `This section is about how technology helps government and education. The big umbrella is Digital India, launched in 2015. Under it come many services you already use.
DigiLocker is a cloud locker for official documents like your marksheets, driving licence and Aadhaar. UMANG is a single app where you can access many government services in one place. BHIM and UPI are digital payment systems built by NPCI, the National Payments Corporation of India. When you scan a QR code at a chai stall, you are using UPI.
Now education. SWAYAM is the national MOOC platform. MOOC means massive open online course, free and open to anyone. SWAYAM Prabha gives educational channels on DTH. DIKSHA is mainly for school teachers and students. e-Pathshala gives NCERT books and resources. NDLI, the National Digital Library of India, is a single window to many digital resources.
For research, remember INFLIBNET. It is a UGC centre at Gandhinagar. It runs Shodhganga, which stores completed PhD theses, and Shodhgangotri, which stores synopses of ongoing research. Memory trick: Ganga is the full river, so Shodhganga is full theses. Gangotri is the source, so Shodhgangotri is the beginning, the synopsis.
ICT in governance gives transparency, speed and less corruption, because the citizen deals with a screen instead of a middleman.
What does UGC ask? Matching platforms with their purpose. The trap is swapping Shodhganga and Shodhgangotri, or thinking DigiLocker is a payment app. DigiLocker stores documents, UPI moves money.`,
  hi: `यह section बताता है कि technology government और education में कैसे मदद करती है। सबसे बड़ी छतरी है Digital India, जो 2015 में launch हुआ। इसके नीचे कई services हैं जो आप पहले से use करते हैं।
DigiLocker official documents का cloud locker है, जैसे marksheet, driving licence और Aadhaar. UMANG एक single app है जहाँ बहुत सारी government services एक जगह मिलती हैं। BHIM और UPI digital payment systems हैं, जिन्हें NPCI यानी National Payments Corporation of India ने बनाया। जब आप चाय की दुकान पर QR code scan करते हैं, तो आप UPI use कर रहे हैं।
अब education. SWAYAM national MOOC platform है। MOOC मतलब massive open online course, जो free है और सबके लिए खुला है। SWAYAM Prabha DTH पर educational channels देता है। DIKSHA mainly school teachers और students के लिए है। e-Pathshala NCERT की books और resources देता है। NDLI, यानी National Digital Library of India, बहुत सारे digital resources का single window है।
Research के लिए INFLIBNET याद रखिए। यह Gandhinagar में UGC का centre है। यह Shodhganga चलाता है, जिसमें पूरी हो चुकी PhD theses रहती हैं, और Shodhgangotri, जिसमें ongoing research के synopsis रहते हैं। Memory trick: गंगा पूरी नदी है, तो Shodhganga में पूरी thesis. गंगोत्री source है, तो Shodhgangotri में शुरुआत यानी synopsis.
Governance में ICT से transparency आती है, speed आती है और corruption कम होता है, क्योंकि citizen बिचौलिए की जगह screen से deal करता है।
UGC क्या पूछता है? Platforms को उनके purpose से match करना। Trap है Shodhganga और Shodhgangotri को उलट देना, या सोचना कि DigiLocker payment app है। DigiLocker documents रखता है, UPI पैसे भेजता है।`
});

/* ---------- NEW sections ---------- */
NEW('p1u8', { h: 'Computer generations, types and GUI terms', hy: 1, html: `
<table><tr><th>Generation</th><th>Key technology</th><th>Remember</th></tr>
<tr><td>1st (1940s–1950s)</td><td><b>Vacuum tubes</b></td><td>ENIAC, UNIVAC; huge, hot, machine language</td></tr>
<tr><td>2nd (late 1950s–1960s)</td><td><b>Transistors</b></td><td>Smaller; assembly, FORTRAN, COBOL</td></tr>
<tr><td>3rd (mid 1960s–1970s)</td><td><b>Integrated Circuits (IC)</b></td><td>Keyboards, monitors, operating systems</td></tr>
<tr><td>4th (1971 onwards)</td><td><b>Microprocessor (VLSI)</b></td><td>Personal computers, GUI, networks</td></tr>
<tr><td>5th</td><td><b>Artificial Intelligence</b>, ULSI, parallel processing</td><td>Natural language, robotics</td></tr></table>
<div class="box trick"><b>Trick: "V-T-I-M-A"</b><p>Vacuum tube → Transistor → IC → Microprocessor → AI.</p></div>
<p><b>Types by processing power (decreasing):</b></p>
<div class="flow"><div>Supercomputer<small>weather, research (PARAM in India)</small></div><div>Mainframe<small>banks, railways, many users</small></div><div>Minicomputer<small>mid-size firms</small></div><div>Microcomputer<small>PC, laptop, phone</small></div></div>
<p><b>Other classifications:</b> Analog (continuous data, e.g. thermometer), Digital (discrete 0/1), Hybrid (both, e.g. ICU monitors).</p>
<p><b>GUI terms – WIMP</b> (Graphical User Interface):</p>
<div class="mini-grid"><div><b>Window</b>Area of the screen that displays a specific program</div><div><b>Icon</b>Small picture representing a file, folder or program</div><div><b>Menu</b>List of options for a program</div><div><b>Pointer</b>Cursor used to select icons and menu options</div></div>
<p>Also: <b>desktop</b> (main screen), <b>taskbar</b>, <b>dialog box</b> (window asking for input), <b>toolbar</b>, <b>scroll bar</b>, <b>drag and drop</b>. A <b>CLI</b> (command line interface, e.g. MS-DOS) needs typed commands; a GUI uses pictures.</p>
<div class="box pyq"><b>PYQ pattern</b><p>First generation key technology = vacuum tube. Decreasing power = Super, Mainframe, Mini, Micro. Match Window–program area, Icon–folder/program picture, Menu–list of options, Pointer–selects options.</p></div>` }, {
  ex: [
    ['Generations like mobile phones in your family', 'Your grandfather\'s landline, your father\'s keypad Nokia, your smartphone and now an AI assistant phone: each generation is smaller, faster and smarter. Computers went the same way, from room-sized vacuum-tube machines to AI-based systems.'],
    ['IRCTC runs on a mainframe-type system', 'Lakhs of people book Tatkal tickets at 10 am at the same moment. Such huge simultaneous transactions need mainframe-class machines, while your laptop is only a microcomputer. Weather forecasting for the monsoon needs a supercomputer.'],
    ['WIMP on your laptop', 'You click the Chrome icon (icon), Chrome opens in a box (window), you click the three dots to see Settings and History (menu), and the arrow you move with the touchpad is the pointer. Four GUI terms in one action.']
  ],
  w: [
    ['Vacuum tube', 'Glass tube controlling electric current; used in first-generation computers.'],
    ['Transistor', 'Small semiconductor switch that replaced vacuum tubes.'],
    ['Integrated Circuit (IC)', 'Many transistors on a single silicon chip.'],
    ['Microprocessor', 'An entire CPU on one chip; basis of the 4th generation.'],
    ['VLSI', 'Very Large Scale Integration; thousands to millions of transistors on a chip.'],
    ['Supercomputer', 'Fastest computer, used for complex scientific calculations.'],
    ['Mainframe', 'Powerful computer serving thousands of users at once.'],
    ['GUI', 'Graphical User Interface; you work with pictures and clicks instead of typed commands.'],
    ['WIMP', 'Window, Icon, Menu, Pointer, the four core GUI elements.'],
    ['Hybrid computer', 'Combines analog and digital features.']
  ],
  en: `Let's travel through the history of computers, generation by generation, like a family tree.
The first generation used vacuum tubes. These were big glass bulbs that got very hot. Machines like ENIAC filled a whole room. The second generation used transistors, which were small and cooler. The third generation used integrated circuits, many transistors on one chip. The fourth generation, from 1971 onwards, uses the microprocessor, a whole CPU on one chip. That is why personal computers became possible. The fifth generation is about artificial intelligence and parallel processing.
Memory trick: V T I M A. Vacuum tube, Transistor, IC, Microprocessor, AI. Say it like "Vitima".
Now types of computers by power. The supercomputer is the strongest, used for weather forecasting and space research. India's famous series is PARAM. Next is the mainframe, used by banks and railways where thousands of users work at the same time. Then the minicomputer, and last the microcomputer, which is your PC, laptop or phone. So decreasing order is super, mainframe, mini, micro.
Next, GUI terms. GUI means graphical user interface, where you click pictures instead of typing commands. Remember WIMP. Window is the area of screen showing a program. Icon is the small picture for a folder or program. Menu is the list of options. Pointer is the arrow you move to select things.
What does UGC ask? Which technology made the first generation: vacuum tube. Arrange computers by processing power. And match WIMP terms. The trap is putting mainframe above supercomputer. The supercomputer always comes first.`,
  hi: `चलिए computers का इतिहास generation by generation देखते हैं, जैसे कोई family tree.
First generation में vacuum tubes थे। ये बड़े काँच के bulbs थे जो बहुत गरम होते थे। ENIAC जैसी machines पूरे कमरे में भर जाती थीं। Second generation में transistors आए, जो छोटे और ठंडे थे। Third generation में integrated circuits आए, यानी एक chip पर कई transistors. Fourth generation, 1971 से, microprocessor use करती है, यानी पूरा CPU एक chip पर। इसी वजह से personal computers बन पाए। Fifth generation artificial intelligence और parallel processing की है।
Memory trick: V T I M A. Vacuum tube, Transistor, IC, Microprocessor, AI.
अब power के हिसाब से computers के types. Supercomputer सबसे ताकतवर है, जो weather forecasting और space research में लगता है। India की famous series है PARAM. उसके बाद mainframe, जो banks और railways में use होता है जहाँ हज़ारों users एक साथ काम करते हैं। फिर minicomputer, और आखिर में microcomputer, यानी आपका PC, laptop या phone. तो decreasing order है super, mainframe, mini, micro.
अब GUI terms. GUI मतलब graphical user interface, जहाँ आप commands type करने की बजाय pictures पर click करते हैं। WIMP याद रखिए। Window screen का वो हिस्सा है जो एक program दिखाता है। Icon किसी folder या program की छोटी picture है। Menu options की list है। Pointer वो arrow है जिससे आप चीज़ें select करते हैं।
UGC क्या पूछता है? First generation की key technology क्या थी: vacuum tube. Processing power के हिसाब से computers arrange कीजिए। और WIMP terms match कीजिए। Trap यह है कि mainframe को supercomputer से ऊपर रख देना। Supercomputer हमेशा सबसे ऊपर आता है।`
});

NEW('p1u8', { h: 'Input/output devices, keyboard keys and recognition systems', hy: 1, html: `
<div class="vs"><div><h4>Input devices</h4><p class="small">Keyboard, mouse, scanner, joystick, light pen, touchpad, microphone, webcam, MICR, OCR, OMR, barcode/QR reader, biometric (fingerprint, iris) scanner</p></div><div><h4>Output devices</h4><p class="small">Monitor (LCD, LED), printer, plotter, speaker, headphones, projector. <b>Both:</b> touchscreen, modem</p></div></div>
<p><b>Printers:</b> Impact (dot-matrix, daisy wheel; strike a ribbon) vs Non-impact (inkjet, laser, thermal). Plotters draw large engineering drawings.</p>
<p><b>Keyboard key types</b></p>
<table><tr><th>Key type</th><th>Examples</th></tr>
<tr><td>Alphanumeric</td><td>A–Z, 0–9</td></tr>
<tr><td>Digit keys</td><td>Numeric keypad</td></tr>
<tr><td>Special character keys</td><td>+, @, &amp;, #, %</td></tr>
<tr><td>Non-printable keys</td><td>Backspace, Return/Enter, Spacebar, Esc, Tab</td></tr>
<tr><td>Function keys</td><td>F1 to F12 (F1 = Help in most programs)</td></tr>
<tr><td>Modifier keys</td><td>Shift, Ctrl, Alt</td></tr>
<tr><td>Toggle keys</td><td>Caps Lock, Num Lock, Scroll Lock</td></tr>
<tr><td>Navigation / cursor keys</td><td>Arrows, Home, End, Page Up, Page Down</td></tr></table>
<p><b>Recognition systems (direct data entry)</b></p>
<table><tr><th>Device</th><th>What it reads</th><th>Where used</th></tr>
<tr><td><b>MICR</b> – Magnetic Ink Character Recognition</td><td>Characters printed in magnetic ink</td><td>Cheque numbers in banks</td></tr>
<tr><td><b>OCR</b> – Optical Character Recognition</td><td>Printed or handwritten text into editable text</td><td>Car number plates, scanned books</td></tr>
<tr><td><b>OMR</b> – Optical Mark Recognition</td><td>Marks/bubbles on a specially printed sheet</td><td>Exam answer sheets, surveys</td></tr>
<tr><td><b>Barcode reader</b></td><td>Pattern of lines (QR = 2-D code)</td><td>Product billing at shops</td></tr></table>
<div class="box trick"><b>Trick</b><p>MICR = Money (cheques). OMR = Marks (bubbles). OCR = Characters (text, plates). Barcode = Billing.</p></div>
<div class="box pyq"><b>PYQ</b><p>MICR–cheque numbers; OCR–car number plates; OMR–marks on special sheets; Barcode–product info at billing. Digit keys–numeric keypad; special–+, @, &amp;; non-printable–backspace, return, spacebar; function–F1 to F12.</p></div>` }, {
  ex: [
    ['Your cheque book has MICR', 'Look at the bottom strip of any cheque: the numbers there are printed in magnetic ink. The bank\'s MICR machine reads the cheque number and bank code at high speed, even if someone has scribbled over it. That is why the clearing house can sort lakhs of cheques a day.'],
    ['OMR sheet in the UGC exam', 'In pen-and-paper exams you darken bubbles with a black ball pen. The OMR machine only detects whether a bubble is marked; it does not read your handwriting. If you need a machine to read written words, like a car number plate at a toll plaza, that is OCR.'],
    ['Barcode at the supermarket', 'At D-Mart the cashier beeps each packet. The barcode reader picks up the product code, the price comes from the computer, and it is added to your bill total. No typing, fewer errors.']
  ],
  w: [
    ['Input device', 'Hardware that sends data into the computer.'],
    ['Output device', 'Hardware that shows or delivers results from the computer.'],
    ['MICR', 'Magnetic Ink Character Recognition; reads magnetic-ink numbers on cheques.'],
    ['OCR', 'Optical Character Recognition; turns images of text into editable text.'],
    ['OMR', 'Optical Mark Recognition; detects marks in fixed positions on a form.'],
    ['Barcode', 'Machine-readable pattern of bars storing a product code.'],
    ['Function keys', 'F1 to F12 keys that perform program-specific tasks.'],
    ['Toggle key', 'Key that switches a mode on or off, like Caps Lock.'],
    ['Non-printable key', 'Key that performs an action but prints no visible character, like Backspace.'],
    ['Plotter', 'Output device that draws large, precise graphics like maps and building plans.']
  ],
  en: `Today we will learn how data goes into the computer and how results come out.
Input devices send data in. Keyboard, mouse, scanner, microphone, webcam, joystick and light pen are all input devices. Output devices show results. Monitor, printer, speaker, projector and plotter are output devices. A touchscreen is both input and output, because you touch it and it also shows you things.
Now the keyboard. UGC has asked about key types. Digit keys are on the numeric keypad. Special character keys are symbols like plus, at the rate, and ampersand. Non-printable keys do an action but print nothing visible, like backspace, return and spacebar. Function keys are F1 to F12. Then there are modifier keys like Shift, Control and Alt, and toggle keys like Caps Lock and Num Lock that switch something on or off.
Now the most important part, recognition systems. These read data directly without typing. MICR means magnetic ink character recognition. It reads the numbers printed in magnetic ink at the bottom of a bank cheque. OCR means optical character recognition. It reads printed or written characters, like a car number plate, and turns them into editable text. OMR means optical mark recognition. It reads marks or bubbles on a specially printed sheet, like an exam answer sheet. A barcode reader reads the lines on a product at the billing counter.
Memory trick: MICR is Money, OMR is Marks, OCR is Characters, Barcode is Billing.
What does UGC ask? Exactly this matching. The trap is mixing OCR and OMR. OMR only checks if a bubble is filled. OCR actually reads letters and numbers.`,
  hi: `आज हम सीखेंगे कि data computer के अंदर कैसे जाता है और result बाहर कैसे आता है।
Input devices data अंदर भेजते हैं। Keyboard, mouse, scanner, microphone, webcam, joystick और light pen सब input devices हैं। Output devices result दिखाते हैं। Monitor, printer, speaker, projector और plotter output devices हैं। Touchscreen input और output दोनों है, क्योंकि आप उसे touch भी करते हैं और वो आपको चीज़ें दिखाता भी है।
अब keyboard. UGC ने key types पूछे हैं। Digit keys numeric keypad पर होती हैं। Special character keys symbols हैं, जैसे plus, at the rate और ampersand. Non-printable keys कोई action करती हैं लेकिन कुछ दिखाई देने वाला print नहीं करतीं, जैसे backspace, return और spacebar. Function keys हैं F1 से F12. फिर modifier keys हैं जैसे Shift, Control और Alt, और toggle keys जैसे Caps Lock और Num Lock जो कुछ on या off करती हैं।
अब सबसे important हिस्सा, recognition systems. ये बिना typing के data सीधे पढ़ते हैं। MICR मतलब magnetic ink character recognition. यह bank cheque के नीचे magnetic ink में छपे numbers पढ़ता है। OCR मतलब optical character recognition. यह छपे या लिखे characters पढ़ता है, जैसे car की number plate, और उन्हें editable text बनाता है। OMR मतलब optical mark recognition. यह खास छपी sheet पर marks या bubbles पढ़ता है, जैसे exam की answer sheet. Barcode reader billing counter पर product की lines पढ़ता है।
Memory trick: MICR मतलब Money, OMR मतलब Marks, OCR मतलब Characters, Barcode मतलब Billing.
UGC क्या पूछता है? बिल्कुल यही matching. Trap है OCR और OMR को mix करना। OMR सिर्फ देखता है कि bubble भरा है या नहीं। OCR सच में letters और numbers पढ़ता है।`
});

NEW('p1u8', { h: 'Software and programming / scripting languages', hy: 1, html: `
<table><tr><th>Type</th><th>Meaning</th><th>Examples</th></tr>
<tr><td><b>System software</b></td><td>Runs and manages the hardware</td><td>Operating systems (Windows, Linux, macOS, Android), device drivers</td></tr>
<tr><td><b>Utility software</b></td><td>Maintenance tasks</td><td>Antivirus, disk cleanup, file compression (WinZip)</td></tr>
<tr><td><b>Application software</b></td><td>Does a user task</td><td>MS Word, Excel, Tally, PowerPoint, Prezi, browsers</td></tr>
<tr><td><b>Firmware</b></td><td>Software permanently in hardware chips</td><td>BIOS in ROM</td></tr></table>
<div class="vs"><div><h4>Open source</h4><p class="small">Source code free to view and modify: Linux, LibreOffice, Firefox, Python</p></div><div><h4>Proprietary</h4><p class="small">Owned, licensed, code closed: Windows, MS Office. <b>Freeware</b> = free to use; <b>shareware</b> = free trial, pay later</p></div></div>
<p><b>Levels of programming languages</b></p>
<div class="flow"><div>Machine language<small>0s and 1s (1GL)</small></div><div>Assembly language<small>mnemonics like ADD, MOV (2GL)</small></div><div>High-level<small>FORTRAN, COBOL, C, C++, Java (3GL)</small></div><div>4GL<small>SQL, report generators</small></div></div>
<table><tr><th>Translator</th><th>Works how</th></tr>
<tr><td>Assembler</td><td>Assembly → machine code</td></tr>
<tr><td>Compiler</td><td>Translates the whole program at once (C, C++)</td></tr>
<tr><td>Interpreter</td><td>Translates and runs line by line (Python, JavaScript)</td></tr></table>
<div class="mini-grid"><div><b>FORTRAN</b>FORmula TRANslation – scientific</div><div><b>COBOL</b>COmmon Business Oriented Language – business</div><div><b>Scripting languages</b>JavaScript, Python, PHP, Perl, VBScript / Visual Basic for Applications, Ruby</div><div><b>Markup, not programming</b>HTML, XML</div></div>
<div class="box trap"><b>Trap</b><p>HTML is a markup language, not a programming language. Among FORTRAN 95, COBOL, C++ and Visual Basic, the scripting language asked by UGC is <b>Visual Basic</b>. Google is a search engine, not software you install.</p></div>
<div class="box tip"><b>Presentation tools</b><p>PowerPoint, Google Slides, Keynote; <b>Prezi</b> gives a zooming, non-linear canvas, ideal for interactive timelines (asked in PYQ).</p></div>` }, {
  ex: [
    ['Hardware is the kitchen, software is the recipe', 'A kitchen with a stove and utensils cannot make dal by itself; it needs a recipe and a cook. The computer is hardware; the operating system is the cook who runs the kitchen, and apps like Tally or Excel are the recipes for specific dishes.'],
    ['Compiler vs interpreter at a wedding speech', 'A compiler is like a translator who takes the full English speech beforehand and hands you a complete Hindi copy. An interpreter is like the person standing next to the speaker, translating sentence by sentence live. The first runs faster later; the second shows mistakes immediately.'],
    ['Excel macro is scripting', 'An accountant records a small macro in Excel that formats every sheet in one click. That macro is written in VBA, Visual Basic for Applications, a scripting language that automates tasks inside another program.']
  ],
  w: [
    ['System software', 'Programs that manage hardware and run other programs, like an OS.'],
    ['Application software', 'Programs that help users do specific tasks, like Word or Tally.'],
    ['Operating system', 'Main system software managing memory, files, devices and programs.'],
    ['Firmware', 'Software stored permanently on a hardware chip, like BIOS.'],
    ['Open source', 'Software whose source code anyone can see and modify.'],
    ['Compiler', 'Translates a whole high-level program into machine code at once.'],
    ['Interpreter', 'Translates and executes a program one line at a time.'],
    ['Assembler', 'Converts assembly language into machine language.'],
    ['Scripting language', 'Interpreted language used to automate tasks or add features to web pages and apps.'],
    ['Markup language', 'Uses tags to format and structure content, like HTML; it does not compute.']
  ],
  en: `Hardware is the body of the computer, and software is its mind. Without software, a computer is a box of metal.
Software has two big families. System software runs the machine. The operating system is the main one, like Windows, Linux, macOS or Android. Device drivers and utilities like antivirus also belong here. Application software does a job for you, like MS Word, Excel, Tally, PowerPoint or a browser. Firmware is software fixed inside a chip, like the BIOS.
Now languages. A computer understands only zeros and ones. That is machine language, the first generation. Assembly language uses short words like ADD and MOV, the second generation. High-level languages look like English, such as FORTRAN, COBOL, C, C++ and Java. FORTRAN means formula translation and was for science. COBOL means common business oriented language and was for business.
To change high-level code into machine code we need translators. An assembler converts assembly. A compiler translates the whole program at once, like translating a full book before printing. An interpreter translates line by line, like a live translator at a speech.
Scripting languages are light languages used to automate tasks or make web pages interactive. JavaScript, Python, PHP, Perl and Visual Basic scripting are examples. HTML is not a programming language at all. It is a markup language that only formats a page.
Memory trick: Compiler Collects all, Interpreter goes one by one.
What does UGC ask? Which of these is a scripting language, with options FORTRAN, COBOL, C plus plus and Visual Basic. The answer is Visual Basic. Also which tool suits an interactive zooming timeline: Prezi.`,
  hi: `Hardware computer का शरीर है, और software उसका दिमाग। Software के बिना computer सिर्फ लोहे का डिब्बा है।
Software के दो बड़े परिवार हैं। System software machine को चलाता है। Operating system सबसे मुख्य है, जैसे Windows, Linux, macOS या Android. Device drivers और antivirus जैसी utilities भी इसी में आती हैं। Application software आपके लिए कोई काम करता है, जैसे MS Word, Excel, Tally, PowerPoint या browser. Firmware वो software है जो chip के अंदर fix होता है, जैसे BIOS.
अब languages. Computer सिर्फ zero और one समझता है। यह machine language है, first generation. Assembly language में ADD और MOV जैसे छोटे words होते हैं, second generation. High-level languages English जैसी दिखती हैं, जैसे FORTRAN, COBOL, C, C++ और Java. FORTRAN मतलब formula translation, जो science के लिए थी। COBOL मतलब common business oriented language, जो business के लिए थी।
High-level code को machine code में बदलने के लिए translators चाहिए। Assembler assembly को बदलता है। Compiler पूरा program एक साथ translate करता है, जैसे printing से पहले पूरी किताब का अनुवाद। Interpreter line by line translate करता है, जैसे भाषण में live translator.
Scripting languages हल्की languages हैं जो tasks automate करने या web pages को interactive बनाने के लिए use होती हैं। JavaScript, Python, PHP, Perl और Visual Basic scripting इसके examples हैं। HTML तो programming language है ही नहीं। यह markup language है जो सिर्फ page को format करती है।
Memory trick: Compiler सब एक साथ Collect करता है, Interpreter एक एक करके चलता है।
UGC क्या पूछता है? इनमें से scripting language कौन सी है, options FORTRAN, COBOL, C plus plus और Visual Basic. Answer है Visual Basic. और interactive zooming timeline के लिए कौन सा tool सही है: Prezi.`
});

NEW('p1u8', { h: 'Email, intranet and audio/video conferencing', hy: 1, html: `
<p><b>Email</b> (first network email with the @ sign: Ray Tomlinson, 1971). Address format: <b>username@domain</b>.</p>
<table><tr><th>Field / term</th><th>Meaning</th></tr>
<tr><td>To</td><td>Main recipient(s)</td></tr>
<tr><td>Cc (carbon copy)</td><td>Copy to others; all recipients can see Cc addresses</td></tr>
<tr><td>Bcc (blind carbon copy)</td><td>Copy whose address is hidden from other recipients</td></tr>
<tr><td>Subject</td><td>One-line topic of the mail</td></tr>
<tr><td>Attachment</td><td>File sent with the mail</td></tr>
<tr><td>Reply / Reply All / Forward</td><td>Answer sender only / answer everyone / send to a new person</td></tr>
<tr><td>Inbox, Outbox, Drafts, Spam</td><td>Received, waiting to send, unsent saved, junk</td></tr></table>
<div class="formula">SMTP = send mail · POP3 = download &amp; usually delete from server · IMAP = sync, mail stays on server</div>
<div class="vs"><div><h4>Intranet</h4><p class="small">Private network <b>inside</b> an organisation, built on internet technology (TCP/IP, browser). Only employees, protected by a firewall. E.g. a bank's staff portal.</p></div><div><h4>Extranet</h4><p class="small">Part of an intranet opened to <b>selected outsiders</b> like suppliers, dealers or customers, through login. <b>Internet</b> = public, open to all.</p></div></div>
<p><b>Audio / video conferencing</b>: real-time (synchronous) voice/video meeting between people at different places over a network.</p>
<div class="mini-grid"><div><b>VoIP</b>Voice over Internet Protocol: voice calls over internet (WhatsApp call)</div><div><b>Webinar</b>Web-based seminar: one-to-many presentation</div><div><b>Tools</b>Zoom, Google Meet, Microsoft Teams, Cisco Webex, Skype</div><div><b>Needs</b>Camera, mic, speakers, bandwidth, codec (compresses audio/video)</div></div>
<div class="vs"><div><h4>Synchronous</h4><p class="small">Same time: live class, video call, chat</p></div><div><h4>Asynchronous</h4><p class="small">Own time: email, recorded lecture, discussion forum</p></div></div>
<div class="box trap"><b>Trap</b><p>Bcc recipients are hidden; Cc recipients are visible. Email is asynchronous; video conferencing is synchronous. An intranet is not open to the public.</p></div>` }, {
  ex: [
    ['Cc vs Bcc for a wedding invitation', 'You email your wedding invite to 50 friends. If you put them all in Cc, everyone sees everyone\'s email id. Put them in Bcc, and each friend sees only your address. Bcc protects privacy in mass mails.'],
    ['Intranet at a bank branch', 'A bank clerk logs into the staff portal to check circulars and leave balance. Outsiders cannot open it even with the link. That private, inside-only network using web technology is an intranet; if dealers of a company get a login to check orders, that is an extranet.'],
    ['Family video call on Sunday', 'Every Sunday the family joins a Google Meet: dadi in Nagpur, chacha in Dubai, you in Pune, all live at the same time. That is synchronous video conferencing. The voice part travels as VoIP, and slow internet makes the video freeze because bandwidth is low.']
  ],
  w: [
    ['Cc', 'Carbon copy; sends a copy to others, visible to all recipients.'],
    ['Bcc', 'Blind carbon copy; copy whose address other recipients cannot see.'],
    ['Attachment', 'A file sent along with an email.'],
    ['Spam', 'Unwanted bulk email, often advertising or scams.'],
    ['Intranet', 'Private organisation-only network using internet technology.'],
    ['Extranet', 'Intranet portion opened to selected outside partners.'],
    ['VoIP', 'Voice over Internet Protocol; making voice calls over the internet.'],
    ['Webinar', 'A seminar or lecture conducted live over the web.'],
    ['Bandwidth', 'Amount of data a connection can carry per second.'],
    ['Synchronous', 'Happening at the same time for all participants, like a live call.']
  ],
  en: `Let's learn the language of email and online meetings, which UGC loves to ask.
An email address has two parts, the username and the domain, joined by the at the rate sign. The first network email using this sign was sent by Ray Tomlinson in 1971.
In an email, To is the main person. Cc means carbon copy. Everyone can see who got the copy. Bcc means blind carbon copy. The Bcc person gets the mail, but others cannot see their address. Think of Bcc as a hidden guest at a party. Subject is the one-line topic. Attachment is a file sent along. Reply answers only the sender, Reply All answers everyone, and Forward sends the mail to a new person.
Protocols again. SMTP sends mail. POP3 downloads mail to your device. IMAP keeps mail synced on the server, so you see the same inbox on phone and laptop.
Now intranet. An intranet is a private network inside one organisation, using the same technology as the internet. Only employees can enter. An extranet opens a part of that intranet to selected outsiders like suppliers or dealers. The internet is open to everyone. Trick: Intra means inside, Extra means a few extra guests, Inter means everyone.
Audio and video conferencing means people in different places meeting live over a network, using tools like Zoom, Google Meet or Microsoft Teams. It is synchronous, meaning same time. Email is asynchronous, meaning each person reads at their own time. VoIP means voice over internet protocol, like a WhatsApp call. A webinar is a one-to-many online seminar.
What does UGC ask? The difference between Cc and Bcc, intranet versus extranet, and which mode is synchronous. Don't call email synchronous.`,
  hi: `चलिए email और online meetings की भाषा सीखते हैं, जो UGC को बहुत पसंद है।
Email address के दो हिस्से होते हैं, username और domain, जो at the rate sign से जुड़े होते हैं। इस sign के साथ पहली network email Ray Tomlinson ने 1971 में भेजी थी।
Email में To मतलब main person. Cc मतलब carbon copy. सबको दिखता है कि copy किसको गई। Bcc मतलब blind carbon copy. Bcc वाले को mail मिलता है, लेकिन बाकी लोग उसका address नहीं देख सकते। Bcc को party का छिपा हुआ मेहमान समझिए। Subject एक line का topic है। Attachment साथ भेजी गई file है। Reply सिर्फ sender को जवाब देता है, Reply All सबको, और Forward mail को किसी नए इंसान को भेजता है।
Protocols फिर से। SMTP mail भेजता है। POP3 mail को आपके device पर download करता है। IMAP mail को server पर sync रखता है, इसलिए phone और laptop पर एक जैसा inbox दिखता है।
अब intranet. Intranet एक organisation के अंदर का private network है, जो internet वाली technology ही use करता है। सिर्फ employees अंदर आ सकते हैं। Extranet उस intranet का एक हिस्सा कुछ चुने हुए बाहरी लोगों के लिए खोलता है, जैसे suppliers या dealers. Internet सबके लिए खुला है। Trick: Intra मतलब अंदर, Extra मतलब कुछ extra मेहमान, Inter मतलब सब।
Audio और video conferencing मतलब अलग अलग जगह के लोग network पर live मिलते हैं, Zoom, Google Meet या Microsoft Teams जैसे tools से। यह synchronous है, यानी एक ही समय पर। Email asynchronous है, यानी हर कोई अपने समय पर पढ़ता है। VoIP मतलब voice over internet protocol, जैसे WhatsApp call. Webinar एक से बहुतों के लिए online seminar है।
UGC क्या पूछता है? Cc और Bcc का फर्क, intranet और extranet का फर्क, और कौन सा mode synchronous है। Email को synchronous मत कहिए।`
});
