/* Original age-appropriate starter deck. Each prompt is distinct. */
(function(root){
const packs={
 truth:[
 ["What is something you used to judge people for until you understood it yourself?",1],["What is a small decision that quietly changed the direction of your life?",1],["What is a compliment you struggle to believe even when it is sincere?",1],["When have you been completely sure you were right and later realized you were not?",3],["What is a belief you inherited without ever deciding whether you agreed with it?",1],["What is something you wish you had asked instead of making an assumption?",2],["What part of your personality comes out only when you feel completely comfortable?",1],["When has being right mattered less than keeping a friendship?",3],["What ordinary thing tells you more about a person than their words do?",1],["What is a time you were more attached to winning an argument than understanding it?",3],["What is something you are getting better at admitting you do not know?",2],["What is a competition you stopped caring about once you realized the prize did not matter?",2],["If your decisions had a recurring theme, what would it be?",4],["What is a moment when a person surprised you in a way that changed your opinion of them?",2],["What truth about yourself took the longest to accept?",5],["What is a rule you follow in public but question in private?",3]],
 dare:[
 ["Give a thirty-second pitch for a belief you changed, explaining what changed your mind.",1],["Describe your current chapter of life as a movie synopsis without naming anyone.",1],["Defend the idea that being misunderstood can sometimes be a good thing.",3],["Invent a question that reveals more about a person than asking about their hobbies.",1],["Give a one-sentence speech that could change how people think about failure.",2],["Pitch a new holiday that celebrates something society does not value enough.",1],["Argue both sides of whether intentions matter more than outcomes.",3],["Explain a complicated idea you believe in using only everyday words.",2],["Tell a short story where the obvious villain turns out to have a reasonable argument.",1],["Choose an ordinary object and turn it into a metaphor for human relationships.",3],["Give a closing argument in an imaginary trial about whether second chances should be unlimited.",4],["Invent a fictional headline about the best possible version of your future.",2],["Give two equally convincing but opposite answers to a philosophical question of your choice.",5],["Describe an imaginary society where nobody can compare achievements, and explain one consequence.",2],["Create a thirty-second monologue from the perspective of your future self about a choice you face today.",5],["Pitch an invention that solves a social problem, then explain its biggest unintended consequence.",4]],
 love:[
 ["What makes someone feel easy to be yourself around?",1],["Can a crush change the way you interpret completely ordinary events?",2],["What would you want to learn about someone before deciding you like them?",1],["What does a healthy disagreement between two people who like each other look like?",1],["Can someone become less appealing after you see how they treat people they do not need?",3],["How can you tell whether you are excited about a person or about the possibility of a relationship?",2],["What is a quiet act of consideration that deserves more credit?",1],["What is a question you wish people asked each other earlier in dating?",2],["Can being too eager to impress someone stop them from getting to know you?",3],["What does mutual effort look like when two people express care differently?",1],["Should a relationship change your priorities or fit into the priorities you already have?",2],["If someone remembers every detail about you but rarely listens to your opinions, what would that tell you?",3],["What is a sign that two people bring out the best in each other?",1],["What matters more on a first date: feeling understood or discovering something unexpected?",1],["Can trying to be the perfect partner make a relationship less authentic?",4],["Would you want a relationship that challenges who you are or one that gives you room to become who you want?",5]],
 filter:[
 ["What is something people assume about confidence that you think is wrong?",2],["Have you ever agreed with a group opinion just to avoid becoming the odd one out?",3],["What is a behavior people call honesty when it is actually a lack of consideration?",3],["What is the difference between being independent and refusing to ask for help?",4],["When have you mistaken someone being quiet for them being uninterested?",2],["What is a socially accepted habit that would seem absurd if everyone explained why they do it?",3],["What is something people demand from others but rarely offer themselves?",4],["If every excuse you made came with a more accurate explanation, what pattern might appear?",5],["What is a personal preference that people unfairly treat as a moral issue?",3],["Can a person be kind in private and unfair in public without noticing the contradiction?",4],["What is a question people avoid because an answer might change how they see themselves?",5],["Which is more difficult: admitting you were unfair or accepting that someone was unfair to you?",3]],
 friends:[
 ["Who would defend their best friend in public but disagree with them in private?", 5],["Who would be the first to abandon the group's plans for a crush?", 5],["Who would be the most different if they stopped caring about people's opinions?", 5],["Who would forgive a betrayal but remember it forever?", 5],["Who would win a debate about something they know absolutely nothing about?", 5],["Who would break their own rules for someone they love?", 5],["Who would struggle the most to accept a brutally honest opinion?", 5],["Who would choose being right over ending an argument?", 5],["Who would give the best advice and make the exact opposite decision?", 5],["Who would become a completely different person around their crush?", 5],["Who would accidentally turn a talking stage into a three-season emotional drama?", 5],["Who would say \"I'm done with them\" and change their mind the next morning?", 5],["Who would develop feelings during a fake-dating movie plot?", 5],["Who would plan their entire future after one good conversation?", 5],["Who would write the longest paragraph and ultimately send \"okay\"?", 5],["Who would make the most complicated decision between love and ambition?", 5]],
 deep:[
 ["What ordinary memory would you keep if you could save only one from this year?",1],["What does feeling genuinely understood mean to you?",1],["What ability would change your life most if learning it took no effort?",1],["Can a friendship remain strong even when two people grow in different directions?",1],["What is a quiet achievement that matters to you more than public recognition?",1],["What value would you want your future self to protect even if everything else changed?",2],["What has someone's unexpected kindness taught you about people?",1],["Is home more about where you belong or where you are free to be yourself?",2],["What would you pursue if you knew nobody would compare your progress with theirs?",2],["What is something you understand differently now than you did a year ago?",2],["How do you tell the difference between feeling comfortable and feeling accepted?",2],["What would you want your younger self to know about outgrowing expectations?",2]],
 chaos:[
 ["If everyone had a personal instruction manual, what would be the first line of yours?",1],["If every decision came with a preview of its consequences, would life become better or worse?",3],["If you could ask a future historian one question about our generation, what would it be?",3],["If your personality could be represented by a room, what would surprise visitors?",1],["If everyone could hear one sentence from their future self, what kind of sentence would be most useful?",2],["If memories could be traded like books, would you ever exchange one for someone else's perspective?",4],["If your friend group had to design a new society, what would its first principle be?",2],["If you could remove one social convention overnight, what unexpected consequence might follow?",5],["If a machine could tell you whether a belief was truly yours or learned from others, would you use it?",4],["If every person had a public score for kindness, would genuine kindness become more or less common?",5],["If you could create a parallel universe where one major social rule never existed, which rule would you choose?",4],["If the world gave everyone exactly what they deserved for one day, what would be the hardest thing to define?",5]]};
const labels={truth:'Truth',dare:'Dare',love:'Love Life',filter:'No Filter',friends:'Friendship Destroyer',deep:'Deep Conversations',chaos:'Chaos Card'};
const deck=Object.entries(packs).flatMap(([category,items])=>items.map(([text,intensity],i)=>({id:`${category}-${i+1}`,category,intensity,type:category==='friends'?'vote':category==='dare'?'dare':'prompt',text,tags:[category],groupParticipation:false,voting:category==='friends'})));

// Reviewed modern-dating expansion; themes are metadata, not additional game modes.
const modern={
 "love": [
  [
   "talking-stage",
   3,
   "At what point does avoiding a conversation about the future become a decision about the future?"
  ],
  [
   "situationships",
   4,
   "If two people give the same relationship completely different meanings, whose responsibility is it to address that?"
  ],
  [
   "casual-dating",
   4,
   "What is the difference between giving someone freedom and leaving them in uncertainty?"
  ],
  [
   "modern-dating",
   3,
   "When is a communication preference a genuine incompatibility rather than a problem to fix?"
  ],
  [
   "red-flags",
   4,
   "Which red flag do people mistake for confidence?"
  ],
  [
   "ex-files",
   4,
   "What would need to change for two people to build a healthier friendship after a breakup?"
  ],
  [
   "boundaries",
   3,
   "Can a personal boundary be reasonable even if the other person does not understand it?"
  ],
  [
   "situationships",
   5,
   "If a relationship looks wonderful from the outside but feels exhausting on the inside, what should matter more?"
  ],
  [
   "modern-dating",
   4,
   "Which tells you more about a person's intentions: what they explain or what they consistently leave unexplained?"
  ],
  [
   "casual-dating",
   5,
   "Can staying in a relationship out of kindness eventually become unkind?"
  ],
  [
   "red-flags",
   5,
   "Which supposedly romantic gesture can actually feel controlling?"
  ],
  [
   "talking-stage",
   4,
   "Would you rather someone admit they are unsure or promise something they cannot deliver?"
  ],
  [
   "ex-files",
   5,
   "Can you accept an ending without ever understanding why it happened?"
  ],
  [
   "modern-dating",
   5,
   "Is an unclear promise more unfair than an honest rejection?"
  ],
  [
   "boundaries",
   4,
   "When does playful flirting stop being harmless in a relationship?"
  ],
  [
   "talking-stage",
   3,
   "Can two people feel a connection for completely different reasons?"
  ],
  [
   "casual-dating",
   3,
   "Is being clear about your intentions enough if your behavior sends a different message?"
  ],
  [
   "red-flags",
   3,
   "What kind of emotional maturity is easy to overlook because it is not dramatic?"
  ],
  [
   "situationships",
   4,
   "What would make a promising relationship the wrong choice despite mutual respect?"
  ],
  [
   "modern-dating",
   4,
   "Which expectation about dating would change most if nobody could see anyone else's relationship?"
  ]
 ],
 "filter": [
  [
   "delulu",
   3,
   "What is a difference between evidence and an assumption that people forget when they like someone?"
  ],
  [
   "delulu",
   4,
   "Can anticipating rejection change your behavior enough to create a misunderstanding?"
  ],
  [
   "no-filter",
   4,
   "Why might being wanted feel more important to someone than being understood?"
  ],
  [
   "no-filter",
   5,
   "What is more uncomfortable: discovering you misunderstood someone or realizing they misunderstood you?"
  ],
  [
   "modern-dating",
   5,
   "What is the difference between being mysterious and being terrible at communication?"
  ],
  [
   "talking-stage",
   4,
   "Can someone lose interest because they finally got to know the real person rather than the version they imagined?"
  ],
  [
   "ex-files",
   4,
   "What makes a second chance a bad idea even when feelings remain?"
  ],
  [
   "red-flags",
   5,
   "What dating double standard deserves to disappear?"
  ],
  [
   "brutal-truth",
   5,
   "What relationship expectation once seemed obvious to you but now feels questionable?"
  ],
  [
   "delulu",
   5,
   "If social media disappeared for a month, which dating misunderstandings would disappear with it?"
  ],
  [
   "no-filter",
   3,
   "Why can a small moment with someone you like feel more important than it objectively is?"
  ],
  [
   "modern-dating",
   4,
   "When does a difference in communication styles become a difference in emotional needs?"
  ],
  [
   "brutal-truth",
   5,
   "When does trying to play it cool become simply being dishonest?"
  ],
  [
   "situationships",
   5,
   "Is saying you are not ready for commitment fair if you keep acting like you are in a relationship?"
  ],
  [
   "red-flags",
   4,
   "What romantic plot would become a completely different story if both characters communicated clearly?"
  ],
  [
   "boundaries",
   4,
   "What is the difference between asking for reassurance and expecting someone to read your mind?"
  ],
  [
   "ex-files",
   5,
   "Would an apology matter if the same behavior kept happening?"
  ],
  [
   "delulu",
   4,
   "If you could see the assumptions behind every text you receive, would conversations become easier or harder?"
  ],
  [
   "no-filter",
   5,
   "Which is harder: admitting you like someone or admitting you no longer do?"
  ],
  [
   "modern-dating",
   3,
   "What is an explanation that sounds reasonable but does not actually resolve a disagreement?"
  ]
 ],
 "truth": [
  [
   "brutal-truth",
   3,
   "What is a friendship lesson you learned by being wrong rather than by being right?"
  ],
  [
   "brutal-truth",
   4,
   "When is being honest kinder than trying to avoid an awkward conversation?"
  ],
  [
   "delulu",
   5,
   "What is a conclusion you once reached before you had enough information?"
  ],
  [
   "modern-dating",
   4,
   "What relationship advice sounds wise until you apply it to a complicated real situation?"
  ],
  [
   "boundaries",
   3,
   "What is something you wish people understood about saying no?"
  ],
  [
   "no-filter",
   5,
   "What ordinary opinion of yours has an unexpectedly complicated reason behind it?"
  ]
 ],
 "friends": [
  [
    "friendship-chaos",
    5,
    "Who would be the first to fall for their own dating delusions?"
  ],
  [
    "friendship-chaos",
    5,
    "Who would reject their ideal type and fall for the complete opposite?"
  ],
  [
    "friendship-chaos",
    5,
    "Who would need a board meeting with the entire friend group before replying to their crush?"
  ],
  [
    "friendship-chaos",
    5,
    "Who would have the most unpredictable dating history ten years from now?"
  ],
  [
    "friendship-chaos",
    5,
    "Who would be the hardest to defeat in a battle of persuasion?"
  ],
  [
    "friendship-chaos",
    5,
    "Who would question their entire existence after watching a philosophical movie?"
  ]
],
 "deep": [
  [
   "boundaries",
   3,
   "How can friends disagree without making each other feel dismissed?"
  ],
  [
   "love-and-chaos",
   4,
   "Can a person trust someone's intentions and still doubt their judgment?"
  ],
  [
   "ex-files",
   4,
   "What is something a disappointing experience can teach you that a successful one cannot?"
  ],
  [
   "boundaries",
   5,
   "How do you know when it is time to stop trying to change someone?"
  ]
 ],
 "chaos": [
  [
   "delulu",
   4,
   "Design a fictional dating show where contestants must resolve moral dilemmas rather than compete for attention."
  ],
  [
   "modern-dating",
   5,
   "Invent a fictional matching app that pairs people by the beliefs they are willing to reconsider."
  ],
  [
   "no-filter",
   5,
   "Imagine a world where every misunderstanding must be resolved within twenty-four hours. What changes first?"
  ],
  [
   "red-flags",
   4,
   "Invent a fictional relationship law that sounds fair at first but creates an unexpected dilemma."
  ]
 ]
};
for(const [category,items] of Object.entries(modern)){for(const [theme,intensity,text] of items){deck.push({id:`modern-${category}-${deck.length+1}`,category,intensity,type:category==='friends'?'vote':'prompt',text,tags:[category,theme],groupParticipation:false,voting:category==='friends'});}}
const editionRows=[
  ["truth", 1, "What is a small moment that made you rethink what really matters?", "किस छोटे से पल ने तुम्हें दोबारा सोचने पर मजबूर किया कि ज़िंदगी में असल में क्या मायने रखता है?", "Kis chhote se moment ne tumhe rethink karne par majboor kiya ki life mein actually kya matter karta hai?"],
  ["truth", 2, "What is a misunderstanding that taught you to ask questions instead of guessing?", "किस गलतफहमी ने तुम्हें अंदाज़ा लगाने के बजाय सवाल पूछना सिखाया?", "Kis misunderstanding ne tumhe guess karne ke bajaye questions poochhna sikhaya?"],
  ["truth", 3, "What is an opinion you would still defend if nobody in the room agreed?", "अगर कमरे में कोई भी सहमत न हो, तब भी तुम किस राय का समर्थन करोगे?", "Agar room mein koi bhi agree na kare, tab bhi tum kaunsi opinion defend karoge?"],
  ["truth", 4, "Have you ever acted unbothered when you were actually overthinking?", "क्या कभी तुमने चिंता होते हुए भी ऐसे दिखाया कि कोई फर्क नहीं पड़ता?", "Kabhi overthink karte hue bhi unbothered banne ki acting ki hai?"],
  ["truth", 5, "If your life had an unreliable narrator, what would they get wrong about you?", "अगर तुम्हारी ज़िंदगी की कहानी सुनाने वाला भरोसेमंद न हो, तो वह तुम्हारे बारे में क्या गलत बताएगा?", "Agar tumhari life ka narrator unreliable ho, toh woh tumhare baare mein kya galat batayega?"],
  ["dare", 1, "Invent a question that sounds simple but has no easy answer.", "एक ऐसा सवाल बनाओ जो सुनने में आसान लगे लेकिन उसका जवाब आसान न हो।", "Ek aisa question invent karo jo simple lage par jiska answer easy na ho."],
  ["dare", 2, "Give a twenty-second speech defending an everyday habit that people underestimate.", "किसी ऐसी रोज़मर्रा की आदत के समर्थन में बीस सेकंड बोलो जिसकी अहमियत लोग कम समझते हैं।", "Ek underrated everyday habit ko defend karte hue twenty-second speech do."],
  ["dare", 3, "Pitch a fictional app that helps people understand disagreements instead of winning them.", "एक ऐसे काल्पनिक ऐप का आइडिया दो जो लोगों को बहस जीतने के बजाय मतभेद समझने में मदद करे।", "Ek fictional app pitch karo jo logon ko arguments jeetne ke bajaye disagreements samajhne mein help kare."],
  ["dare", 4, "Argue both sides of whether it is better to be respected or understood.", "इस बात के दोनों पक्षों पर तर्क दो कि सम्मान पाना बेहतर है या समझा जाना।", "Respected hona better hai ya understood hona, dono sides argue karo."],
  ["dare", 5, "Give a closing statement in a fictional courtroom defending the right to change your mind.", "एक काल्पनिक अदालत में अपनी राय बदलने के अधिकार के समर्थन में अंतिम दलील दो।", "Ek fictional courtroom mein apna mind change karne ke right ko defend karte hue closing statement do."],
  ["love", 1, "What would make you feel comfortable disagreeing with someone on a first date?", "पहली डेट पर किसी से असहमत होने में तुम्हें क्या सहज महसूस कराएगा?", "First date par kisi se disagree karne mein kya tumhe comfortable feel karayega?"],
  ["love", 2, "What is a sign that someone respects you even when they gain nothing from it?", "किस बात से पता चलता है कि कोई बिना किसी फायदे के भी तुम्हारा सम्मान करता है?", "Kis cheez se pata chalta hai ki koi bina kisi benefit ke bhi tumhari respect karta hai?"],
  ["love", 3, "Can chemistry make you overlook incompatibility?", "क्या आकर्षण की वजह से अनमेल स्वभाव नज़रअंदाज़ हो सकता है?", "Kya chemistry ki wajah se incompatibility ignore ho sakti hai?"],
  ["love", 4, "If one person wants commitment and the other wants casual dating, what is the fairest next step?", "अगर एक व्यक्ति प्रतिबद्ध रिश्ता चाहता है और दूसरा सामान्य डेटिंग, तो आगे क्या करना सही होगा?", "Ek person commitment chahta hai aur doosra casual dating: fairest next step kya hoga?"],
  ["love", 5, "Would you rather hear an uncomfortable truth about a talking stage or keep guessing for weeks?", "बातचीत के शुरुआती दौर का असहज सच जानना बेहतर है या हफ्तों अंदाज़ा लगाना?", "Talking stage ka uncomfortable truth sunoge ya weeks tak guess karoge?"],
  ["love", 5, "Should people be judged by the relationship mistakes they made before they knew better?", "क्या लोगों को रिश्तों में की गई उन पुरानी गलतियों से आँकना चाहिए जो उन्होंने बेहतर समझ आने से पहले की थीं?", "Kya logon ko unki past relationship mistakes se judge karna chahiye jo better understanding aane se pehle hui thi?"],
  ["love", 5, "Can a person be a perfect match on paper and still be completely wrong for you?", "क्या कोई व्यक्ति देखने में बिल्कुल सही होकर भी तुम्हारे लिए गलत हो सकता है?", "Kya koi paper par perfect match hokar bhi tumhare liye completely wrong ho sakta hai?"],
  ["love", 5, "Can wanting to be chosen get in the way of deciding whom you actually want to choose?", "क्या किसी की पसंद बनने की चाहत तुम्हें यह तय करने से रोक सकती है कि तुम खुद किसे चुनना चाहते हो?", "Kya kisi ki choice banne ki chahat tumhe yeh decide karne se rok sakti hai ki tum khud kise choose karna chahte ho?"],
  ["filter", 1, "What dating norm would seem strange if nobody had grown up watching romantic movies?", "अगर कोई रोमांटिक फिल्में देखकर बड़ा न हुआ होता, तो डेटिंग का कौन सा चलन अजीब लगता?", "Agar koi romantic movies dekhkar bada na hua hota, toh dating ka kaunsa norm strange lagta?"],
  ["filter", 2, "Can two people remember the same conversation completely differently without either of them lying?", "क्या दो लोग एक ही बातचीत को बिल्कुल अलग तरीके से याद कर सकते हैं, बिना किसी के झूठ बोले?", "Kya do log same conversation ko completely alag tarah yaad kar sakte hain bina kisi ke jhooth bole?"],
  ["filter", 3, "What responsibility do we have for expectations we never communicated?", "जिन उम्मीदों के बारे में हमने कभी बताया ही नहीं, उनकी ज़िम्मेदारी हमारी कितनी है?", "Jo expectations humne kabhi communicate hi nahi ki, unki kitni responsibility hamari hai?"],
  ["filter", 4, "When does playing it cool turn into poor communication?", "बेपरवाह दिखना कब खराब बातचीत की आदत बन जाता है?", "Playing it cool kab poor communication ban jata hai?"],
  ["filter", 5, "Why is it sometimes easier to defend a decision than to admit it no longer makes sense?", "कभी-कभी यह मानने के बजाय किसी फैसले का बचाव करना आसान क्यों लगता है कि अब वह सही नहीं लगता?", "Kabhi-kabhi yeh admit karne ke bajaye kisi decision ko defend karna easy kyun lagta hai ki ab woh sense nahi banata?"],
  ["filter", 5, "Which is harder to recognize: a bad situation that feels familiar or a good situation that feels unfamiliar?", "किसे पहचानना ज़्यादा मुश्किल है: बुरी परिस्थिति जो जानी-पहचानी लगे, या अच्छी परिस्थिति जो अनजानी लगे?", "Kise recognize karna harder hai: bad situation jo familiar lage, ya good situation jo unfamiliar lage?"],
  ["filter", 5, "What relationship rule might be useful for one couple but unfair to another?", "रिश्ते का कौन सा नियम एक कपल के लिए उपयोगी लेकिन दूसरे के लिए अनुचित हो सकता है?", "Kaunsa relationship rule ek couple ke liye useful par doosre ke liye unfair ho sakta hai?"],
  ["filter", 5, "If every apology included a specific plan to do better, how would relationships change?", "अगर हर माफ़ी के साथ सुधार का एक ठोस तरीका भी बताया जाए, तो रिश्ते कैसे बदलेंगे?", "Agar har apology ke saath better karne ka specific plan ho, toh relationships kaise change honge?"],
  ["friends", 5, "Who would win a reality show without revealing their actual strategy?", "अपनी असली रणनीति बताए बिना रियलिटी शो कौन जीत जाएगा?", "Apni actual strategy reveal kiye bina reality show kaun jeetega?"],
  ["friends", 5, "Who would be the most unpredictable if money and reputation didn't matter?", "अगर पैसा और प्रतिष्ठा मायने न रखें तो सबसे अप्रत्याशित कौन होगा?", "Agar money aur reputation matter na karein toh sabse unpredictable kaun hoga?"],
  ["friends", 5, "Who would argue against their own opinion just to win a debate?", "सिर्फ बहस जीतने के लिए अपनी ही राय के खिलाफ तर्क कौन देगा?", "Sirf debate jeetne ke liye apni hi opinion ke against argue kaun karega?"],
  ["friends", 5, "Who would survive longest in a world where lying was impossible?", "ऐसी दुनिया में कौन सबसे लंबे समय तक टिकेगा जहाँ झूठ बोलना असंभव हो?", "Jis duniya mein jhooth bolna impossible ho, wahan sabse lamba kaun tikega?"],
  ["friends", 5, "Who would be the hardest person to understand even after knowing them for ten years?", "दस साल जानने के बाद भी किसे समझना सबसे मुश्किल होगा?", "Das saal jaanne ke baad bhi kise samajhna sabse mushkil hoga?"],
  ["deep", 1, "What memory means something completely different to you now than when it happened?", "किस याद का मतलब आज तुम्हारे लिए उस समय से बिल्कुल अलग है जब वह घटना हुई थी?", "Kaunsi memory ka meaning aaj tumhare liye us time se completely different hai jab woh moment hua tha?"],
  ["deep", 2, "How does someone earn trust in a situation where words are not enough?", "जहाँ सिर्फ बातें काफी न हों, वहाँ कोई भरोसा कैसे हासिल करता है?", "Jahan sirf words enough na hon, wahan koi trust kaise earn karta hai?"],
  ["deep", 3, "How can you tell when you need time alone rather than a change in your surroundings?", "तुम कैसे पहचानते हो कि तुम्हें माहौल बदलने के बजाय अपने लिए कुछ समय चाहिए?", "Tum kaise pehchante ho ki surroundings change karne ke bajaye tumhe alone time chahiye?"],
  ["deep", 4, "Can you care about someone without agreeing with their choices?", "क्या किसी के फैसलों से असहमत होकर भी उसकी परवाह कर सकते हो?", "Kisi ke choices se disagree karke bhi uski care kar sakte ho?"],
  ["deep", 5, "Can a friendship be successful even if it does not last forever?", "क्या कोई दोस्ती हमेशा न टिकने के बावजूद सफल हो सकती है?", "Kya koi friendship forever na chalne ke baad bhi successful ho sakti hai?"],
  ["chaos", 1, "If everyone could learn one thing from another person's perspective, what should it be?", "अगर हर इंसान किसी दूसरे के नज़रिए से एक बात सीख सके, तो वह क्या होनी चाहिए?", "Agar har person kisi doosre ke perspective se ek cheez seekh sake, toh woh kya honi chahiye?"],
  ["chaos", 2, "If the internet could answer only one question per person each day, what would change?", "अगर इंटरनेट हर इंसान के दिन में सिर्फ एक सवाल का जवाब दे सके, तो क्या बदल जाएगा?", "Agar internet har person ke din mein sirf ek question ka answer de sake, toh kya change hoga?"],
  ["chaos", 3, "If you could see the long-term impact of one ordinary decision, which kind of decision would you choose?", "अगर तुम किसी एक साधारण फैसले का लंबे समय का असर देख सको, तो किस तरह का फैसला चुनोगे?", "Agar tum ek ordinary decision ka long-term impact dekh sako, toh kis type ka decision choose karoge?"],
  ["chaos", 4, "Imagine a world where people are rewarded for admitting they were wrong. What would improve and what could go wrong?", "एक ऐसी दुनिया की कल्पना करो जहाँ गलत होने की बात मानने पर इनाम मिले। क्या बेहतर होगा और क्या बिगड़ सकता है?", "Imagine karo ek world jahan galat hone ka admission reward hota hai. Kya improve hoga aur kya galat ho sakta hai?"],
  ["chaos", 5, "If a court had to decide whether fairness means equal treatment or equal opportunity, which side would you argue?", "अगर अदालत तय करे कि निष्पक्षता का मतलब समान व्यवहार है या समान अवसर, तो तुम किस पक्ष में तर्क दोगे?", "Agar court decide kare ki fairness ka matlab equal treatment hai ya equal opportunity, toh tum kaunsi side argue karoge?"]
];
// Additional Friendship Destroyer cards (23 multilingual cards).
editionRows.push(
  ["friends", 5, "Who would make the most convincing fictional mastermind?", "काल्पनिक कहानी में सबसे विश्वसनीय मास्टरमाइंड कौन बनेगा?", "Fictional story mein sabse convincing mastermind kaun banega?"],
  ["friends", 5, "Who would be the first to challenge an unfair rule everyone else accepted?", "जिस अनुचित नियम को सब मान लें, उसे सबसे पहले चुनौती कौन देगा?", "Jo unfair rule sab accept kar lein, use sabse pehle challenge kaun karega?"],
  ["friends", 5, "Who would negotiate their way out of an impossible situation?", "किसी असंभव परिस्थिति से बातचीत के ज़रिए कौन निकल जाएगा?", "Impossible situation se negotiation karke kaun nikal jayega?"],
  ["friends", 5, "If everyone switched personalities for a week, whose life would be the most confusing?", "अगर सबकी पर्सनैलिटी एक हफ्ते के लिए बदल जाए तो किसकी ज़िंदगी सबसे उलझ जाएगी?", "Agar sabki personalities ek week ke liye switch ho jayein, toh kiski life sabse confusing hogi?"],
  ["friends", 5, "If this group founded a country, who would lead the opposition?", "अगर यह ग्रुप अपना देश बनाए तो विपक्ष का नेता कौन होगा?", "Agar yeh group apna country banaye toh opposition ko kaun lead karega?"],
  ["friends", 5, "If everyone became famous overnight, who would have the wildest Wikipedia page?", "अगर सब रातोंरात मशहूर हो जाएँ तो किसका विकिपीडिया पेज सबसे अनोखा होगा?", "Agar sab overnight famous ho jayein toh kiska Wikipedia page sabse wild hoga?"],
  ["friends", 5, "If this group were a reality show, who would get the most screen time?", "अगर यह ग्रुप रियलिटी शो होता तो सबसे ज़्यादा स्क्रीन टाइम किसे मिलता?", "Agar yeh group reality show hota toh sabse zyada screen time kise milta?"],
  ["friends", 5, "If aliens asked one person to explain humanity, who should absolutely not be selected?", "अगर एलियंस किसी एक इंसान से मानवता समझाने को कहें तो किसे बिल्कुल नहीं चुनना चाहिए?", "Agar aliens ek person se humanity explain karne ko bolein toh kise bilkul select nahi karna chahiye?"],
  ["friends", 5, "If everyone could see ten years into their future, who would refuse to look?", "अगर सब दस साल आगे का भविष्य देख सकें तो देखने से कौन मना करेगा?", "Agar sab apna das saal aage ka future dekh sakein toh kaun dekhne se mana karega?"],
  ["friends", 5, "If the group had to solve a fictional murder mystery, who would accidentally derail the entire investigation?", "अगर ग्रुप को एक काल्पनिक मर्डर मिस्ट्री सुलझानी हो तो पूरी जाँच गलती से कौन भटका देगा?", "Agar group ko fictional murder mystery solve karni ho toh investigation accidentally kaun derail karega?"],
  ["friends", 5, "If everyone's decisions were narrated by a sarcastic narrator, whose life would be the funniest?", "अगर सबके फैसलों पर एक व्यंग्यात्मक नैरेटर टिप्पणी करे तो किसकी ज़िंदगी सबसे मज़ेदार लगेगी?", "Agar sabke decisions ek sarcastic narrator narrate kare toh kiski life sabse funny hogi?"],
  ["friends", 5, "If you could borrow one friend's intelligence, confidence or creativity for a day, whose would you choose?", "अगर एक दिन के लिए किसी दोस्त की बुद्धिमत्ता, आत्मविश्वास या रचनात्मकता ले सको तो किसे चुनोगे?", "Agar ek din ke liye kisi friend ki intelligence, confidence ya creativity borrow kar sako toh kise choose karoge?"],
  ["friends", 5, "If the group had a fictional secret society, who would accidentally become its leader?", "अगर ग्रुप की कोई काल्पनिक गुप्त संस्था हो तो गलती से उसका नेता कौन बन जाएगा?", "Agar group ki fictional secret society ho toh accidentally uska leader kaun banega?"],
  ["friends", 5, "Who would turn down fame to preserve their privacy?", "अपनी निजता बचाने के लिए प्रसिद्धि कौन ठुकरा देगा?", "Apni privacy preserve karne ke liye fame kaun reject karega?"],
  ["friends", 5, "Who would accept a million dollars to spend a year without social media?", "दस लाख डॉलर के बदले एक साल सोशल मीडिया से दूर रहने को कौन तैयार होगा?", "Ek million dollars ke badle ek saal social media ke bina rehne ko kaun ready hoga?"],
  ["friends", 5, "Who would choose to know every truth rather than live with uncertainty?", "अनिश्चितता में जीने के बजाय हर सच जानना कौन चुनेगा?", "Uncertainty mein jeene ke bajaye har truth jaanna kaun choose karega?"],
  ["friends", 5, "Who would restart their entire life with their current knowledge?", "आज की समझ के साथ अपनी पूरी ज़िंदगी दोबारा शुरू करना कौन चाहेगा?", "Current knowledge ke saath apni entire life restart kaun karna chahega?"],
  ["friends", 5, "Who would give up their dream career for an entirely different adventure?", "एक बिल्कुल नए रोमांच के लिए अपने सपनों का करियर कौन छोड़ देगा?", "Completely different adventure ke liye apna dream career kaun chhod dega?"],
  ["friends", 5, "Who would rather lose an argument than compromise their principles?", "अपने सिद्धांतों से समझौता करने के बजाय बहस हारना कौन पसंद करेगा?", "Apne principles compromise karne ke bajaye argument haarna kaun prefer karega?"],
  ["friends", 5, "Who would make the biggest decision based entirely on intuition?", "सिर्फ अपने मन की आवाज़ पर सबसे बड़ा फैसला कौन लेगा?", "Sirf intuition ke basis par sabse bada decision kaun lega?"],
  ["friends", 5, "Who would willingly debate their future self?", "अपने भविष्य के रूप से खुशी-खुशी बहस कौन करेगा?", "Apne future self se willingly debate kaun karega?"],
  ["friends", 5, "Who would choose a fascinating but unpredictable life over a comfortable and predictable one?", "आरामदायक और तय ज़िंदगी की जगह दिलचस्प लेकिन अनिश्चित ज़िंदगी कौन चुनेगा?", "Comfortable aur predictable life ke bajaye fascinating par unpredictable life kaun choose karega?"],
  ["friends", 5, "Who would have the most shocking character development if your friend group were a Netflix series?", "अगर तुम्हारा फ्रेंड ग्रुप नेटफ्लिक्स सीरीज़ होता तो किसके किरदार में सबसे चौंकाने वाला बदलाव आता?", "Agar tumhara friend group Netflix series hota toh kiska character development sabse shocking hota?"]
);
// Additional modern dating deck (100 multilingual cards).
editionRows.push(

  // 1–10: Casual Dating & Situationships

  ["love", 5,
    "Have you ever wanted a relationship without the responsibilities?",
    "क्या कभी तुम्हें बिना ज़िम्मेदारियों वाला रिश्ता चाहिए था?",
    "Kabhi bina responsibilities wala relationship chahiye tha?"
  ],
  ["love", 5,
    "Would you choose a situationship over a serious relationship?",
    "क्या तुम सीरियस रिलेशनशिप की जगह सिचुएशनशिप चुनोगे?",
    "Serious relationship ki jagah situationship choose karoge?"
  ],
  ["filter", 5,
    "Have you ever pretended to be casual when you actually caught feelings?",
    "क्या कभी तुमने फीलिंग्स होने के बावजूद कैज़ुअल होने का दिखावा किया है?",
    "Kabhi feelings hone ke baad bhi casual hone ka pretend kiya hai?"
  ],
  ["love", 5,
    "Can two people act like a couple without actually being one?",
    "क्या दो लोग बिना रिलेशनशिप में हुए कपल की तरह रह सकते हैं?",
    "Kya do log relationship mein bina hue couple ki tarah reh sakte hain?"
  ],
  ["filter", 5,
    "Have you ever been in a relationship that never quite became official?",
    "क्या कभी तुम ऐसे रिश्ते में रहे हो जो कभी आधिकारिक नहीं बन पाया?",
    "Kabhi aise relationship mein rahe ho jo kabhi official nahi hua?"
  ],
  ["love", 5,
    "Would you date someone who refuses to put a label on the relationship?",
    "क्या तुम किसी ऐसे इंसान को डेट करोगे जो रिश्ते को कोई नाम नहीं देना चाहता?",
    "Kisi aise person ko date karoge jo relationship ko label nahi dena chahta?"
  ],
  ["filter", 5,
    "Have you ever confused mixed signals with romantic chemistry?",
    "क्या कभी तुमने मिक्स्ड सिग्नल्स को रोमांटिक केमिस्ट्री समझ लिया है?",
    "Kabhi mixed signals ko romantic chemistry samajh liya hai?"
  ],
  ["love", 5,
    "Can a casual relationship turn into genuine love?",
    "क्या कैज़ुअल रिश्ता सच्चे प्यार में बदल सकता है?",
    "Kya casual relationship genuine love mein badal sakta hai?"
  ],
  ["filter", 5,
    "Have you ever stayed in a situationship longer than you should have?",
    "क्या कभी तुम किसी सिचुएशनशिप में ज़रूरत से ज़्यादा समय तक रहे हो?",
    "Kabhi situationship mein zarurat se zyada time tak rahe ho?"
  ],
  ["love", 5,
    "What scares you more: commitment or uncertainty?",
    "तुम्हें किससे ज़्यादा डर लगता है: कमिटमेंट से या अनिश्चितता से?",
    "Commitment aur uncertainty mein se kisse zyada darr lagta hai?"
  ],

  // 11–20: Flirting & Attraction

  ["filter", 5,
    "Have you ever flirted with someone just because you were bored?",
    "क्या कभी तुमने सिर्फ बोरियत की वजह से किसी से फ्लर्ट किया है?",
    "Kabhi sirf bore hone ki wajah se kisi se flirt kiya hai?"
  ],
  ["love", 5,
    "What is the smallest thing someone can do that makes you instantly attracted to them?",
    "किसी की कौन सी छोटी सी बात तुम्हें तुरंत उनकी तरफ आकर्षित करती है?",
    "Kisi ki kaunsi chhoti si cheez tumhe instantly attract karti hai?"
  ],
  ["filter", 5,
    "Have you ever enjoyed flirting more than actually dating?",
    "क्या कभी तुम्हें डेटिंग से ज़्यादा फ्लर्टिंग पसंद आई है?",
    "Kabhi dating se zyada flirting enjoy ki hai?"
  ],
  ["love", 5,
    "Would you make the first move if you really liked someone?",
    "अगर तुम्हें कोई बहुत पसंद हो तो क्या तुम पहला कदम उठाओगे?",
    "Agar koi bahut pasand ho toh first move karoge?"
  ],
  ["filter", 5,
    "Have you ever misinterpreted friendliness as flirting?",
    "क्या कभी तुमने किसी के दोस्ताना व्यवहार को फ्लर्टिंग समझ लिया है?",
    "Kabhi friendliness ko flirting samajh liya hai?"
  ],
  ["love", 5,
    "What kind of flirting makes you nervous in a good way?",
    "किस तरह की फ्लर्टिंग तुम्हें अच्छी वाली घबराहट देती है?",
    "Kis type ki flirting tumhe achhe way mein nervous karti hai?"
  ],
  ["filter", 5,
    "Have you ever rehearsed a message before sending it to your crush?",
    "क्या कभी तुमने अपने क्रश को मैसेज भेजने से पहले उसकी प्रैक्टिस की है?",
    "Kabhi crush ko message bhejne se pehle rehearse kiya hai?"
  ],
  ["love", 5,
    "Would you rather be called cute or irresistible?",
    "तुम क्यूट कहलाना पसंद करोगे या बेहद आकर्षक?",
    "Cute kehlana pasand karoge ya irresistible?"
  ],
  ["filter", 5,
    "Have you ever liked someone more after discovering they liked you?",
    "क्या कभी किसी के तुम्हें पसंद करने की बात जानकर तुम उन्हें ज़्यादा पसंद करने लगे हो?",
    "Kabhi pata chalne ke baad ki koi tumhe like karta hai, woh aur pasand aaya hai?"
  ],
  ["love", 5,
    "What is your biggest weakness when someone flirts with you?",
    "जब कोई तुमसे फ्लर्ट करता है तो तुम्हारी सबसे बड़ी कमज़ोरी क्या होती है?",
    "Jab koi tumse flirt karta hai toh tumhari sabse badi weakness kya hoti hai?"
  ],

  // 21–30: Exes & Unfinished Business

  ["filter", 5,
    "Have you ever missed an ex but refused to admit it?",
    "क्या कभी तुम्हें अपने एक्स की याद आई लेकिन तुमने माना नहीं?",
    "Kabhi ex ki yaad aayi hai par admit nahi kiya?"
  ],
  ["love", 5,
    "Would you ever give an ex a second chance?",
    "क्या तुम कभी अपने एक्स को दूसरा मौका दोगे?",
    "Kabhi apne ex ko second chance doge?"
  ],
  ["filter", 5,
    "Have you ever compared someone new to your ex?",
    "क्या कभी तुमने किसी नए इंसान की तुलना अपने एक्स से की है?",
    "Kabhi kisi naye person ko apne ex se compare kiya hai?"
  ],
  ["love", 5,
    "Can you genuinely be friends with someone you once loved?",
    "क्या तुम सच में किसी ऐसे इंसान के दोस्त रह सकते हो जिससे कभी प्यार था?",
    "Kya kisi aise person ke genuinely friends reh sakte ho jisse kabhi pyaar tha?"
  ],
  ["filter", 5,
    "Have you ever checked your ex's profile out of curiosity?",
    "क्या कभी तुमने उत्सुकता में अपने एक्स की प्रोफाइल देखी है?",
    "Kabhi curiosity mein ex ki profile check ki hai?"
  ],
  ["love", 5,
    "What would make you consider getting back with an ex?",
    "किस वजह से तुम अपने एक्स के साथ वापस जाने के बारे में सोचोगे?",
    "Kis wajah se ex ke saath wapas jaane ka sochoge?"
  ],
  ["filter", 5,
    "Have you ever regretted rejecting someone?",
    "क्या कभी तुम्हें किसी को रिजेक्ट करने का पछतावा हुआ है?",
    "Kabhi kisi ko reject karne ka regret hua hai?"
  ],
  ["love", 5,
    "Would you rather receive closure or never hear from your ex again?",
    "तुम क्लोज़र चाहोगे या अपने एक्स से फिर कभी बात नहीं करना चाहोगे?",
    "Closure chahiye ya ex se dobara kabhi baat nahi karni?"
  ],
  ["filter", 5,
    "Have you ever missed the memories more than the actual person?",
    "क्या कभी तुम्हें इंसान से ज़्यादा उसके साथ बिताए पल याद आए हैं?",
    "Kabhi person se zyada uske saath ki memories miss ki hain?"
  ],
  ["love", 5,
    "Do you believe in the right person at the wrong time?",
    "क्या तुम सही इंसान और गलत समय वाली बात पर विश्वास करते हो?",
    "Right person, wrong time wali theory par believe karte ho?"
  ],

  // 31–40: Red Flags & Dating Confessions

  ["filter", 5,
    "What is a red flag you once mistook for a green flag?",
    "कौन सा रेड फ्लैग है जिसे तुमने कभी ग्रीन फ्लैग समझा था?",
    "Kaunsa red flag hai jise kabhi green flag samjha tha?"
  ],
  ["filter", 5,
    "What is your own biggest dating red flag?",
    "डेटिंग में तुम्हारा अपना सबसे बड़ा रेड फ्लैग क्या है?",
    "Dating mein tumhara khud ka sabse bada red flag kya hai?"
  ],
  ["love", 5,
    "What is an instant deal-breaker for you?",
    "तुम्हारे लिए ऐसी कौन सी बात है जिससे रिश्ता तुरंत खत्म हो सकता है?",
    "Tumhare liye instant relationship deal-breaker kya hai?"
  ],
  ["filter", 5,
    "Have you ever ignored your friends' relationship advice and regretted it?",
    "क्या कभी दोस्तों की रिलेशनशिप सलाह न मानकर तुम्हें पछतावा हुआ है?",
    "Kabhi friends ki relationship advice ignore karke regret hua hai?"
  ],
  ["love", 5,
    "Would you date someone with completely different values from yours?",
    "क्या तुम किसी ऐसे इंसान को डेट करोगे जिसकी सोच और मूल्य तुमसे बिल्कुल अलग हों?",
    "Kisi aise person ko date karoge jiski values tumse completely different hain?"
  ],
  ["filter", 5,
    "Have you ever mistaken possessiveness for affection?",
    "क्या कभी तुमने अधिकार जताने को प्यार समझ लिया है?",
    "Kabhi possessiveness ko affection samajh liya hai?"
  ],
  ["love", 5,
    "What is a dating behavior that people normalize but you dislike?",
    "डेटिंग में ऐसी कौन सी आदत है जिसे लोग सामान्य मानते हैं लेकिन तुम्हें पसंद नहीं है?",
    "Kaunsa dating behavior log normalize karte hain par tumhe pasand nahi?"
  ],
  ["filter", 5,
    "Have you ever made excuses for someone's bad behavior because you liked them?",
    "क्या कभी किसी को पसंद करने की वजह से तुमने उनके गलत व्यवहार को सही ठहराया है?",
    "Kabhi kisi ko like karne ki wajah se uske bad behavior ko justify kiya hai?"
  ],
  ["filter", 5,
    "What is your most irrational dating habit?",
    "डेटिंग में तुम्हारी सबसे अतार्किक आदत क्या है?",
    "Tumhari sabse irrational dating habit kya hai?"
  ],
  ["love", 5,
    "Can someone be a good person but a terrible partner?",
    "क्या कोई अच्छा इंसान होते हुए भी खराब पार्टनर हो सकता है?",
    "Kya koi good person hoke bhi terrible partner ho sakta hai?"
  ],

  // 41–50: Jealousy & Loyalty

  ["filter", 5,
    "Have you ever felt jealous over someone you weren't even dating?",
    "क्या कभी तुम्हें किसी ऐसे इंसान को लेकर जलन हुई है जिसे तुम डेट भी नहीं कर रहे थे?",
    "Kabhi kisi aise person ke liye jealous hue ho jise date bhi nahi kar rahe the?"
  ],
  ["love", 5,
    "Where do you draw the line between flirting and cheating?",
    "तुम फ्लर्टिंग और धोखा देने के बीच सीमा कहाँ तय करते हो?",
    "Flirting aur cheating ke beech line kahan draw karte ho?"
  ],
  ["filter", 5,
    "Have you ever pretended not to be jealous?",
    "क्या कभी तुमने जलन होने के बावजूद ऐसा दिखाया है कि तुम्हें फर्क नहीं पड़ता?",
    "Kabhi jealous hoke bhi pretend kiya hai ki farak nahi padta?"
  ],
  ["love", 5,
    "Can emotional cheating hurt as much as other forms of cheating?",
    "क्या भावनात्मक धोखा भी बाकी तरह के धोखे जितना दर्द दे सकता है?",
    "Kya emotional cheating bhi doosri tarah ki cheating jitna hurt kar sakti hai?"
  ],
  ["filter", 5,
    "Have you ever overthought someone's interaction with another person?",
    "क्या कभी तुमने किसी की दूसरे इंसान से बातचीत को लेकर बहुत ज़्यादा सोचा है?",
    "Kabhi kisi ki doosre person ke saath interaction ko overthink kiya hai?"
  ],
  ["love", 5,
    "Would you be comfortable if your partner was still friends with their ex?",
    "अगर तुम्हारा पार्टनर अपने एक्स का दोस्त हो तो क्या तुम सहज रहोगे?",
    "Partner apne ex ka friend ho toh comfortable rahoge?"
  ],
  ["filter", 5,
    "Have you ever been jealous of someone's relationship?",
    "क्या कभी तुम्हें किसी और के रिश्ते से जलन हुई है?",
    "Kabhi kisi aur ke relationship se jealous hue ho?"
  ],
  ["love", 5,
    "Is jealousy proof of love or a sign of insecurity?",
    "क्या जलन प्यार का सबूत है या असुरक्षा की निशानी?",
    "Jealousy pyaar ka proof hai ya insecurity ka sign?"
  ],
  ["filter", 5,
    "Have you ever mistaken someone's independence for lack of interest?",
    "क्या कभी तुमने किसी की स्वतंत्रता को दिलचस्पी की कमी समझा है?",
    "Kabhi kisi ki independence ko lack of interest samjha hai?"
  ],
  ["love", 5,
    "Would you forgive someone who repeatedly broke your trust?",
    "क्या तुम किसी ऐसे इंसान को माफ करोगे जिसने बार-बार तुम्हारा भरोसा तोड़ा हो?",
    "Kisi aise person ko forgive karoge jisne baar-baar tumhara trust toda ho?"
  ],

  // 51–60: Intimacy & Emotional Closeness

  ["love", 5,
    "What makes you feel emotionally intimate with someone?",
    "किस चीज़ से तुम्हें किसी के साथ भावनात्मक नज़दीकी महसूस होती है?",
    "Kis cheez se tumhe kisi ke saath emotional closeness feel hoti hai?"
  ],
  ["filter", 5,
    "Have you ever felt more connected during a conversation than during an entire date?",
    "क्या कभी एक बातचीत में तुम्हें पूरी डेट से ज़्यादा जुड़ाव महसूस हुआ है?",
    "Kabhi ek conversation mein poori date se zyada connection feel hua hai?"
  ],
  ["love", 5,
    "What small gesture makes you feel genuinely cared for?",
    "कौन सा छोटा सा इशारा तुम्हें एहसास दिलाता है कि किसी को तुम्हारी परवाह है?",
    "Kaunsa chhota gesture tumhe feel karata hai ki kisi ko tumhari care hai?"
  ],
  ["love", 5,
    "What feels more intimate: sharing secrets or sharing comfortable silence?",
    "तुम्हें क्या ज़्यादा करीब महसूस कराता है: राज़ बाँटना या साथ चुपचाप बैठना?",
    "Secrets share karna ya comfortable silence share karna, kya zyada intimate lagta hai?"
  ],
  ["filter", 5,
    "Have you ever been scared of becoming emotionally attached?",
    "क्या कभी तुम्हें किसी से भावनात्मक रूप से जुड़ने का डर लगा है?",
    "Kabhi emotionally attached hone se darr laga hai?"
  ],
  ["love", 5,
    "Would you prefer intense chemistry or a peaceful connection?",
    "तुम ज़बरदस्त केमिस्ट्री पसंद करोगे या सुकून देने वाला जुड़ाव?",
    "Intense chemistry prefer karoge ya peaceful connection?"
  ],
  ["filter", 5,
    "Have you ever hidden your feelings because vulnerability scared you?",
    "क्या कभी तुमने अपनी भावनाएँ इसलिए छिपाई हैं क्योंकि खुलकर बात करने से डर लगता था?",
    "Kabhi vulnerable hone ke darr se apni feelings hide ki hain?"
  ],
  ["love", 5,
    "What kind of affection makes you feel most appreciated?",
    "किस तरह का प्यार जताना तुम्हें सबसे ज़्यादा खास महसूस कराता है?",
    "Kis type ka affection tumhe sabse zyada appreciated feel karata hai?"
  ],
  ["love", 5,
    "Can a relationship survive without emotional intimacy?",
    "क्या भावनात्मक नज़दीकी के बिना कोई रिश्ता टिक सकता है?",
    "Kya emotional intimacy ke bina relationship survive kar sakta hai?"
  ],
  ["filter", 5,
    "What is something romantic that you secretly find overrated?",
    "ऐसी कौन सी रोमांटिक चीज़ है जो तुम्हें अंदर ही अंदर ओवररेटेड लगती है?",
    "Kaunsi romantic cheez secretly overrated lagti hai?"
  ],

  // 61–70: Boundaries, Consent & Compatibility

  ["love", 5,
    "What is one personal boundary you would never compromise on?",
    "तुम्हारी कौन सी निजी सीमा है जिस पर तुम कभी समझौता नहीं करोगे?",
    "Tumhari kaunsi personal boundary hai jispar kabhi compromise nahi karoge?"
  ],
  ["filter", 5,
    "Have you ever agreed to something because you were afraid of disappointing someone?",
    "क्या कभी तुम किसी को निराश करने के डर से किसी बात के लिए राज़ी हुए हो?",
    "Kabhi kisi ko disappoint karne ke darr se kisi cheez ke liye agree kiya hai?"
  ],
  ["love", 5,
    "Should couples discuss their boundaries before becoming serious?",
    "क्या कपल्स को सीरियस होने से पहले अपनी सीमाओं पर बात करनी चाहिए?",
    "Kya couples ko serious hone se pehle boundaries discuss karni chahiye?"
  ],
  ["love", 5,
    "How important is it that both partners feel comfortable saying no?",
    "दोनों पार्टनर्स का बिना झिझक ना कह पाना कितना ज़रूरी है?",
    "Dono partners ka comfortably no bol pana kitna important hai?"
  ],
  ["filter", 5,
    "What relationship expectation do you think is unfair?",
    "रिलेशनशिप में कौन सी उम्मीद तुम्हें अनुचित लगती है?",
    "Kaunsi relationship expectation tumhe unfair lagti hai?"
  ],
  ["love", 5,
    "Should being in a relationship mean sharing every password?",
    "क्या रिलेशनशिप में होने का मतलब हर पासवर्ड शेयर करना है?",
    "Relationship mein hone ka matlab har password share karna hai?"
  ],
  ["love", 5,
    "How would you handle a partner whose comfort level is different from yours?",
    "अगर तुम्हारे पार्टनर की सहजता का स्तर तुमसे अलग हो तो तुम क्या करोगे?",
    "Partner ka comfort level tumse different ho toh kaise handle karoge?"
  ],
  ["filter", 5,
    "What is something couples should communicate about more openly?",
    "कपल्स को किस चीज़ के बारे में ज़्यादा खुलकर बात करनी चाहिए?",
    "Couples ko kis cheez ke baare mein zyada openly communicate karna chahiye?"
  ],
  ["love", 5,
    "Would you rather have complete honesty or constant reassurance?",
    "तुम पूरी ईमानदारी चाहोगे या लगातार आश्वासन?",
    "Complete honesty chahiye ya constant reassurance?"
  ],
  ["love", 5,
    "Can two people love each other and still be incompatible?",
    "क्या दो लोग एक-दूसरे से प्यार करते हुए भी एक-दूसरे के लिए सही नहीं हो सकते?",
    "Kya do log pyaar karte hue bhi incompatible ho sakte hain?"
  ],

  // 71–80: Modern Dating Culture

  ["filter", 5,
    "Have you ever deliberately delayed replying to look less interested?",
    "क्या कभी तुमने कम दिलचस्पी दिखाने के लिए जानबूझकर देर से जवाब दिया है?",
    "Kabhi kam interested dikhne ke liye jaanboojhkar late reply kiya hai?"
  ],
  ["love", 5,
    "Is talking to multiple people before agreeing to exclusivity acceptable?",
    "क्या एक्सक्लूसिव होने का फैसला करने से पहले कई लोगों से बात करना ठीक है?",
    "Exclusive hone se pehle multiple logon se baat karna acceptable hai?"
  ],
  ["filter", 5,
    "Have you ever lost interest because someone texted too much?",
    "क्या कभी किसी के बहुत ज़्यादा मैसेज करने से तुम्हारी दिलचस्पी खत्म हुई है?",
    "Kabhi kisi ke zyada text karne se interest lose hua hai?"
  ],
  ["love", 5,
    "Is ghosting ever justified?",
    "क्या बिना बताए बातचीत बंद कर देना कभी सही हो सकता है?",
    "Kya ghosting kabhi justified ho sakti hai?"
  ],
  ["filter", 5,
    "Have you ever read old chats just to relive a moment?",
    "क्या कभी तुमने किसी पल को दोबारा महसूस करने के लिए पुरानी चैट पढ़ी है?",
    "Kabhi koi moment relive karne ke liye old chats padhi hain?"
  ],
  ["love", 5,
    "Would you prefer a private relationship or a publicly celebrated one?",
    "तुम निजी रिश्ता पसंद करोगे या ऐसा रिश्ता जिसे सबके सामने सेलिब्रेट किया जाए?",
    "Private relationship prefer karoge ya publicly celebrated relationship?"
  ],
  ["filter", 5,
    "Have you ever posted something hoping one specific person would see it?",
    "क्या कभी तुमने कुछ सिर्फ इस उम्मीद में पोस्ट किया है कि कोई खास इंसान उसे देखे?",
    "Kabhi kuch post kiya hai sirf is hope mein ki ek specific person dekhe?"
  ],
  ["love", 5,
    "Does posting your partner online prove that you love them?",
    "क्या अपने पार्टनर को ऑनलाइन पोस्ट करना प्यार का सबूत है?",
    "Partner ko online post karna love ka proof hai?"
  ],
  ["filter", 5,
    "Have you ever spent too much time decoding a single text message?",
    "क्या कभी तुमने एक मैसेज का मतलब समझने में बहुत ज़्यादा समय बिताया है?",
    "Kabhi ek text message decode karne mein bahut zyada time lagaya hai?"
  ],
  ["love", 5,
    "Is the bare minimum being romanticized in modern dating?",
    "क्या आजकल डेटिंग में मामूली प्रयासों को भी रोमांटिक बनाया जा रहा है?",
    "Modern dating mein bare minimum ko romanticize kiya ja raha hai?"
  ],

  // 81–90: Brutally Honest Dating Opinions

  ["filter", 5,
    "Do you think you are difficult to date?",
    "क्या तुम्हें लगता है कि तुम्हें डेट करना मुश्किल है?",
    "Tumhe lagta hai tumhe date karna difficult hai?"
  ],
  ["love", 5,
    "Would you rather be someone's first love or lasting love?",
    "तुम किसी का पहला प्यार बनना चाहोगे या हमेशा रहने वाला प्यार?",
    "Kisi ka first love banna chahoge ya lasting love?"
  ],
  ["filter", 5,
    "Have you ever liked the idea of someone more than their actual personality?",
    "क्या कभी तुम्हें किसी इंसान की असली पर्सनैलिटी से ज़्यादा उसकी कल्पना पसंद आई है?",
    "Kabhi kisi ki actual personality se zyada uska idea pasand aaya hai?"
  ],
  ["love", 5,
    "Is love enough to keep a relationship alive?",
    "क्या किसी रिश्ते को बनाए रखने के लिए सिर्फ प्यार काफी है?",
    "Kya relationship ko alive rakhne ke liye sirf love enough hai?"
  ],
  ["filter", 5,
    "What is the pettiest reason you have ever lost interest in someone?",
    "किस सबसे छोटी या बेवजह बात पर तुम्हारी किसी में दिलचस्पी खत्म हुई है?",
    "Sabse petty reason kya tha jiski wajah se kisi mein interest lose hua?"
  ],
  ["love", 5,
    "Would you date someone who is exactly like you?",
    "क्या तुम बिल्कुल अपने जैसे इंसान को डेट करोगे?",
    "Bilkul apne jaise person ko date karoge?"
  ],
  ["filter", 5,
    "Have you ever romanticized someone who barely knew you?",
    "क्या कभी तुमने किसी ऐसे इंसान को अपनी कल्पना में खास बना लिया है जो तुम्हें ठीक से जानता भी नहीं था?",
    "Kabhi kisi aise person ko romanticize kiya hai jo tumhe properly jaanta bhi nahi tha?"
  ],
  ["love", 5,
    "What matters more in dating: chemistry or consistency?",
    "डेटिंग में क्या ज़्यादा मायने रखता है: केमिस्ट्री या लगातार प्रयास?",
    "Dating mein kya zyada matter karta hai: chemistry ya consistency?"
  ],
  ["filter", 5,
    "What is one dating double standard you cannot stand?",
    "डेटिंग में कौन सा दोहरा मापदंड तुम्हें बिल्कुल पसंद नहीं है?",
    "Dating ka kaunsa double standard tum bilkul tolerate nahi kar sakte?"
  ],
  ["love", 5,
    "Would you choose being single over being in an uncertain relationship?",
    "क्या तुम अनिश्चित रिश्ते में रहने की बजाय सिंगल रहना पसंद करोगे?",
    "Uncertain relationship mein rehne se better single rehna choose karoge?"
  ],

  // 91–100: Maximum Chaos

  ["filter", 5,
    "Have you ever caught feelings for someone you initially disliked?",
    "क्या कभी तुम्हें किसी ऐसे इंसान के लिए फीलिंग्स आई हैं जिसे तुम पहले पसंद नहीं करते थे?",
    "Kabhi kisi aise person ke liye feelings aayi hain jise pehle like nahi karte the?"
  ],
  ["love", 5,
    "Would you ever date someone from your close friend group?",
    "क्या तुम कभी अपने करीबी दोस्तों के ग्रुप में किसी को डेट करोगे?",
    "Kabhi apne close friend group mein kisi ko date karoge?"
  ],
  ["filter", 5,
    "Have you ever denied having a crush because your friends would tease you?",
    "क्या कभी तुमने दोस्तों के चिढ़ाने के डर से अपना क्रश छिपाया है?",
    "Kabhi friends ke tease karne ke darr se apna crush hide kiya hai?"
  ],
  ["love", 5,
    "Would you date your best friend if the feelings were mutual?",
    "अगर दोनों की फीलिंग्स एक जैसी हों तो क्या तुम अपने बेस्ट फ्रेंड को डेट करोगे?",
    "Feelings mutual ho toh apne best friend ko date karoge?"
  ],
  ["filter", 5,
    "Have you ever had a crush on two people at the same time?",
    "क्या कभी तुम्हें एक ही समय पर दो लोगों पर क्रश हुआ है?",
    "Kabhi ek hi time par do logon par crush hua hai?"
  ],
  ["love", 5,
    "Would you confess your feelings knowing you might get rejected?",
    "रिजेक्शन की संभावना होने के बावजूद क्या तुम अपनी फीलिंग्स बता दोगे?",
    "Rejection ka chance hone ke baad bhi feelings confess karoge?"
  ],
  ["filter", 5,
    "What is the most embarrassing thing you have done to impress a crush?",
    "अपने क्रश को इम्प्रेस करने के लिए तुमने सबसे शर्मनाक क्या किया है?",
    "Crush ko impress karne ke liye sabse embarrassing kya kiya hai?"
  ],
  ["filter", 5,
    "Have you ever planned an imaginary date with someone who didn't know you liked them?",
    "क्या कभी तुमने किसी ऐसे इंसान के साथ काल्पनिक डेट सोची है जिसे तुम्हारी फीलिंग्स का पता भी नहीं था?",
    "Kabhi kisi aise person ke saath imaginary date plan ki hai jise tumhari feelings ka pata bhi nahi tha?"
  ],
  ["love", 5,
    "Would you rather risk an awkward confession or keep your feelings a secret forever?",
    "तुम एक अजीब-सी स्वीकारोक्ति का जोखिम लोगे या अपनी फीलिंग्स हमेशा छिपाकर रखोगे?",
    "Awkward confession ka risk loge ya feelings hamesha secret rakhoge?"
  ],
  ["filter", 5,
    "What harmless dating opinion of yours would surprise your friends?",
    "डेटिंग पर तुम्हारी कौन सी राय तुम्हारे दोस्तों को हैरान कर देगी?",
    "Dating par tumhari kaunsi harmless opinion tumhare friends ko surprise kar degi?"
  ]

);
// Localizations of the 22 English starter/modern friendship cards.
const localizedBaseFriends = [
  [
    "friends",
    5,
    "Who would defend their best friend in public but disagree with them in private?",
    "कौन अपने सबसे अच्छे दोस्त का सबके सामने साथ देगा लेकिन अकेले में उससे असहमत होगा?",
    "Kaun apne best friend ko public mein defend karega par private mein disagree karega?"
  ],
  [
    "friends",
    5,
    "Who would be the first to abandon the group's plans for a crush?",
    "क्रश की वजह से ग्रुप का प्लान सबसे पहले कौन छोड़ेगा?",
    "Crush ke liye group ke plans sabse pehle kaun chhodega?"
  ],
  [
    "friends",
    5,
    "Who would be the most different if they stopped caring about people's opinions?",
    "अगर लोगों की राय की परवाह करना बंद कर दें, तो सबसे ज़्यादा कौन बदल जाएगा?",
    "Logon ki opinions ki parwah karna band kare toh sabse zyada kaun badal jayega?"
  ],
  [
    "friends",
    5,
    "Who would forgive a betrayal but remember it forever?",
    "धोखा माफ़ करके भी उसे हमेशा याद कौन रखेगा?",
    "Betrayal forgive karke bhi hamesha yaad kaun rakhega?"
  ],
  [
    "friends",
    5,
    "Who would win a debate about something they know absolutely nothing about?",
    "जिस विषय के बारे में कुछ भी न पता हो, उस पर भी बहस कौन जीत जाएगा?",
    "Jis topic ke baare mein kuch bhi nahi pata, us par bhi debate kaun jeetega?"
  ],
  [
    "friends",
    5,
    "Who would break their own rules for someone they love?",
    "किसी पसंदीदा इंसान के लिए अपने ही नियम कौन तोड़ देगा?",
    "Kisi apne ke liye khud ke rules kaun tod dega?"
  ],
  [
    "friends",
    5,
    "Who would struggle the most to accept a brutally honest opinion?",
    "बेहद बेबाक राय स्वीकार करना किसके लिए सबसे मुश्किल होगा?",
    "Brutally honest opinion accept karna kiske liye sabse difficult hoga?"
  ],
  [
    "friends",
    5,
    "Who would choose being right over ending an argument?",
    "बहस खत्म करने से ज़्यादा सही साबित होने को कौन चुनेगा?",
    "Argument khatam karne se zyada right prove hona kaun choose karega?"
  ],
  [
    "friends",
    5,
    "Who would give the best advice and make the exact opposite decision?",
    "सबसे अच्छी सलाह देकर ठीक उल्टा फैसला कौन लेगा?",
    "Best advice dekar exact opposite decision kaun lega?"
  ],
  [
    "friends",
    5,
    "Who would become a completely different person around their crush?",
    "अपने क्रश के सामने बिल्कुल अलग इंसान कौन बन जाएगा?",
    "Apne crush ke saamne completely different person kaun ban jayega?"
  ],
  [
    "friends",
    5,
    "Who would accidentally turn a talking stage into a three-season emotional drama?",
    "बातचीत के शुरुआती दौर को तीन सीज़न का इमोशनल ड्रामा कौन बना देगा?",
    "Talking stage ko accidentally three-season emotional drama kaun bana dega?"
  ],
  [
    "friends",
    5,
    "Who would say \"I'm done with them\" and change their mind the next morning?",
    "कौन कहेगा कि अब बात खत्म, और अगली सुबह अपना मन बदल लेगा?",
    "Kaun bolega \"I'm done with them\" aur agli subah mind change kar lega?"
  ],
  [
    "friends",
    5,
    "Who would develop feelings during a fake-dating movie plot?",
    "नकली डेटिंग वाली फिल्म की कहानी में सच में फीलिंग्स किसे आ जाएँगी?",
    "Fake-dating movie plot mein real feelings kise aa jayengi?"
  ],
  [
    "friends",
    5,
    "Who would plan their entire future after one good conversation?",
    "एक अच्छी बातचीत के बाद अपना पूरा भविष्य कौन प्लान कर लेगा?",
    "Ek achhi conversation ke baad apna entire future kaun plan kar lega?"
  ],
  [
    "friends",
    5,
    "Who would write the longest paragraph and ultimately send \"okay\"?",
    "सबसे लंबा पैराग्राफ लिखकर आखिर में सिर्फ ओके कौन भेजेगा?",
    "Sabse lamba paragraph likhkar end mein sirf \"okay\" kaun bhejega?"
  ],
  [
    "friends",
    5,
    "Who would make the most complicated decision between love and ambition?",
    "प्यार और महत्वाकांक्षा के बीच सबसे उलझा हुआ फैसला कौन करेगा?",
    "Love aur ambition ke beech sabse complicated decision kaun lega?"
  ],
  [
    "friends",
    5,
    "Who would be the first to fall for their own dating delusions?",
    "डेटिंग को लेकर अपनी ही कल्पनाओं में सबसे पहले कौन खो जाएगा?",
    "Apni dating delusions mein sabse pehle kaun kho jayega?"
  ],
  [
    "friends",
    5,
    "Who would reject their ideal type and fall for the complete opposite?",
    "अपने आइडियल टाइप को छोड़कर उसके बिल्कुल उलट इंसान को कौन पसंद करेगा?",
    "Apne ideal type ko reject karke complete opposite ke liye kaun fall karega?"
  ],
  [
    "friends",
    5,
    "Who would need a board meeting with the entire friend group before replying to their crush?",
    "क्रश को जवाब देने से पहले पूरे ग्रुप की मीटिंग किसे चाहिए होगी?",
    "Crush ko reply karne se pehle poore friend group ki board meeting kise chahiye hogi?"
  ],
  [
    "friends",
    5,
    "Who would have the most unpredictable dating history ten years from now?",
    "दस साल बाद किसकी डेटिंग लाइफ की कहानी सबसे अप्रत्याशित होगी?",
    "Das saal baad kiski dating history sabse unpredictable hogi?"
  ],
  [
    "friends",
    5,
    "Who would be the hardest to defeat in a battle of persuasion?",
    "अपनी बात मनवाने की प्रतियोगिता में किसे हराना सबसे मुश्किल होगा?",
    "Persuasion ki battle mein kise harana sabse mushkil hoga?"
  ],
  [
    "friends",
    5,
    "Who would question their entire existence after watching a philosophical movie?",
    "एक दार्शनिक फिल्म देखकर अपने पूरे अस्तित्व पर सवाल कौन उठाएगा?",
    "Ek philosophical movie dekhkar apni entire existence par question kaun karega?"
  ]
];
const edition=Object.fromEntries(["en","hi","hinglish"].map((lang,j)=>{
  const cards=editionRows.map(([category,intensity,...texts],i)=>({id:i<41?`edition-${i}`:i<64?`friendship-extra-${i-40}`:`edition-${i-23}`,category,intensity,text:texts[j],type:category==="friends"?"vote":category==="dare"?"dare":"prompt",tags:[category],voting:category==="friends",groupParticipation:false,source:"edition",language:lang}));
  if(j!==0){
    const baseFriends=deck.filter(card=>card.category==="friends");
    const translated=localizedBaseFriends.map((row,i)=>({...baseFriends[i],text:row[2+j],source:"edition",language:lang}));
    cards.splice(64,0,...translated);
  }
  return [lang,cards];
}));
function forLanguage(lang="en"){return lang==="en"?[...deck,...edition.en]:(edition[lang]||edition.en).slice()}
const founderRows=[["love", "Would you rather date someone who understands your jokes or someone who challenges your opinions?", "तुम किसी ऐसे इंसान को डेट करोगे जो तुम्हारे मज़ाक समझे या जो तुम्हारी राय को चुनौती दे?", "Kisi aise person ko date karoge jo jokes samjhe ya opinions challenge kare?"], ["filter", "If your crush and your best friend gave opposite advice, whose reasoning would you trust?", "अगर तुम्हारा क्रश और बेस्ट फ्रेंड उलटी सलाह दें तो किसकी दलील पर भरोसा करोगे?", "Crush aur best friend opposite advice dein toh kiski reasoning trust karoge?"], ["friends", "Who would turn a harmless misunderstanding into a full courtroom debate?", "एक मामूली गलतफहमी को अदालत की बहस कौन बना देगा?", "Harmless misunderstanding ko courtroom debate kaun bana dega?"], ["friends", "Who would be the best at spotting a plot twist in the group chat?", "ग्रुप चैट में कहानी का मोड़ सबसे पहले कौन समझेगा?", "Group chat ka plot twist sabse pehle kaun spot karega?"], ["filter", "Can loyalty to a friend become unfairness to someone else?", "क्या दोस्त के प्रति वफ़ादारी किसी और के साथ अन्याय बन सकती है?", "Kya friend ke liye loyalty kisi aur ke saath unfairness ban sakti hai?"], ["love", "Would you rather have a dramatic love story or a relationship nobody finds interesting except you two?", "तुम नाटकीय प्रेम कहानी चाहोगे या ऐसा रिश्ता जो सिर्फ तुम दोनों को दिलचस्प लगे?", "Dramatic love story chahiye ya relationship jo sirf tum dono ko interesting lage?"], ["chaos", "If your group chat became a fictional museum, what would its main exhibit be?", "अगर ग्रुप चैट काल्पनिक संग्रहालय बन जाए तो मुख्य प्रदर्शनी क्या होगी?", "Group chat fictional museum ban jaye toh main exhibit kya hoga?"], ["deep", "If a friendship could be renewed every year by mutual choice, would that make it stronger?", "अगर दोस्ती हर साल दोनों की मर्ज़ी से नई हो तो क्या वह मज़बूत होगी?", "Friendship har saal mutual choice se renew ho toh stronger hogi?"]];
function founderExtra(lang="en"){const j=["en","hi","hinglish"].indexOf(lang);return founderRows.map(([category,...texts],i)=>({id:`founder-${i}`,category,intensity:5,text:texts[Math.max(0,j)],type:category==="friends"?"vote":"prompt",tags:[category,"founder"],voting:category==="friends",groupParticipation:false,language:lang}));}
root.ChaosQuestions={deck,labels,edition,forLanguage,founderExtra};
})(typeof window==='undefined'?globalThis:window);
