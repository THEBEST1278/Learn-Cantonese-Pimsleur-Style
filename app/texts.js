// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Cantonese, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["營業中", null, "Open"],
    ["今日休息", null, "Closed today"],
    ["出口", null, "Exit"],
    ["洗手間", null, "Toilet"],
    ["藥房", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Anna introduces herself", kind: "An introduction", lines: [
    ["你好！我叫安娜。", null, "Hello! My name is Anna."],
    ["我住喺九龍。", null, "I live in Kowloon."],
    ["我三十歲，我係老師。", null, "I'm thirty, and I'm a teacher."],
    ["我結咗婚，有兩個小朋友。", null, "I'm married and I have two children."],
    ["我鍾意聽音樂。", null, "I like music."],
  ], questions: [
    ["How old is Anna?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["你好！對唔住，我遲到喇。", null, "Hi! Sorry, I'm late."],
    ["落緊好大雨。", null, "It's raining a lot."],
    ["我喺巴士度。", null, "I'm on the bus."],
    ["十分鐘之後，我會到咖啡店。", null, "I'll be at the café in ten minutes."],
    ["我好肚餓！等陣見！", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["唔該你去街市。", null, "Please go to the market."],
    ["我哋要麵包、牛奶同雞蛋。", null, "We need bread, milk and eggs."],
    ["仲要一公斤番茄。", null, "And a kilo of tomatoes."],
    ["唔好買魚，太貴喇。", null, "Don't buy fish: it's too expensive."],
    ["唔該！今晚見。", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Macau", kind: "A message", lines: [
    ["你好！我而家喺澳門。", null, "Hi! I'm in Macau now."],
    ["我第一次嚟呢度，好靚呀！", null, "This is my first time here, and it's very beautiful."],
    ["尋日我去咗博物館。", null, "Yesterday I went to the museum."],
    ["啲嘢好好食，又好平。", null, "The food is very good, and it's cheap."],
    ["聽日會落雨，所以我會留喺酒店。", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["我好掛住你！", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["你好呀，乖！你今日點呀？", null, "Hello, my dear! How are you today?"],
    ["媽媽話你發燒。", null, "Your mum says you have a fever."],
    ["飲茶，瞓多啲。", null, "Drink tea and sleep a lot."],
    ["聽日唔好返工。", null, "Don't go to work tomorrow."],
    ["我會為你祈禱。", null, "I'm praying for you."],
    ["早日康復！願神祝福你！", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["有一日，阿美去街市。", null, "One day Mei went to the market."],
    ["突然間，佢話：\"我個銀包喺邊度呀？\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["佢好擔心。", null, "She was very worried."],
    ["有個男人話：\"呢個係咪你嘅銀包呀？\"", null, "A man said: “Is this your wallet?”"],
    ["\"係呀！多謝！\"阿美話。", null, "“Yes! Thank you!” said Mei."],
    ["最後佢好開心。\"感謝神！\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Mei go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
