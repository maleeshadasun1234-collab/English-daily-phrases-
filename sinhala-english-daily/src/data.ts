export interface Sentence {
  id: string;
  english: string;
  sinhala: string;
  category: "Casual" | "Formal" | "Idiom" | "Daily" | "Phrasal Verbs" | "Body Sensations";
  complexity: "Simple" | "Intermediate" | "Advanced";
  example?: string;
  isUserAdded?: boolean;
  keyword?: { word: string; meaning: string };
}

export const INITIAL_SENTENCES: Sentence[] = [
  {
    id: "1",
    english: "It's like a slap in my face.",
    sinhala: "ඒක මගේ මූණට ගැහුවා වගේ.",
    category: "Idiom",
    complexity: "Intermediate",
    example: "Losing the project after all that work was like a slap in my face."
  },
  {
    id: "2",
    english: "I'm all ears.",
    sinhala: "මම හොඳට අහගෙන ඉන්නේ.",
    category: "Casual",
    complexity: "Simple",
    example: "Tell me what happened, I'm all ears!"
  },
  {
    id: "3",
    english: "Don't test my patience.",
    sinhala: "මම තරහ අවුස්සන්න එපා.",
    category: "Casual",
    complexity: "Simple",
    example: "I've asked you three times already; don't test my patience."
  },
  {
    id: "4",
    english: "Give me a break.",
    sinhala: "මට විවේකයක් දෙන්න.",
    category: "Casual",
    complexity: "Simple",
    example: "I've been working for ten hours! Give me a break."
  },
  {
    id: "5",
    english: "You don't say.",
    sinhala: "ඔයා කියන කම් තමයි මම බලාගෙන හිටියේ.",
    category: "Idiom",
    complexity: "Simple",
    example: "A: 'It's raining outside.' B: 'You don't say! Look at my wet hair.'"
  },
  {
    id: "6",
    english: "What on earth did you do that for?",
    sinhala: "මොන එහෙකටද ඔයා ඒ වගේ දෙයක් කරේ?",
    category: "Casual",
    complexity: "Intermediate",
    example: "You sold your car? What on earth did you do that for?"
  },
  {
    id: "7",
    english: "Cut to the chase.",
    sinhala: "කියන්න තියෙන දේ කෙලින් කියන්න.",
    category: "Idiom",
    complexity: "Intermediate",
    example: "I don't have much time, so please cut to the chase."
  },
  {
    id: "8",
    english: "How have you been?",
    sinhala: "ඔයාට කොහොමද?",
    category: "Daily",
    complexity: "Simple",
    example: "I haven't seen you in weeks! How have you been?"
  },
  {
    id: "9",
    english: "Long time no see.",
    sinhala: "හුඟ කාලෙකින් දැක්කෙ නෑ.",
    category: "Daily",
    complexity: "Intermediate",
    example: "Hey John! Long time no see, where have you been?"
  },
  {
    id: "10",
    english: "Better late than never.",
    sinhala: "නොවී තියෙනවාට වඩා ප්‍රමාද වී හෝ වීම හොඳයි.",
    category: "Idiom",
    complexity: "Intermediate",
    example: "He finally arrived at the party. Better late than never, I guess."
  },
  {
    id: "11",
    english: "Break a leg!",
    sinhala: "වාසනාව ලැබේවා!",
    category: "Idiom",
    complexity: "Simple",
    example: "I know you'll do great in your audition today. Break a leg!"
  },
  {
    id: "12",
    english: "Call it a day.",
    sinhala: "අද වැඩ අවසන් කරමු.",
    category: "Casual",
    complexity: "Intermediate",
    example: "We've been working on this for 8 hours. Let's call it a day."
  },
  {
    id: "13",
    english: "Keep me in the loop.",
    sinhala: "මටත් එතන සිද්ධ වෙන දේ කියන්න.",
    category: "Casual",
    complexity: "Intermediate",
    example: "I'm leaving for vacation, but please keep me in the loop about the meeting."
  },
  {
    id: "14",
    english: "No pain, no gain.",
    sinhala: "මහන්සි නොවුණොත් ප්‍රතිඵල නෑ.",
    category: "Idiom",
    complexity: "Simple",
    example: "Training for the marathon is hard, but no pain, no gain."
  },
  {
    id: "15",
    english: "Once in a blue moon.",
    sinhala: "කලාතුරකින් සිදුවන දෙයක්.",
    category: "Idiom",
    complexity: "Intermediate",
    example: "My brother lives in Australia, so we only see him once in a blue moon."
  },
  {
    id: "16",
    english: "Are you out of your mind?",
    sinhala: "ඔයාගේ ඔලුව හොඳ නැද්ද?",
    category: "Casual",
    complexity: "Intermediate",
    example: "You want to swim across that river? Are you out of your mind?"
  },
  {
    id: "17",
    english: "Stop acting childish.",
    sinhala: "පොඩි ළමයෙක් වගේ හැසිරෙන එක නවත්තන්න.",
    category: "Casual",
    complexity: "Simple",
    example: "Please stop acting childish and talk to me seriously."
  },
  {
    id: "18",
    english: "What's wrong with you?",
    sinhala: "මොකක්ද ඔයාට වෙලා තියෙන්නේ?",
    category: "Casual",
    complexity: "Intermediate",
    example: "You've been so quiet all day. What's wrong with you?"
  },
  {
    id: "19",
    english: "Stop this madness.",
    sinhala: "මේ පිස්සුව නවත්තන්න.",
    category: "Casual",
    complexity: "Simple",
    example: "Throwing away all this perfectly good food? Stop this madness!"
  },
  {
    id: "20",
    english: "Don't keep any grudges.",
    sinhala: "හිතේ මොනවත් කහට තියාගන්න එපා.",
    category: "Casual",
    complexity: "Intermediate",
    example: "Life is too short. Don't keep any grudges against your friends."
  },
  {
    id: "21",
    english: "Something's off.",
    sinhala: "මෙතන මොකක්ම හරි වැරැද්දක් තියෙනවා.",
    category: "Casual",
    complexity: "Simple",
    example: "He says he's happy, but I can tell something's off."
  },
  {
    id: "22",
    english: "Spit it out.",
    sinhala: "ඔන්න ඕක කියලා දාන්න.",
    category: "Casual",
    complexity: "Simple",
    example: "I know you have a secret. Just spit it out!"
  },
  {
    id: "23",
    english: "Make up the bed.",
    sinhala: "ඇඳ හදන්න.",
    category: "Daily",
    complexity: "Simple",
    example: "Before you leave for school, make sure you make up the bed."
  },
  {
    id: "24",
    english: "Clean up the mess.",
    sinhala: "මේ අවුල පිරිසුදු කරලා දාන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "You shouldn't leave your room like this. Clean up the mess now."
  },
  {
    id: "25",
    english: "Do the dishes.",
    sinhala: "භාජන සෝදලා අරන් තියන්න.",
    category: "Daily",
    complexity: "Simple",
    example: "It's your turn to do the dishes after dinner today."
  },
  {
    id: "26",
    english: "Pack away all the toys.",
    sinhala: "සෙල්ලම් බඩු අරන් තියන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "Playtime is over kids, pack away all the toys before bed."
  },
  {
    id: "27",
    english: "Push your chair in.",
    sinhala: "පුටුව මේසයට ඇතුළ් කරන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "When you finish eating, please push your chair in."
  },
  {
    id: "28",
    english: "Put the books back as they were.",
    sinhala: "පොත් තිබුණ විදියට තියන්න.",
    category: "Daily",
    complexity: "Advanced",
    example: "After reading, put the books back as they were on the shelf."
  },
  {
    id: "29",
    english: "Chuck the rubbish in the bin.",
    sinhala: "කුණු ටික කුණු බාල්දියට දාන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "Don't leave that wrapper on the table, chuck the rubbish in the bin."
  },
  {
    id: "30",
    english: "Don't pick your nose.",
    sinhala: "නහය හාරන්න එපා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "It's a bad habit; please don't pick your nose in public."
  },
  {
    id: "31",
    english: "Blow your nose, do not suck it in.",
    sinhala: "නහය හූරන්න. ඇතුලට අදින්න එපා.",
    category: "Daily",
    complexity: "Advanced",
    example: "You sound congested. Go blow your nose, do not suck it in."
  },
  {
    id: "32",
    english: "Wipe your nose.",
    sinhala: "නහය පිහිදමන්න.",
    category: "Daily",
    complexity: "Simple",
    example: "You have something on your face. Here, wipe your nose with this."
  },
  {
    id: "33",
    english: "Cover your mouth when you cough.",
    sinhala: "කහින කොට කට ආවරණය කරගන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "To prevent others from getting sick, always cover your mouth when you cough."
  },
  {
    id: "34",
    english: "Don't rub your eyes.",
    sinhala: "ඇස් පොඩි කරන්න එපා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "Your eyes look red. Don't rub your eyes or it will get worse."
  },
  {
    id: "35",
    english: "Use a tissue when you sneeze.",
    sinhala: "කිවිසුම් යද්දි ටිෂූ එකකින් නහය ආවරණය කරගන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "Don't spread germs; use a tissue when you sneeze."
  },
  {
    id: "36",
    english: "Don't bite your nails.",
    sinhala: "නියපොතු හපන්න එපා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "You're going to ruin your fingers if you don't bite your nails."
  },
  {
    id: "37",
    english: "Sorry for barging in.",
    sinhala: "කියන්නේ නැතුව ඇතුළට ආවට සොරි.",
    category: "Casual",
    complexity: "Intermediate",
    example: "I didn't realize you were in a meeting; sorry for barging in."
  },
  {
    id: "38",
    english: "No wonder it has happened to you.",
    sinhala: "ඔයාට ඔහොම වුන එක පුදුමයක් නෙමේ.",
    category: "Casual",
    complexity: "Advanced",
    example: "You never study, so no wonder it has happened to you; you failed the test."
  },
  {
    id: "39",
    english: "I have second thoughts.",
    sinhala: "මට ඒ ගැන මෙහෙමත් හිතෙනවා.",
    category: "Casual",
    complexity: "Intermediate",
    example: "I initially agreed to the plan, but now I have second thoughts."
  },
  {
    id: "40",
    english: "Not that I know of.",
    sinhala: "මම දන්න තරමට නෑ.",
    category: "Casual",
    complexity: "Intermediate",
    example: "Is there any meeting scheduled for tomorrow? Not that I know of."
  },
  {
    id: "41",
    english: "I ran some errands.",
    sinhala: "මම පොඩි වැඩ වගයක් කරගන්න ගියා.",
    category: "Casual",
    complexity: "Intermediate",
    example: "I was out all morning because I ran some errands for my mother."
  },
  {
    id: "42",
    english: "That's their nature.",
    sinhala: "ඒක තමයි එයාලගෙ ස්වභාවය.",
    category: "Casual",
    complexity: "Simple",
    example: "Don't be upset by what they said; that's their nature."
  },
  {
    id: "43",
    english: "I'm losing my mind.",
    sinhala: "මට පිස්සු වගේ.",
    category: "Casual",
    complexity: "Intermediate",
    example: "With all this noise and stress, I feel like I'm losing my mind."
  },
  {
    id: "44",
    english: "Don't shake your legs when you eat.",
    sinhala: "කෑම කද්දී කකුල් හොලවන්න එපා.",
    category: "Daily",
    complexity: "Advanced",
    example: "It's considered impolite in some cultures; please don't shake your legs when you eat."
  },
  {
    id: "45",
    english: "Put your legs down, please.",
    sinhala: "කරුණාකරලා කකුල් පහලට දාන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "You shouldn't put your feet on the table. Put your legs down, please."
  },
  {
    id: "46",
    english: "Don't climb on the chair.",
    sinhala: "පුටුවට නගින්න එපා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "You might fall and get hurt. Don't climb on the chair!"
  },
  {
    id: "47",
    english: "Get off the bed, please.",
    sinhala: "කරුණාකරලා ඇඳෙන් බහින්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "It's time to start the day. Get off the bed, please."
  },
  {
    id: "48",
    english: "Stay still, please.",
    sinhala: "කරුණාකරලා හෙලවෙන්නේ නැතුව ඉන්න.",
    category: "Daily",
    complexity: "Simple",
    example: "I'm trying to take a photo of you. Stay still, please."
  },
  {
    id: "49",
    english: "Sit properly, don't slouch.",
    sinhala: "හරියට වාඩිවෙන්න. කූදු ගහගෙන ඉන්න එපා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "You will have back pain if you keep sitting like that. Sit properly, don't slouch."
  },
  {
    id: "50",
    english: "Listen to what I say.",
    sinhala: "මම කියන දේ අහන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "This is important for your safety, so please listen to what I say."
  },
  {
    id: "51",
    english: "Don't spill water.",
    sinhala: "වතුර ඉහිරවන්න එපා.",
    category: "Daily",
    complexity: "Simple",
    example: "Be careful while pouring; don't spill water on the floor."
  },
  {
    id: "52",
    english: "Don't stain your clothes.",
    sinhala: "ඇඳුම් ජරා කරගන්න එපා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "We are going to a party, so please don't stain your clothes while eating."
  },
  {
    id: "53",
    english: "Stop tearing your books.",
    sinhala: "පොත් ඉරන එක නවත්වන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "You should respect your school supplies. Stop tearing your books!"
  },
  {
    id: "54",
    english: "Keep your room tidy.",
    sinhala: "කාමරේ පිළිවෙළට තියාගන්න.",
    category: "Daily",
    complexity: "Simple",
    example: "It's much easier to find things when you keep your room tidy."
  },
  {
    id: "55",
    english: "Stop mocking me.",
    sinhala: "මට ඇද කරන එක නවත්වන්න.",
    category: "Casual",
    complexity: "Simple",
    example: "I am trying to be serious. Stop mocking me and listen."
  },
  {
    id: "56",
    english: "Try not to drop any crumbs.",
    sinhala: "කෑම කුඩු හලන්න එපා.",
    category: "Daily",
    complexity: "Advanced",
    example: "The floor was just cleaned, so try not to drop any crumbs while eating your biscuit."
  },
  {
    id: "57",
    english: "What made you think that?",
    sinhala: "ඔයා එහෙම හිතන්න හේතුව මොකක්ද?",
    category: "Casual",
    complexity: "Intermediate",
    example: "You seem worried about the test. What made you think that you'll fail?"
  },
  {
    id: "58",
    english: "It's your call.",
    sinhala: "ඒක ඔයාගේ තීරණය.",
    category: "Casual",
    complexity: "Simple",
    example: "We can go to the beach or the park; it's your call."
  },
  {
    id: "59",
    english: "What are the odds?",
    sinhala: "එහෙම වෙන්න තියෙන හැකියාව කොච්චරද?",
    category: "Casual",
    complexity: "Intermediate",
    example: "We both wore the same shirt today! What are the odds of that?"
  },
  {
    id: "60",
    english: "No rush. Take your time.",
    sinhala: "කලබලයක් නෑ. ඔයාගේ වෙලාව ගන්න.",
    category: "Casual",
    complexity: "Intermediate",
    example: "I'm still getting ready, so no rush. Take your time coming over."
  },
  {
    id: "61",
    english: "That makes sense.",
    sinhala: "ඒක තේරුම් ගන්න පුළුවන්.",
    category: "Casual",
    complexity: "Simple",
    example: "Ah, so that's why the machine stopped. That makes sense now."
  },
  {
    id: "62",
    english: "I have no clue.",
    sinhala: "මට ඒ ගැන කිසිම අදහසක් නෑ.",
    category: "Casual",
    complexity: "Intermediate",
    example: "Where did I leave my keys? I have no clue."
  },
  {
    id: "63",
    english: "I don't buy it.",
    sinhala: "මම ඒක විශ්වාස කරන්නේ නෑ.",
    category: "Casual",
    complexity: "Intermediate",
    example: "He says he forgot his homework again, but I don't buy it."
  },
  {
    id: "64",
    english: "Take the shirt off the hanger.",
    sinhala: "ෂර්ට් එක හැන්ගර් එකෙන් ගන්න.",
    category: "Daily",
    complexity: "Advanced",
    example: "Please take the shirt off the hanger and put it on."
  },
  {
    id: "65",
    english: "Your shirt is inside out. Fix it.",
    sinhala: "ඔයා ෂර්ට් එක කනපිට ඇඳලා තියෙන්නේ. හරිගස්සගන්න.",
    category: "Daily",
    complexity: "Advanced",
    example: "I think you dressed in a hurry; your shirt is inside out. Fix it."
  },
  {
    id: "66",
    english: "Roll up your sleeves.",
    sinhala: "ඇඳුමේ අත් උඩට නවාගන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "It's getting hot in here, so roll up your sleeves."
  },
  {
    id: "67",
    english: "Pull your pant leg down.",
    sinhala: "කලිසම් කකුළ පහලට ඇද ගන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "Your trousers got caught in your socks; pull your pant leg down."
  },
  {
    id: "68",
    english: "Your t-shirt is back to front. Turn it the right way.",
    sinhala: "ඔයා ටීෂර්ට් එක ඉස්සරහ පස්සට ඇඳලා තියෙන්නේ. හරි පැත්තට හරවගන්න.",
    category: "Daily",
    complexity: "Advanced",
    example: "The tag should be at the back; your t-shirt is back to front. Turn it the right way."
  },
  {
    id: "69",
    english: "Be careful when you bend over. Your dress is a bit short.",
    sinhala: "පහත් වෙද්දී බලාගෙන. ඔයාගේ ගවුම ටිකක් කොටයි.",
    category: "Casual",
    complexity: "Advanced",
    example: "You shouldn't have worn that if you were going to be active; Be careful when you bend over. Your dress is a bit short."
  },
  {
    id: "70",
    english: "I'm putting my dirty clothes in the laundry basket.",
    sinhala: "මම මගේ සෝදන රෙදි, සෝදන්න තියෙන රෙදි බාස්කට් එකට දානවා.",
    category: "Daily",
    complexity: "Advanced",
    example: "Don't leave them on the floor; I'm putting my dirty clothes in the laundry basket."
  },
  {
    id: "71",
    english: "I'm wringing out the clothes.",
    sinhala: "මම රෙදි මිරිකනවා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "The washing machine didn't dry them well, so I'm wringing out the clothes."
  },
  {
    id: "72",
    english: "I'm hanging the clothes on the line.",
    sinhala: "මම රෙදි, වැලේ එල්ලනවා.",
    category: "Daily",
    complexity: "Advanced",
    example: "It's a sunny day, so I'm hanging the clothes on the line."
  },
  {
    id: "73",
    english: "I'm pegging the clothes.",
    sinhala: "මම රෙදිවලට පෙග්ස් ගහනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "The wind is strong, so make sure I'm pegging the clothes securely."
  },
  {
    id: "74",
    english: "I'm taking the dry clothes down.",
    sinhala: "මම වේලුන රෙදි ගන්නවා.",
    category: "Daily",
    complexity: "Advanced",
    example: "It's starting to rain; quickly, I'm taking the dry clothes down."
  },
  {
    id: "75",
    english: "I'm folding the clothes.",
    sinhala: "මම රෙදි නවවනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "I like to watch TV while I'm folding the clothes."
  },
  {
    id: "76",
    english: "I'm sorting the clothes.",
    sinhala: "මම රෙදි පිළිවෙළට වෙන් කරනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "I'm sorting the clothes into whites and colors before washing."
  },
  {
    id: "77",
    english: "I'm putting the clothes in the wardrobe.",
    sinhala: "මම රෙදි අල්මාරියට දානවා.",
    category: "Daily",
    complexity: "Advanced",
    example: "Everything is folded, now I'm putting the clothes in the wardrobe."
  },
  {
    id: "78",
    english: "We chew with our mouths closed.",
    sinhala: "අපි කට වහගෙන කෑම හපන්නේ.",
    category: "Daily",
    complexity: "Intermediate",
    example: "It's more polite to eat quietly; we chew with our mouths closed."
  },
  {
    id: "79",
    english: "We don't bite off more than we can chew.",
    sinhala: "අපිට කන්න බැරි තරමේ කෑල්ලක් හපලා ගන්නේ නෑ.",
    category: "Daily",
    complexity: "Advanced",
    example: "Take smaller bites; we don't bite off more than we can chew."
  },
  {
    id: "80",
    english: "We don't make noises when we eat.",
    sinhala: "අපි කෑම කද්දී සද්ද කරන්නේ නෑ.",
    category: "Daily",
    complexity: "Advanced",
    example: "People are watching; we don't make noises when we eat."
  },
  {
    id: "81",
    english: "We stay upright when we swallow a pill.",
    sinhala: "අපි බෙහෙත් බොද්දී උඩ අතට ඉන්නේ.",
    category: "Daily",
    complexity: "Advanced",
    example: "To help it go down smoothly, we stay upright when we swallow a pill."
  },
  {
    id: "82",
    english: "Sip your juice; don't finish it in one go.",
    sinhala: "ජූස් එක උගුර ගානේ බොන්න. එකපාරට ඉවර කරන්න එපා.",
    category: "Daily",
    complexity: "Advanced",
    example: "Enjoy the flavor, sip your juice; don't finish it in one go."
  },
  {
    id: "83",
    english: "It's not polite to slurp food or drinks loudly.",
    sinhala: "කෑම සද්දෙට උරන එක හොඳ දෙයක් නෙමෙයි.",
    category: "Daily",
    complexity: "Advanced",
    example: "Even if it's hot soup, it's not polite to slurp food or drinks loudly."
  },
  {
    id: "84",
    english: "We don't talk with food in our mouths.",
    sinhala: "අපි කටේ කෑම තියාගෙන කතා කරන්නේ නෑ.",
    category: "Daily",
    complexity: "Advanced",
    example: "Wait until you swallow; we don't talk with food in our mouths."
  },
  {
    id: "85",
    english: "If you burp, say excuse me.",
    sinhala: "ඔයා ගුඩුස් යැව්වනම් සමාවෙන්න කියන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "It was an accident, but if you burp, say excuse me."
  },
  {
    id: "86",
    english: "Eat slowly so you don't choke.",
    sinhala: "හෙමිහිට කන්න එතකොට හිරවෙන්නේ නෑ.",
    category: "Daily",
    complexity: "Intermediate",
    example: "There is plenty of time; eat slowly so you don't choke."
  },
  {
    id: "87",
    english: "Let's not lick our fingers after we eat.",
    sinhala: "කෑවට පස්සේ ඇඟිලි උරන්න එපා.",
    category: "Daily",
    complexity: "Advanced",
    example: "Use a napkin instead; let's not lick our fingers after we eat."
  },
  {
    id: "88",
    english: "Water is dripping from the tap.",
    sinhala: "ටැප් එකෙන් වතුර වැක්කෙරෙනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "The washer must be broken because water is dripping from the tap.",
    keyword: { word: "drip", meaning: "වැක්කෙරෙනවා" }
  },
  {
    id: "89",
    english: "The pipe is leaking under the sink.",
    sinhala: "සින්ක් එක යට පයිප්පේ ලීක් වෙනවා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "There is a puddle in the cabinet; the pipe is leaking under the sink.",
    keyword: { word: "leak", meaning: "ලීක් වෙනවා / වැගිරෙනවා" }
  },
  {
    id: "90",
    english: "The sink is clogged.",
    sinhala: "සින්ක් එකේ වතුර හිරවෙලා, බහින්නේ නෑ.",
    category: "Daily",
    complexity: "Simple",
    example: "Don't pour grease down the drain, or the sink will get clogged.",
    keyword: { word: "clog", meaning: "හිර වෙනවා" }
  },
  {
    id: "91",
    english: "Water is splashing onto the floor.",
    sinhala: "වතුර බිම ඉහෙනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "Turn down the tap; water is splashing onto the floor.",
    keyword: { word: "splash", meaning: "ඉහෙනවා" }
  },
  {
    id: "92",
    english: "The clothes are soaking in soapy water.",
    sinhala: "රෙදි සබන් වතුරේ පෙඟෙනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "To remove the tough stains, the clothes are soaking in soapy water.",
    keyword: { word: "soak", meaning: "පොඟවනවා" }
  },
  {
    id: "93",
    english: "He is rinsing his hands with clean water.",
    sinhala: "ඔහු පිරිසිදු වතුරෙන් අත් සෝදනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "After using soap, he is rinsing his hands with clean water.",
    keyword: { word: "rinse", meaning: "සෝදනවා / රින්ස් කරනවා" }
  },
  {
    id: "94",
    english: "She is scrubbing the tiles to remove the dirt.",
    sinhala: "ඇය ටයිල් මදිනවා කුණු ඉවත් කරන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "The bathroom looks much better now that she is scrubbing the tiles to remove the dirt.",
    keyword: { word: "scrub", meaning: "මදිනවා / අතුල්ලනවා" }
  },
  {
    id: "95",
    english: "The bucket is overflowing.",
    sinhala: "බකට් එක උතුරනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "Quick, turn off the water! The bucket is overflowing!",
    keyword: { word: "overflow", meaning: "උතුරනවා" }
  },
  {
    id: "96",
    english: "I am wiping the mirror.",
    sinhala: "මම කණ්ණාඩිය පිහිදනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "I can't see my reflection clearly, so I am wiping the mirror.",
    keyword: { word: "wipe", meaning: "පිහිදනවා" }
  },
  {
    id: "97",
    english: "The water is draining from the sink.",
    sinhala: "සින්ක් එකෙන් වතුර බහිනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "I pulled the plug, and now the water is draining from the sink.",
    keyword: { word: "drain", meaning: "බහිනවා / ඉවත් වෙනවා" }
  },
  {
    id: "98",
    english: "He passed out after working so hard.",
    sinhala: "ඔහුට වැඩ කරලා වැඩිකමකට ක්ලාන්තය දැම්මා.",
    category: "Phrasal Verbs",
    complexity: "Intermediate",
    example: "It was so hot in the room that he almost passed out.",
    keyword: { word: "pass out", meaning: "ක්ලාන්තය දමනවා / සිහි නැති වෙනවා" }
  },
  {
    id: "99",
    english: "I saw her pass by my house this morning.",
    sinhala: "මම දැක්කා ඇය අද උදේ අපේ ගෙදර පහු කරගෙන ගියා.",
    category: "Phrasal Verbs",
    complexity: "Simple",
    example: "Wave to them as they pass by in the parade.",
    keyword: { word: "pass by", meaning: "පහු කරගෙන යනවා / අසලින් යනවා" }
  },
  {
    id: "100",
    english: "Please pass on this message to your sister.",
    sinhala: "මේ පණිවිඩය ඔයාගේ අක්කට දෙන්න.",
    category: "Phrasal Verbs",
    complexity: "Simple",
    example: "I'm full, so I'll pass on the dessert.",
    keyword: { word: "pass on", meaning: "පණිවිඩයක් දෙනවා / ප්‍රතික්ෂේප කරනවා" }
  },
  {
    id: "101",
    english: "The teacher passed around the worksheets.",
    sinhala: "ගුරුවරිය පන්තිය වටේ අභ්‍යාස කොළ බෙදුවා.",
    category: "Phrasal Verbs",
    complexity: "Simple",
    example: "Could you pass around these snacks to everyone?",
    keyword: { word: "pass around", meaning: "බෙදා හරිනවා / වටේ යවනවා" }
  },
  {
    id: "102",
    english: "We passed through Colombo on our way to Kandy.",
    sinhala: "අපි නුවර යද්දී කොළඹ පහු කරගෙන ගියේ.",
    category: "Phrasal Verbs",
    complexity: "Simple",
    example: "We only had an hour, so we just passed through the city center.",
    keyword: { word: "pass through", meaning: "හරහා යනවා / පහු කරගෙන යනවා" }
  },
  {
    id: "103",
    english: "He tried to pass off the fake watch as real.",
    sinhala: "ඔහු බොරු වොච් එක ඇත්ත එකක් වගේ පෙන්නන්න උත්සාහ කරා.",
    category: "Phrasal Verbs",
    complexity: "Advanced",
    example: "She managed to pass herself off as an expert in the field.",
    keyword: { word: "pass off", meaning: "වෙනත් දෙයක් ලෙස පෙන්වනවා / බොරුවට පෙන්වීම" }
  },
  {
    id: "104",
    english: "She felt sad when they passed her over for the promotion.",
    sinhala: "ඇය දුක් වුණා ඔවුන් ප්‍රමෝෂන් එකට ඇයව මඟහැර වෙන කෙනෙක් තෝරාගත්තට.",
    category: "Phrasal Verbs",
    complexity: "Advanced",
    example: "He was passed over for the job despite having more experience.",
    keyword: { word: "pass over", meaning: "මඟහරිනවා / අවධානය නොදී සිටීම" }
  },
  {
    id: "105",
    english: "Don't pass up this chance.",
    sinhala: "මේ අවස්ථාව නැති කරගන්න එපා.",
    category: "Phrasal Verbs",
    complexity: "Intermediate",
    example: "It's a great offer; you shouldn't pass it up.",
    keyword: { word: "pass up", meaning: "අවස්ථාවක් නැති කරගන්නවා / මඟහරිනවා" }
  },
  {
    id: "106",
    english: "The conversation passed into an argument.",
    sinhala: "කතාව විවාදයකට පෙරලුණා.",
    category: "Phrasal Verbs",
    complexity: "Advanced",
    example: "The evening passed into night before we realized it.",
    keyword: { word: "pass into", meaning: "වෙනත් තත්වයකට පෙරලෙනවා / පත්වෙනවා" }
  },
  {
    id: "107",
    english: "He snores loudly when he's tired.",
    sinhala: "ඔහු මහන්සි වුන දවසට ගොඩක් සද්දෙන් ගොරවනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "He keeps everyone awake because he snores so loudly.",
    keyword: { word: "snore", meaning: "ගොරවනවා" }
  },
  {
    id: "108",
    english: "She snorted as she laughed hard.",
    sinhala: "ඇය සද්දෙන් සිනාසෙද්දී නහයෙන් හඬක් නැගුවා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "She laughed so hard at the joke that she actually snorted.",
    keyword: { word: "snort", meaning: "නහයෙන් හඬ නගනවා" }
  },
  {
    id: "109",
    english: "The baby drooled on Mommy's shoulder.",
    sinhala: "බබා අම්මගේ උරහිසේ කෙල පෙරුණා.",
    category: "Daily",
    complexity: "Simple",
    example: "Carry a burp cloth because the baby might drool.",
    keyword: { word: "drool", meaning: "කෙල පෙරනවා" }
  },
  {
    id: "110",
    english: "She yawned during the meeting.",
    sinhala: "ඇය මීටීම අතරතුර ඈනුම් ඇරියා.",
    category: "Daily",
    complexity: "Simple",
    example: "Try not to yawn while the teacher is talking.",
    keyword: { word: "yawn", meaning: "ඈනුම් අරිනවා" }
  },
  {
    id: "111",
    english: "He sneezed three times in a row.",
    sinhala: "ඔහු තුන් පාරක් එක දිගට කිවිසුම් යැව්වා.",
    category: "Daily",
    complexity: "Simple",
    example: "Bless you! You've sneezed quite a few times.",
    keyword: { word: "sneeze", meaning: "කිවිසුම් යවනවා" }
  },
  {
    id: "112",
    english: "I hiccup after eating spicy food.",
    sinhala: "මට සැර කෑම කෑවට පස්සේ ඉක්කා එනවා.",
    category: "Daily",
    complexity: "Simple",
    example: "Drinking water upside down is said to cure a hiccup.",
    keyword: { word: "hiccup", meaning: "ඉක්කා එනවා" }
  },
  {
    id: "113",
    english: "He burped after drinking soda.",
    sinhala: "ඔහුට සෝඩා බිව්වට පස්සේ ගුඩුස් ගියා.",
    category: "Daily",
    complexity: "Simple",
    example: "Excuse me, I didn't mean to burp so loudly.",
    keyword: { word: "burp", meaning: "ගුඩුස් යනවා" }
  },
  {
    id: "114",
    english: "She gasped when she saw the surprise.",
    sinhala: "ඇය පුදුම වුන තරමට ඇයට හිකි ගෑවුනා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "The audience gasped in horror at the movie's twist.",
    keyword: { word: "gasp", meaning: "හිකි ගෑවෙනවා" }
  },
  {
    id: "115",
    english: "He sighed after a long day.",
    sinhala: "දිගු දවසකට පස්සේ ඔහු සුසුමක් හෙළුවා.",
    category: "Daily",
    complexity: "Simple",
    example: "With a heavy sigh, she sat down and closed her eyes.",
    keyword: { word: "sigh", meaning: "සුසුම් හෙලනවා" }
  },
  {
    id: "116",
    english: "She started to sob after seeing her exam results.",
    sinhala: "ඇය විභාගයේ ප්‍රතිඵල දැක්කට පස්සේ ඉකි ගසන්න ගත්තා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "He heard her sobbing in the next room.",
    keyword: { word: "sob", meaning: "ඉකි ගසනවා" }
  },
  {
    id: "117",
    english: "My lips are chapped because the weather is really dry.",
    sinhala: "කාලගුණය හුඟාක් වියළි නිසා මගේ තොල් පැලිලා.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "I need some lip balm; my lips are so chapped.",
    keyword: { word: "chapped lips", meaning: "පැළුණු තොල්" }
  },
  {
    id: "118",
    english: "My eye keeps twitching when I'm tired.",
    sinhala: "මට මහන්සි වෙලාවට මගේ ඇහැ නටනවා.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "Stress can sometimes make your eye start twitching.",
    keyword: { word: "eye twitch", meaning: "ඇහැ නටනවා" }
  },
  {
    id: "119",
    english: "My heels are cracked because my skin is very dry.",
    sinhala: "මගේ යටි පතුල් පැලිලා මගේ සම ගොඩක් වියළි නිසා.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "You should apply cream to those cracked heels every night.",
    keyword: { word: "cracked heels", meaning: "පැළුණු යටි පතුල්" }
  },
  {
    id: "120",
    english: "I got goosebumps when I heard that song.",
    sinhala: "මට ඒ සින්දුවට හිරිගඩු පිපුනා.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "It was so cold that I had goosebumps all over my arms.",
    keyword: { word: "goosebumps", meaning: "හිරිගඩු" }
  },
  {
    id: "121",
    english: "I feel bloated after eating too fast.",
    sinhala: "ඉක්මනට කෑම කෑවට පස්සේ මගේ බඩ පිපෙනවා.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "Eating too much salty food makes me feel bloated.",
    keyword: { word: "bloat", meaning: "බඩ පිපෙනවා" }
  },
  {
    id: "122",
    english: "I got cramps in my leg while walking.",
    sinhala: "මගේ කෙණ්ඩ පෙරළුනා ඇවිද ඉන්න කොට.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "Drink more water to help prevent leg cramps.",
    keyword: { word: "leg cramps", meaning: "කෙණ්ඩ පෙරළීම" }
  },
  {
    id: "123",
    english: "My hand is numb after sleeping on it.",
    sinhala: "මගේ අත හිරිවැටිලා අත උඩ නිදාගත්ත නිසා.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "I woke up and my foot was completely numb.",
    keyword: { word: "numb", meaning: "හිරි වැටෙනවා" }
  },
  {
    id: "124",
    english: "My fingers are tingling after the cold.",
    sinhala: "සීතල ඇල්ලුවට පස්සේ මගේ ඇඟිලි තුඩකින් අනිනවා වගේ.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "The medicine made my hands and feet tingle.",
    keyword: { word: "tingle", meaning: "තුඩකින් අනිනවා වගේ දැනෙනවා" }
  },
  {
    id: "125",
    english: "My arm itches after the mosquito bite.",
    sinhala: "මදුරුවෝ කාලා මගේ අත කසනවා.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "Try not to scratch it, even if it itches.",
    keyword: { word: "itch", meaning: "කසනවා" }
  },
  {
    id: "126",
    english: "I have a few small ulcers inside my mouth.",
    sinhala: "මගේ කටේ පොඩි උෂ්ණ බිබිලි තියෙනවා.",
    category: "Body Sensations",
    complexity: "Simple",
    example: "Mouth ulcers can make it painful to eat spicy food.",
    keyword: { word: "mouth ulcer", meaning: "උෂ්ණ බිබිලි" }
  },
  {
    id: "127",
    english: "He gave me a really hard time today.",
    sinhala: "ඔහු අද මට පුදුම වදයක් දුන්නේ.",
    category: "Daily",
    complexity: "Simple",
    example: "Dealing with the paperwork was difficult; he gave me a really hard time today.",
    keyword: { word: "hard time", meaning: "වදයක් / කරදරයක්" }
  },
  {
    id: "128",
    english: "You are getting on my nerves now.",
    sinhala: "ඔයා නම් දැන් මල වදයක් වීගෙන එන්නේ.",
    category: "Daily",
    complexity: "Simple",
    example: "Please stop making that noise; you are getting on my nerves now.",
    keyword: { word: "get on nerves", meaning: "මල වදයක් වෙනවා" }
  },
  {
    id: "129",
    english: "Why are you being so difficult?",
    sinhala: "ඇයි ඔයා මෙච්චර වද දෙන්නේ?",
    category: "Daily",
    complexity: "Simple",
    example: "I'm just trying to help, so why are you being so difficult?",
    keyword: { word: "difficult", meaning: "වද දෙන / කරදරකාරී" }
  },
  {
    id: "130",
    english: "Don't push my buttons, please.",
    sinhala: "කරුණාකරලා මාව අවුස්සන්න එපා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "I'm already stressed, so don't push my buttons, please.",
    keyword: { word: "push buttons", meaning: "කෙනෙක්ව අවුස්සනවා / කේන්ති පස්සවනවා" }
  },
  {
    id: "131",
    english: "Stop whinging.",
    sinhala: "ඔය කියවන එක නවත්තගන්න.",
    category: "Daily",
    complexity: "Simple",
    example: "You've been complaining all morning; just stop whinging and work.",
    keyword: { word: "whinge", meaning: "මතොයනවා / කන්කෙඳිරිගානවා" }
  },
  {
    id: "132",
    english: "I don't have all the time in the world, so hurry up.",
    sinhala: "මට මේ ලෝකෙම තියෙන වෙලාව නෑ. ඒ නිසා ඉක්මන් කරන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "The train leaves in five minutes! I don't have all the time in the world, so hurry up.",
    keyword: { word: "all the time in the world", meaning: "අසීමිත කාලය" }
  },
  {
    id: "133",
    english: "I wasn't born yesterday.",
    sinhala: "මම ඊයේ නෙමෙයි ඉපදුනේ.",
    category: "Daily",
    complexity: "Intermediate",
    example: "You think I'll believe that lie? I wasn't born yesterday.",
    keyword: { word: "born yesterday", meaning: "අමුවට රවට්ටන්න පුළුවන් කෙනෙක්" }
  },
  {
    id: "134",
    english: "I can't stand him. He is so mean.",
    sinhala: "මට ඔහුව පේන්න බෑ. ඔහු හරිම දුෂ්ටයි.",
    category: "Daily",
    complexity: "Simple",
    example: "He treats everyone poorly; I can't stand him.",
    keyword: { word: "can't stand", meaning: "පේන්න බෑ / ඉවසන්න බෑ" }
  },
  {
    id: "135",
    english: "You're being paranoid.",
    sinhala: "ඔයා මේ මනස්ගාත හිතනවා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "No one is following you; you're just being paranoid.",
    keyword: { word: "paranoid", meaning: "මනස්ගාත හිතන / අනවශ්‍ය බියක් ඇති" }
  },
  {
    id: "136",
    english: "I smell a rat.",
    sinhala: "මට මොකක් හරි ඉවක් දැනෙනවා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "The deal sounds too good to be true; I smell a rat.",
    keyword: { word: "smell a rat", meaning: "මොකක් හරි හෝ ඉවක් දැනෙනවා / සැකයක් දැනෙනවා" }
  },
  {
    id: "137",
    english: "She mashed the potatoes until they were smooth.",
    sinhala: "ඇය අල ටික හොඳටම මෘදු වෙනකන් පොඩි කරගත්තා.",
    category: "Daily",
    complexity: "Simple",
    example: "I usually mash the potatoes with some butter and milk.",
    keyword: { word: "mash", meaning: "පොඩි කරනවා" }
  },
  {
    id: "138",
    english: "She squeezed the lemon to get the juice out.",
    sinhala: "ඇය යුෂ ගන්න ලෙමන් ගෙඩිය මිරිකුවා.",
    category: "Daily",
    complexity: "Simple",
    example: "Squeeze the lemon to add some flavor to the fish.",
    keyword: { word: "squeeze", meaning: "මිරිකනවා" }
  },
  {
    id: "139",
    english: "Watch when you take out the tomatoes, don't squash them.",
    sinhala: "බලාගෙන තක්කාලි ටික එළියට ගනිද්දී, තලන්න එපා.",
    category: "Daily",
    complexity: "Simple",
    example: "Be careful not to squash the berries at the bottom of the bag.",
    keyword: { word: "squash", meaning: "තලනවා (පහසුවෙන්)" }
  },
  {
    id: "140",
    english: "She crushed the garlic with a knife.",
    sinhala: "ඇය පිහියෙන් සුදුලූනු තලාගත්තා.",
    category: "Daily",
    complexity: "Simple",
    example: "He crushed the empty can and threw it in the bin.",
    keyword: { word: "crush", meaning: "තලනවා (පීඩනයක් යොදාගෙන)" }
  },
  {
    id: "141",
    english: "He clamped the wood together while the glue dried.",
    sinhala: "ඔහු ලී ති එකට තදින් අල්ලලා තිබ්බා ග්ලු ටික වේලෙනකන්.",
    category: "Daily",
    complexity: "Intermediate",
    example: "Use a strong clamp to hold the pieces in place.",
    keyword: { word: "clamp", meaning: "තදින් එකට අල්ලලා තබනවා (මෙවලමක් භාවිතයෙන්)" }
  },
  {
    id: "142",
    english: "He flattened all the cardboard boxes before throwing them away.",
    sinhala: "ඔහු විසි කරන්න කලින් කාඩ්බෝඩ් පෙට්ටි පැතලි කරගත්තා.",
    category: "Daily",
    complexity: "Simple",
    example: "The steamroller flattened the road surface.",
    keyword: { word: "flatten", meaning: "පැතලි කරනවා" }
  },
  {
    id: "143",
    english: "Don't pinch the tube too hard or the cream will shoot out.",
    sinhala: "ටියුබ් එක වැඩිය මිරිකන්න එපා, ක්‍රීම් ඔක්කොම එක පාරට එලියට එයි.",
    category: "Daily",
    complexity: "Simple",
    example: "I felt a sharp pinch when the nurse gave me the injection.",
    keyword: { word: "pinch", meaning: "ඇඟිලි දෙකෙන් මිරිකනවා" }
  },
  {
    id: "144",
    english: "I came across an old photo in my drawer.",
    sinhala: "මට ලාච්චුවේ තිබිලා අහඹුවෙන් පැරණි ෆොටෝ එකක් හම්බවුණා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "I came across some interesting facts while researching.",
    keyword: { word: "come across", meaning: "අහඹුවෙන් හම්බවෙනවා" }
  },
  {
    id: "145",
    english: "She came up with a great plan.",
    sinhala: "ඇය හොඳ වැඩපිළිවෙලක් හිතා ගත්තා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "We need to come up with a solution soon.",
    keyword: { word: "come up with", meaning: "හිතා ගන්න / අදහසක් හොයන්න" }
  },
  {
    id: "146",
    english: "She came back home late.",
    sinhala: "ඇය ගෙදර ආපහු ආවේ පරක්කු වෙලා.",
    category: "Daily",
    complexity: "Simple",
    example: "When will you come back from your trip?",
    keyword: { word: "come back", meaning: "ආපසු එනවා" }
  },
  {
    id: "147",
    english: "You can come over anytime.",
    sinhala: "ඔයාට ඕන වෙලාවක මෙහේ එන්න පුළුවන්.",
    category: "Daily",
    complexity: "Simple",
    example: "Why don't you come over for dinner tomorrow?",
    keyword: { word: "come over", meaning: "නිවසක්/කෙනෙක් සිටින තැනකට එන්න කියනවා" }
  },
  {
    id: "148",
    english: "You can come along if you want.",
    sinhala: "ඔයාට කැමති නම් අපි එක්ක එන්න පුළුවන්.",
    category: "Daily",
    complexity: "Simple",
    example: "We're going to the park; do you want to come along?",
    keyword: { word: "come along", meaning: "එකතු වෙන්න" }
  },
  {
    id: "149",
    english: "Something came up, so I can't come today.",
    sinhala: "හදිසියේම වැඩක් වැටුණා, අද මට එන්න වෙන්නේ නැහැ.",
    category: "Daily",
    complexity: "Intermediate",
    example: "I'm sorry, something urgent came up at work.",
    keyword: { word: "come up", meaning: "අවිනිශ්චිත/හදිසි දෙයක් වෙනවා" }
  },
  {
    id: "150",
    english: "No one came forward to help him.",
    sinhala: "කවුරුවත්ම ඔහුට උදව් කරන්න ඉදිරියට ආවේ නැහැ.",
    category: "Daily",
    complexity: "Intermediate",
    example: "The police are asking witnesses to come forward.",
    keyword: { word: "come forward", meaning: "ඉදිරියට එනවා / ඉදිරිපත් වෙනවා" }
  },
  {
    id: "151",
    english: "She always comes through in difficult times.",
    sinhala: "ඇය ඕනෑම අමාරු වෙලාවක උදව්වට එනවා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "He came through with the money just in time.",
    keyword: { word: "come through", meaning: "අවශ්‍ය වේලාවෙදි උදව් කරනවා" }
  },
  {
    id: "152",
    english: "Please come in and have a seat.",
    sinhala: "එන්න ඇවිත් වාඩිවෙන්න.",
    category: "Daily",
    complexity: "Simple",
    example: "The door is open, please come in.",
    keyword: { word: "come in", meaning: "ඇතුළට එන්න" }
  },
  {
    id: "153",
    english: "We are all we've got.",
    sinhala: "අපිට අපි විතරයි.",
    category: "Daily",
    complexity: "Intermediate",
    example: "In this difficult situation, we must remember that we are all we've got."
  },
  {
    id: "154",
    english: "You left me high and dry.",
    sinhala: "ඔයා මට ඕනෙම වෙලාවේ මාව අතරල දාලා ගියා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "When the car broke down, he just walked away and left me high and dry."
  },
  {
    id: "155",
    english: "Whatever will be, will be.",
    sinhala: "වෙන්න තියෙන දේ වෙයි.",
    category: "Daily",
    complexity: "Simple",
    example: "Don't stress about the future; whatever will be, will be."
  },
  {
    id: "156",
    english: "Let bygones, be bygones.",
    sinhala: "ගිය දේ ගියා.",
    category: "Daily",
    complexity: "Intermediate",
    example: "We fought years ago, but let's let bygones be bygones and be friends again."
  },
  {
    id: "157",
    english: "We will cross that bridge when we come to it.",
    sinhala: "අපි ඒක ඒ වෙලාවට බලාගමු.",
    category: "Daily",
    complexity: "Intermediate",
    example: "We don't know if we'll run out of money, but we will cross that bridge when we come to it."
  },
  {
    id: "158",
    english: "It's not worth fighting about. Just let it go.",
    sinhala: "ඕකට දඟලලා තේරුමක් නෑ. ඔන්න ඕක අතෑරලා දාන්න.",
    category: "Daily",
    complexity: "Intermediate",
    example: "It was a small mistake; it's not worth fighting about. Just let it go."
  },
  {
    id: "159",
    english: "You threw me under the bus.",
    sinhala: "ඔයා බේරෙන්න ඔයා මාව අමාරුවේ දැම්මා.",
    category: "Daily",
    complexity: "Advanced",
    example: "To save his own job, he told the manager it was my mistake—he really threw me under the bus."
  },
  {
    id: "160",
    english: "We'll manage somehow.",
    sinhala: "අපි කොහොමහරි ඒක කරගමු.",
    category: "Daily",
    complexity: "Simple",
    example: "The situation is tough, but we'll manage somehow."
  },
  {
    id: "161",
    english: "Pull yourself together and move on.",
    sinhala: "විකාර නැතුව හිත හදාගෙන ඉස්සරහට කරන්න තියෙන දේ කරන්න.",
    category: "Daily",
    complexity: "Advanced",
    example: "You need to stop crying; pull yourself together and move on."
  },
  {
    id: "162",
    english: "It is what it is.",
    sinhala: "වෙන්න තියෙන දේ කාටවත් වෙනස් කරන්න බෑ.",
    category: "Daily",
    complexity: "Simple",
    example: "We lost the game, but we can't change it now. It is what it is."
  }
];
