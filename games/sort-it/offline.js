(()=>{
'use strict';
/**
 * SORT IT! — Educational Game Dataset
 * Tailored for 7th and 8th Grade English Learners (CEFR A2 / A2+ / B1)
 * Meticulously curated, 100% unambiguous categories and pedagogical alignment.
 */

const GAME_DATA = {
  grade7: {
    title: "Grade 7",
    subtitle: "Vocabulary, Categorization & Everyday Context",
    badge: "🟢 GRADE 7",
    targetCefr: "A2 – A2+",
    levels: [
      {
        id: "g7-l1",
        number: 1,
        title: "Basic Categories",
        description: "Learn the sorting station mechanic with familiar everyday words.",
        type: "relaxed",
        timeLimit: null,
        cardsTarget: 9,
        categories: [
          { id: "food", name: "FOOD", icon: "🍎", color: "#FF6B6B", bg: "rgba(255, 107, 107, 0.15)", border: "#ff6b6b" },
          { id: "animals", name: "ANIMALS", icon: "🐾", color: "#4ECDC4", bg: "rgba(78, 205, 196, 0.15)", border: "#4ecdc4" },
          { id: "places", name: "PLACES", icon: "🏛️", color: "#FFD93D", bg: "rgba(255, 217, 61, 0.15)", border: "#ffd93d" }
        ],
        deck: [
          {"icon": "🥨", "item": "Pretzel", "category": "food", "fresh": true},
          {"icon": "🥐", "item": "Croissant", "category": "food", "fresh": true},
          {"icon": "🥞", "item": "Pancake", "category": "food", "fresh": true},
          {"icon": "🍜", "item": "Noodles", "category": "food", "fresh": true},
          {"icon": "🥣", "item": "Oatmeal", "category": "food", "fresh": true},
          {"icon": "🧇", "item": "Waffle", "category": "food", "fresh": true},
          {"icon": "🦔", "item": "Hedgehog", "category": "animals", "fresh": true},
          {"icon": "🦦", "item": "Otter", "category": "animals", "fresh": true},
          {"icon": "🐿️", "item": "Squirrel", "category": "animals", "fresh": true},
          {"icon": "🐙", "item": "Octopus", "category": "animals", "fresh": true},
          {"icon": "🦉", "item": "Owl", "category": "animals", "fresh": true},
          {"icon": "🏰", "item": "Castle", "category": "places", "fresh": true},
          {"icon": "🏭", "item": "Factory", "category": "places", "fresh": true},
          {"icon": "🏟️", "item": "Stadium", "category": "places", "fresh": true},
          {"icon": "🏕️", "item": "Campsite", "category": "places", "fresh": true},
          {"icon": "⚓", "item": "Harbour", "category": "places", "fresh": true},
          {"icon": "🏦", "item": "Bank", "category": "places", "fresh": true},

          { item: "Apple", category: "food", icon: "🍎", tip: "Something healthy you can eat" },
          { item: "Elephant", category: "animals", icon: "🐘", tip: "A huge wild mammal" },
          { item: "Hospital", category: "places", icon: "🏥", tip: "Where doctors help sick people" },
          { item: "Banana", category: "food", icon: "🍌", tip: "A long yellow fruit" },
          { item: "Dolphin", category: "animals", icon: "🐬", tip: "An intelligent sea creature" },
          { item: "School", category: "places", icon: "🏫", tip: "A place where students learn" },
          { item: "Pizza", category: "food", icon: "🍕", tip: "Delicious baked Italian food" },
          { item: "Kangaroo", category: "animals", icon: "🦘", tip: "An Australian jumping animal" },
          { item: "Library", category: "places", icon: "📚", tip: "A quiet place with books" },
          { item: "Sandwich", category: "food", icon: "🥪", tip: "Bread with cheese and meat" },
          { item: "Penguin", category: "animals", icon: "🐧", tip: "A black-and-white bird that swims" },
          { item: "Airport", category: "places", icon: "✈️", tip: "Where airplanes land and take off" }
        ]
      },
      {
        id: "g7-l2",
        number: 2,
        title: "Everyday Life",
        description: "Sort items from school, wardrobe, meals, and city travel.",
        type: "relaxed",
        timeLimit: null,
        cardsTarget: 12,
        categories: [
          { id: "school", name: "SCHOOL", icon: "✏️", color: "#6C5CE7", bg: "rgba(108, 92, 231, 0.15)", border: "#6C5CE7" },
          { id: "food", name: "FOOD", icon: "🥪", color: "#FF7675", bg: "rgba(255, 118, 117, 0.15)", border: "#FF7675" },
          { id: "clothes", name: "CLOTHES", icon: "🧥", color: "#00CEC9", bg: "rgba(0, 206, 201, 0.15)", border: "#00CEC9" },
          { id: "transport", name: "TRANSPORT", icon: "🚌", color: "#FDCB6E", bg: "rgba(253, 203, 110, 0.15)", border: "#FDCB6E" }
        ],
        deck: [
          {"icon": "📐", "item": "Protractor", "category": "school", "fresh": true},
          {"icon": "🖍️", "item": "Crayon", "category": "school", "fresh": true},
          {"icon": "📚", "item": "Textbook", "category": "school", "fresh": true},
          {"icon": "📝", "item": "Worksheet", "category": "school", "fresh": true},
          {"icon": "📌", "item": "Noticeboard", "category": "school", "fresh": true},
          {"icon": "🥯", "item": "Bagel", "category": "food", "fresh": true},
          {"icon": "🥗", "item": "Salad", "category": "food", "fresh": true},
          {"icon": "🧀", "item": "Cheese", "category": "food", "fresh": true},
          {"icon": "🥘", "item": "Stew", "category": "food", "fresh": true},
          {"icon": "🍪", "item": "Biscuit", "category": "food", "fresh": true},
          {"icon": "🧤", "item": "Gloves", "category": "clothes", "fresh": true},
          {"icon": "🧦", "item": "Socks", "category": "clothes", "fresh": true},
          {"icon": "🧥", "item": "Raincoat", "category": "clothes", "fresh": true},
          {"icon": "👔", "item": "Tie", "category": "clothes", "fresh": true},
          {"icon": "🚊", "item": "Tram", "category": "transport", "fresh": true},
          {"icon": "⛴️", "item": "Ferry", "category": "transport", "fresh": true},
          {"icon": "🚐", "item": "Minibus", "category": "transport", "fresh": true},
          {"icon": "🛴", "item": "Scooter", "category": "transport", "fresh": true},

          { item: "Notebook", category: "school", icon: "📓" },
          { item: "Teacher", category: "school", icon: "👩‍🏫" },
          { item: "Whiteboard", category: "school", icon: "📋" },
          { item: "Hamburger", category: "food", icon: "🍔" },
          { item: "Omelet", category: "food", icon: "🍳" },
          { item: "Spaghetti", category: "food", icon: "🍝" },
          { item: "Jacket", category: "clothes", icon: "🧥" },
          { item: "Sneakers", category: "clothes", icon: "👟" },
          { item: "T-shirt", category: "clothes", icon: "👕" },
          { item: "Subway Train", category: "transport", icon: "🚇" },
          { item: "Bicycle", category: "transport", icon: "🚲" },
          { item: "School Bus", category: "transport", icon: "🚌" },
          { item: "Backpack", category: "school", icon: "🎒" },
          { item: "Scarf", category: "clothes", icon: "🧣" },
          { item: "Helicopter", category: "transport", icon: "🚁" }
        ]
      },
      {
        id: "g7-l3",
        number: 3,
        title: "Specific Categories",
        description: "Pay close attention to subtle differences between similar categories!",
        type: "focused",
        timeLimit: null,
        cardsTarget: 12,
        categories: [
          { id: "fruit", name: "FRUIT", icon: "🍓", color: "#E84393", bg: "rgba(232, 67, 147, 0.15)", border: "#E84393" },
          { id: "vegetables", name: "VEGETABLES", icon: "🥦", color: "#00B894", bg: "rgba(0, 184, 148, 0.15)", border: "#00B894" },
          { id: "drinks", name: "DRINKS", icon: "🥤", color: "#0984E3", bg: "rgba(9, 132, 227, 0.15)", border: "#0984E3" }
        ],
        deck: [
          {"icon": "🥝", "item": "Kiwi", "category": "fruit", "fresh": true},
          {"icon": "🍑", "item": "Apricot", "category": "fruit", "fresh": true},
          {"icon": "🥭", "item": "Mango", "category": "fruit", "fresh": true},
          {"icon": "🍒", "item": "Cherry", "category": "fruit", "fresh": true},
          {"icon": "🍐", "item": "Pear", "category": "fruit", "fresh": true},
          {"icon": "🥬", "item": "Cabbage", "category": "vegetables", "fresh": true},
          {"icon": "🧅", "item": "Onion", "category": "vegetables", "fresh": true},
          {"icon": "🥦", "item": "Cauliflower", "category": "vegetables", "fresh": true},
          {"icon": "🫛", "item": "Peas", "category": "vegetables", "fresh": true},
          {"icon": "🥕", "item": "Radish", "category": "vegetables", "fresh": true},
          {"icon": "🥤", "item": "Milkshake", "category": "drinks", "fresh": true},
          {"icon": "🧃", "item": "Grape juice", "category": "drinks", "fresh": true},
          {"icon": "🥛", "item": "Ayran", "category": "drinks", "fresh": true},

          { item: "Strawberry", category: "fruit", icon: "🍓" },
          { item: "Watermelon", category: "fruit", icon: "🍉" },
          { item: "Pineapple", category: "fruit", icon: "🍍" },
          { item: "Grapes", category: "fruit", icon: "🍇" },
          { item: "Broccoli", category: "vegetables", icon: "🥦" },
          { item: "Carrot", category: "vegetables", icon: "🥕" },
          { item: "Cucumber", category: "vegetables", icon: "🥒" },
          { item: "Spinach", category: "vegetables", icon: "🥬" },
          { item: "Fresh Lemonade", category: "drinks", icon: "🍋" },
          { item: "Orange Juice", category: "drinks", icon: "🍊" },
          { item: "Mineral Water", category: "drinks", icon: "💧" },
          { item: "Hot Chocolate", category: "drinks", icon: "☕" },
          { item: "Peach", category: "fruit", icon: "🍑" },
          { item: "Tomato", category: "vegetables", icon: "🍅" },
          { item: "Iced Tea", category: "drinks", icon: "🧋" }
        ]
      },
      {
        id: "g7-l4",
        number: 4,
        title: "Context & Sentences",
        description: "Read short 7th grade sentences and identify their core context.",
        type: "context",
        timeLimit: null,
        cardsTarget: 10,
        categories: [
          { id: "food", name: "FOOD & DIET", icon: "🍽️", color: "#E17055", bg: "rgba(225, 112, 85, 0.15)", border: "#E17055" },
          { id: "routines", name: "DAILY ROUTINES", icon: "⏰", color: "#6C5CE7", bg: "rgba(108, 92, 231, 0.15)", border: "#6C5CE7" },
          { id: "school", name: "SCHOOL & STUDY", icon: "🎒", color: "#00CEC9", bg: "rgba(0, 206, 201, 0.15)", border: "#00CEC9" }
        ],
        deck: [
          {"icon": "🥕", "item": "Carrots are my favourite snack.", "category": "food", "fresh": true},
          {"icon": "🍲", "item": "This soup needs more salt.", "category": "food", "fresh": true},
          {"icon": "🥚", "item": "Eggs are rich in protein.", "category": "food", "fresh": true},
          {"icon": "🥗", "item": "There is no meat in this salad.", "category": "food", "fresh": true},
          {"icon": "🍋", "item": "These lemons taste sour.", "category": "food", "fresh": true},
          {"icon": "⏰", "item": "I set my alarm every night.", "category": "routines", "fresh": true},
          {"icon": "🧹", "item": "We sweep the floor on Fridays.", "category": "routines", "fresh": true},
          {"icon": "🛏️", "item": "He makes his bed at seven.", "category": "routines", "fresh": true},
          {"icon": "🐕", "item": "I walk my dog before sunset.", "category": "routines", "fresh": true},
          {"icon": "🚿", "item": "She takes a shower every morning.", "category": "routines", "fresh": true},
          {"icon": "📐", "item": "We measured angles in maths.", "category": "school", "fresh": true},
          {"icon": "📝", "item": "Our teacher marked the tests.", "category": "school", "fresh": true},
          {"icon": "🧪", "item": "We did an experiment in science class.", "category": "school", "fresh": true},
          {"icon": "📖", "item": "I revised for the English exam.", "category": "school", "fresh": true},
          {"icon": "📚", "item": "Our class borrowed geography books.", "category": "school", "fresh": true},

          { item: "I eat a banana for breakfast every morning.", category: "food", icon: "🍌" },
          { item: "She brushes her teeth before going to sleep.", category: "routines", icon: "🪥" },
          { item: "We have an English quiz in the third period.", category: "school", icon: "📝" },
          { item: "My father cooks delicious chicken pasta on Sundays.", category: "food", icon: "🍗" },
          { item: "He wakes up at 7:00 AM on weekdays.", category: "routines", icon: "⏰" },
          { item: "The students are doing a science experiment in the lab.", category: "school", icon: "🔬" },
          { item: "Drinking warm milk helps me sleep well.", category: "food", icon: "🥛" },
          { item: "She packs her schoolbag every evening.", category: "routines", icon: "🎒" },
          { item: "Our history teacher gave us a project about ancient Rome.", category: "school", icon: "📜" },
          { item: "We ordered grilled vegetables and fish for dinner.", category: "food", icon: "🐟" },
          { item: "He takes a shower after exercising.", category: "routines", icon: "🚿" },
          { item: "I borrowed two novels from the school library.", category: "school", icon: "📖" }
        ]
      },
      {
        id: "g7-l5",
        number: 5,
        title: "Speed Sort Arena",
        description: "Sort as many cards as you can within 60 seconds! Build massive combos!",
        type: "speed",
        timeLimit: 60,
        cardsTarget: 16,
        categories: [
          { id: "food", name: "FOOD", icon: "🍕", color: "#FF7675", bg: "rgba(255, 118, 117, 0.15)", border: "#FF7675" },
          { id: "places", name: "PLACES", icon: "🏟️", color: "#74B9FF", bg: "rgba(116, 185, 255, 0.15)", border: "#74B9FF" },
          { id: "activities", name: "ACTIVITIES", icon: "⚽", color: "#55EFC4", bg: "rgba(85, 239, 196, 0.15)", border: "#55EFC4" },
          { id: "people", name: "PEOPLE & JOBS", icon: "🧑‍🚀", color: "#FDCB6E", bg: "rgba(253, 203, 110, 0.15)", border: "#FDCB6E" }
        ],
        deck: [
          {"icon": "🥙", "item": "Wrap", "category": "food", "fresh": true},
          {"icon": "🥣", "item": "Yoghurt", "category": "food", "fresh": true},
          {"icon": "🍯", "item": "Honey", "category": "food", "fresh": true},
          {"icon": "🥟", "item": "Dumplings", "category": "food", "fresh": true},
          {"icon": "🍝", "item": "Spaghetti", "category": "food", "fresh": true},
          {"icon": "🏥", "item": "Clinic", "category": "places", "fresh": true},
          {"icon": "🏛️", "item": "Art gallery", "category": "places", "fresh": true},
          {"icon": "🏤", "item": "Post office", "category": "places", "fresh": true},
          {"icon": "🏝️", "item": "Island", "category": "places", "fresh": true},
          {"icon": "🎭", "item": "Theatre", "category": "places", "fresh": true},
          {"icon": "🎣", "item": "Fishing", "category": "activities", "fresh": true},
          {"icon": "🏄", "item": "Surfing", "category": "activities", "fresh": true},
          {"icon": "🧵", "item": "Sewing", "category": "activities", "fresh": true},
          {"icon": "🧗", "item": "Climbing", "category": "activities", "fresh": true},
          {"icon": "🎨", "item": "Painting pictures", "category": "activities", "fresh": true},
          {"icon": "👨‍🌾", "item": "Farmer", "category": "people", "fresh": true},
          {"icon": "👩‍🔧", "item": "Mechanic", "category": "people", "fresh": true},
          {"icon": "🧑‍🍳", "item": "Chef", "category": "people", "fresh": true},
          {"icon": "👨‍✈️", "item": "Pilot", "category": "people", "fresh": true},

          { item: "Cheeseburger", category: "food", icon: "🍔" },
          { item: "Shopping Mall", category: "places", icon: "🏬" },
          { item: "Playing Basketball", category: "activities", icon: "🏀" },
          { item: "Dentist", category: "people", icon: "🦷" },
          { item: "Crispy Tacos", category: "food", icon: "🌮" },
          { item: "Football Stadium", category: "places", icon: "🏟️" },
          { item: "Riding a Skateboard", category: "activities", icon: "🛹" },
          { item: "Firefighter", category: "people", icon: "🧑‍🚒" },
          { item: "Pancakes with Honey", category: "food", icon: "🥞" },
          { item: "Art Museum", category: "places", icon: "🖼️" },
          { item: "Playing the Guitar", category: "activities", icon: "🎸" },
          { item: "Flight Attendant", category: "people", icon: "✈️" },
          { item: "Chocolate Ice Cream", category: "food", icon: "🍦" },
          { item: "Amusement Park", category: "places", icon: "🎡" },
          { item: "Swimming in the Pool", category: "activities", icon: "🏊" },
          { item: "Police Officer", category: "people", icon: "👮" },
          { item: "Fruit Salad", category: "food", icon: "🥗" },
          { item: "Cinema", category: "places", icon: "🍿" },
          { item: "Drawing a Comic", category: "activities", icon: "🎨" },
          { item: "Astronaut", category: "people", icon: "🚀" }
        ]
      }
    ]
  },

  grade8: {
    title: "Grade 8",
    subtitle: "Grammar Functions, Semantic Meanings & Master Challenges",
    badge: "🔵 GRADE 8",
    targetCefr: "A2+ – B1",
    levels: [
      {
        id: "g8-l1",
        number: 1,
        title: "Advanced Academic Vocabulary",
        description: "Sort modern high-level thematic vocabulary across 4 contemporary domains.",
        type: "focused",
        timeLimit: null,
        cardsTarget: 12,
        categories: [
          { id: "environment", name: "ENVIRONMENT", icon: "🌱", color: "#00B894", bg: "rgba(0, 184, 148, 0.15)", border: "#00B894" },
          { id: "technology", name: "TECHNOLOGY", icon: "🤖", color: "#0984E3", bg: "rgba(9, 132, 227, 0.15)", border: "#0984E3" },
          { id: "health", name: "HEALTH & BODY", icon: "🩺", color: "#FF7675", bg: "rgba(255, 118, 117, 0.15)", border: "#FF7675" },
          { id: "personality", name: "PERSONALITY", icon: "🎭", color: "#A29BFE", bg: "rgba(162, 155, 254, 0.15)", border: "#A29BFE" }
        ],
        deck: [
          {"icon": "🌍", "item": "Climate change", "category": "environment", "fresh": true},
          {"icon": "🌲", "item": "Deforestation", "category": "environment", "fresh": true},
          {"icon": "🐾", "item": "Wildlife habitat", "category": "environment", "fresh": true},
          {"icon": "🌊", "item": "Ocean pollution", "category": "environment", "fresh": true},
          {"icon": "🍂", "item": "Compost", "category": "environment", "fresh": true},
          {"icon": "🖱️", "item": "Wireless mouse", "category": "technology", "fresh": true},
          {"icon": "🔐", "item": "Password", "category": "technology", "fresh": true},
          {"icon": "💾", "item": "Data storage", "category": "technology", "fresh": true},
          {"icon": "💻", "item": "Operating system", "category": "technology", "fresh": true},
          {"icon": "📶", "item": "Router", "category": "technology", "fresh": true},
          {"icon": "🌡️", "item": "High fever", "category": "health", "fresh": true},
          {"icon": "🤒", "item": "Sore throat", "category": "health", "fresh": true},
          {"icon": "🩹", "item": "First aid", "category": "health", "fresh": true},
          {"icon": "💉", "item": "Vaccination", "category": "health", "fresh": true},
          {"icon": "🩺", "item": "Blood pressure", "category": "health", "fresh": true},
          {"icon": "🤝", "item": "Reliable", "category": "personality", "fresh": true},
          {"icon": "😊", "item": "Cheerful", "category": "personality", "fresh": true},
          {"icon": "💬", "item": "Talkative", "category": "personality", "fresh": true},
          {"icon": "😌", "item": "Patient with others", "category": "personality", "fresh": true},
          {"icon": "🫶", "item": "Generous", "category": "personality", "fresh": true},

          { item: "Renewable Solar Energy", category: "environment", icon: "☀️" },
          { item: "Deforestation Crisis", category: "environment", icon: "🌲" },
          { item: "Pollution Prevention", category: "environment", icon: "♻️" },
          { item: "Artificial Intelligence", category: "technology", icon: "🧠" },
          { item: "Cloud Storage Server", category: "technology", icon: "☁️" },
          { item: "Cybersecurity Protection", category: "technology", icon: "🔒" },
          { item: "Physical Endurance", category: "health", icon: "🏃" },
          { item: "Nutritious Diet", category: "health", icon: "🥗" },
          { item: "Immune System", category: "health", icon: "🛡️" },
          { item: "Empathetic & Caring", category: "personality", icon: "🤝" },
          { item: "Determined & Ambitious", category: "personality", icon: "🎯" },
          { item: "Creative & Imaginative", category: "personality", icon: "💡" },
          { item: "Global Warming", category: "environment", icon: "🌡️" },
          { item: "Wireless Algorithm", category: "technology", icon: "📶" },
          { item: "Generous & Honest", category: "personality", icon: "🌟" }
        ]
      },
      {
        id: "g8-l2",
        number: 2,
        title: "Semantic & Word Meaning",
        description: "Analyze the tone and functional role of concepts and statements.",
        type: "focused",
        timeLimit: null,
        cardsTarget: 12,
        categories: [
          { id: "positive", name: "POSITIVE TONE", icon: "✨", color: "#55EFC4", bg: "rgba(85, 239, 196, 0.15)", border: "#55EFC4" },
          { id: "negative", name: "NEGATIVE TONE", icon: "⚠️", color: "#FF7675", bg: "rgba(255, 118, 117, 0.15)", border: "#FF7675" },
          { id: "problem", name: "PROBLEM", icon: "❓", color: "#FDCB6E", bg: "rgba(253, 203, 110, 0.15)", border: "#FDCB6E" },
          { id: "solution", name: "SOLUTION", icon: "💡", color: "#74B9FF", bg: "rgba(116, 185, 255, 0.15)", border: "#74B9FF" }
        ],
        deck: [
          {"icon": "✨", "item": "What a brilliant effort!", "category": "positive", "fresh": true},
          {"icon": "🌟", "item": "An excellent performance", "category": "positive", "fresh": true},
          {"icon": "👏", "item": "A wonderful surprise", "category": "positive", "fresh": true},
          {"icon": "💛", "item": "A truly kind gesture", "category": "positive", "fresh": true},
          {"icon": "😒", "item": "What a boring film!", "category": "negative", "fresh": true},
          {"icon": "👎", "item": "An awful performance", "category": "negative", "fresh": true},
          {"icon": "😞", "item": "A terrible disappointment", "category": "negative", "fresh": true},
          {"icon": "😡", "item": "A very rude reply", "category": "negative", "fresh": true},
          {"icon": "🔋", "item": "The phone battery is empty.", "category": "problem", "fresh": true},
          {"icon": "🚰", "item": "The tap is leaking.", "category": "problem", "fresh": true},
          {"icon": "🔑", "item": "We lost our only key.", "category": "problem", "fresh": true},
          {"icon": "📶", "item": "The Wi-Fi keeps disconnecting.", "category": "problem", "fresh": true},
          {"icon": "🔌", "item": "Connect the phone to a charger.", "category": "solution", "fresh": true},
          {"icon": "🛠️", "item": "Replace the broken pipe.", "category": "solution", "fresh": true},
          {"icon": "🔐", "item": "Call a locksmith for help.", "category": "solution", "fresh": true},
          {"icon": "📡", "item": "Restart the router.", "category": "solution", "fresh": true},

          { item: "Inspiring and uplifting speech", category: "positive", icon: "🌟" },
          { item: "Tremendous accomplishment", category: "positive", icon: "🏆" },
          { item: "Welcoming and supportive atmosphere", category: "positive", icon: "🤗" },
          { item: "Disastrous consequences", category: "negative", icon: "💥" },
          { item: "Disappointing feedback", category: "negative", icon: "📉" },
          { item: "Harsh criticism", category: "negative", icon: "🛑" },
          { item: "Traffic congestion downtown", category: "problem", icon: "🚗" },
          { item: "Severe water shortage", category: "problem", icon: "🚰" },
          { item: "Battery draining too quickly", category: "problem", icon: "🪫" },
          { item: "Install solar panels to save energy", category: "solution", icon: "☀️" },
          { item: "Create a study schedule", category: "solution", icon: "📅" },
          { item: "Recycle plastic bottles properly", category: "solution", icon: "♻️" },
          { item: "Wonderful teamwork spirit", category: "positive", icon: "🎉" },
          { item: "Heavy air pollution in the city", category: "problem", icon: "🏭" },
          { item: "Plant more trees along roads", category: "solution", icon: "🌳" }
        ]
      },
      {
        id: "g8-l3",
        number: 3,
        title: "Grammar Tense Master",
        description: "Identify verb tenses accurately from complete sentence structures.",
        type: "grammar",
        timeLimit: null,
        cardsTarget: 12,
        categories: [
          { id: "past", name: "SIMPLE PAST", icon: "⏮️", color: "#E17055", bg: "rgba(225, 112, 85, 0.15)", border: "#E17055" },
          { id: "present_cont", name: "PRES. CONTINUOUS", icon: "⏳", color: "#00CEC9", bg: "rgba(0, 206, 201, 0.15)", border: "#00CEC9" },
          { id: "present_perf", name: "PRES. PERFECT", icon: "🏅", color: "#6C5CE7", bg: "rgba(108, 92, 231, 0.15)", border: "#6C5CE7" },
          { id: "future", name: "FUTURE (WILL/GOING TO)", icon: "🚀", color: "#FDCB6E", bg: "rgba(253, 203, 110, 0.15)", border: "#FDCB6E" }
        ],
        deck: [
          {"icon": "🏆", "item": "We won the final last May.", "category": "past", "fresh": true},
          {"icon": "🚲", "item": "I fixed my bike yesterday.", "category": "past", "fresh": true},
          {"icon": "✈️", "item": "She flew to Rome in June.", "category": "past", "fresh": true},
          {"icon": "📖", "item": "They read two books last week.", "category": "past", "fresh": true},
          {"icon": "🧑‍🍳", "item": "He is chopping onions now.", "category": "present_cont", "fresh": true},
          {"icon": "🎧", "item": "I am listening to a podcast.", "category": "present_cont", "fresh": true},
          {"icon": "⚽", "item": "We are watching the match right now.", "category": "present_cont", "fresh": true},
          {"icon": "📝", "item": "They are writing a report now.", "category": "present_cont", "fresh": true},
          {"icon": "📱", "item": "She has just called me.", "category": "present_perf", "fresh": true},
          {"icon": "🛶", "item": "I have never tried canoeing.", "category": "present_perf", "fresh": true},
          {"icon": "🍽️", "item": "We have already eaten.", "category": "present_perf", "fresh": true},
          {"icon": "🏖️", "item": "They have visited Antalya twice.", "category": "present_perf", "fresh": true},
          {"icon": "🗓️", "item": "I will phone you tomorrow.", "category": "future", "fresh": true},
          {"icon": "🌧️", "item": "It is going to rain soon.", "category": "future", "fresh": true},
          {"icon": "🚌", "item": "We will catch the next bus.", "category": "future", "fresh": true},
          {"icon": "🧳", "item": "They are going to travel next month.", "category": "future", "fresh": true},

          { item: "We visited the British Museum last summer.", category: "past", icon: "🏛️" },
          { item: "She discovered an ancient coin in her garden.", category: "past", icon: "🪙" },
          { item: "They watched a fascinating documentary yesterday.", category: "past", icon: "📺" },
          { item: "Look! The students are conducting an experiment right now.", category: "present_cont", icon: "🧪" },
          { item: "I am preparing my English presentation at the moment.", category: "present_cont", icon: "💻" },
          { item: "The cat is sleeping peacefully on the sofa.", category: "present_cont", icon: "🐱" },
          { item: "They have already finished their science project.", category: "present_perf", icon: "✅" },
          { item: "Have you ever traveled to Japan?", category: "present_perf", icon: "✈️" },
          { item: "She has lived in this city for five years.", category: "present_perf", icon: "🏙️" },
          { item: "Scientists will launch a new space telescope next month.", category: "future", icon: "🔭" },
          { item: "We are going to visit our grandparents this weekend.", category: "future", icon: "👵" },
          { item: "I promise I will help you with your homework tonight.", category: "future", icon: "🤝" },
          { item: "He bought a new bicycle two days ago.", category: "past", icon: "🚲" },
          { item: "We haven't seen that new movie yet.", category: "present_perf", icon: "🎬" }
        ]
      },
      {
        id: "g8-l4",
        number: 4,
        title: "Language Functions & Modals",
        description: "Recognize communicative intentions: advice, obligation, permission, and predictions.",
        type: "function",
        timeLimit: null,
        cardsTarget: 12,
        categories: [
          { id: "advice", name: "ADVICE", icon: "💡", color: "#55EFC4", bg: "rgba(85, 239, 196, 0.15)", border: "#55EFC4" },
          { id: "obligation", name: "OBLIGATION", icon: "⚠️", color: "#FF7675", bg: "rgba(255, 118, 117, 0.15)", border: "#FF7675" },
          { id: "permission", name: "PERMISSION", icon: "🔑", color: "#74B9FF", bg: "rgba(116, 185, 255, 0.15)", border: "#74B9FF" },
          { id: "prediction", name: "PREDICTION", icon: "🔮", color: "#A29BFE", bg: "rgba(162, 155, 254, 0.15)", border: "#A29BFE" }
        ],
        deck: [
          {"icon": "💤", "item": "You should get more sleep.", "category": "advice", "fresh": true},
          {"icon": "🚲", "item": "You should check your brakes.", "category": "advice", "fresh": true},
          {"icon": "🎙️", "item": "You ought to speak more slowly.", "category": "advice", "fresh": true},
          {"icon": "📱", "item": "You should take a screen break.", "category": "advice", "fresh": true},
          {"icon": "🎟️", "item": "All visitors must show a ticket.", "category": "obligation", "fresh": true},
          {"icon": "🧪", "item": "We have to wear safety glasses.", "category": "obligation", "fresh": true},
          {"icon": "📚", "item": "You must return these books today.", "category": "obligation", "fresh": true},
          {"icon": "🛑", "item": "Drivers must stop at a red light.", "category": "obligation", "fresh": true},
          {"icon": "🚪", "item": "May I come in?", "category": "permission", "fresh": true},
          {"icon": "✏️", "item": "Can I borrow your pencil?", "category": "permission", "fresh": true},
          {"icon": "📷", "item": "May we take photos here?", "category": "permission", "fresh": true},
          {"icon": "🪑", "item": "Can I sit beside you?", "category": "permission", "fresh": true},
          {"icon": "🌨️", "item": "I think it will snow tonight.", "category": "prediction", "fresh": true},
          {"icon": "⚽", "item": "They will probably win the cup.", "category": "prediction", "fresh": true},
          {"icon": "🚀", "item": "I expect people will live on Mars.", "category": "prediction", "fresh": true},
          {"icon": "📈", "item": "Prices will probably rise soon.", "category": "prediction", "fresh": true},

          { item: "You should drink at least two liters of water a day.", category: "advice", icon: "💧" },
          { item: "If you feel exhausted, you ought to take a break.", category: "advice", icon: "🛌" },
          { item: "You shouldn't spend too much time on screen games.", category: "advice", icon: "📱" },
          { item: "Drivers must stop when the traffic light turns red.", category: "obligation", icon: "🚦" },
          { item: "You have to wear a safety helmet on the construction site.", category: "obligation", icon: "⛑️" },
          { item: "Students must submit their exam papers on time.", category: "obligation", icon: "📄" },
          { item: "May I ask a question about the final project?", category: "permission", icon: "🙋" },
          { item: "You can borrow my colored pencils if you need them.", category: "permission", icon: "✏️" },
          { item: "Could we leave five minutes early today, teacher?", category: "permission", icon: "🚪" },
          { item: "I believe electric cars will replace petrol vehicles soon.", category: "prediction", icon: "⚡" },
          { item: "Look at those dark clouds; it might rain heavily tonight.", category: "prediction", icon: "🌧️" },
          { item: "Space tourism will become much cheaper in the future.", category: "prediction", icon: "🚀" },
          { item: "You should stretch before starting your workout.", category: "advice", icon: "🤸" },
          { item: "Passengers must fasten their seatbelts during takeoff.", category: "obligation", icon: "🛫" }
        ]
      },
      {
        id: "g8-l5",
        number: 5,
        title: "Discourse & Logic Sort",
        description: "Differentiate between Cause, Result, Opinions, and Verified Facts.",
        type: "logic",
        timeLimit: 50,
        cardsTarget: 12,
        categories: [
          { id: "cause", name: "CAUSE", icon: "🎯", color: "#E17055", bg: "rgba(225, 112, 85, 0.15)", border: "#E17055" },
          { id: "result", name: "RESULT", icon: "➡️", color: "#00CEC9", bg: "rgba(0, 206, 201, 0.15)", border: "#00CEC9" },
          { id: "fact", name: "FACT", icon: "🔬", color: "#6C5CE7", bg: "rgba(108, 92, 231, 0.15)", border: "#6C5CE7" },
          { id: "opinion", name: "OPINION", icon: "💭", color: "#FDCB6E", bg: "rgba(253, 203, 110, 0.15)", border: "#FDCB6E" }
        ],
        deck: [
          {"icon": "🌫️", "item": "Because of thick fog", "category": "cause", "fresh": true},
          {"icon": "🚲", "item": "Because the tyre was flat", "category": "cause", "fresh": true},
          {"icon": "🏃", "item": "Since we missed the bus", "category": "cause", "fresh": true},
          {"icon": "🌧️", "item": "Because it rained all night", "category": "cause", "fresh": true},
          {"icon": "🚪", "item": "As a result, the school closed.", "category": "result", "fresh": true},
          {"icon": "⌚", "item": "Therefore, we arrived late.", "category": "result", "fresh": true},
          {"icon": "💡", "item": "As a result, the lights went out.", "category": "result", "fresh": true},
          {"icon": "🎉", "item": "So we celebrated together.", "category": "result", "fresh": true},
          {"icon": "🌍", "item": "Earth has one natural moon.", "category": "fact", "fresh": true},
          {"icon": "📐", "item": "A triangle has three sides.", "category": "fact", "fresh": true},
          {"icon": "🕰️", "item": "An hour has sixty minutes.", "category": "fact", "fresh": true},
          {"icon": "🐬", "item": "Dolphins are mammals.", "category": "fact", "fresh": true},
          {"icon": "🎸", "item": "I think guitars sound best.", "category": "opinion", "fresh": true},
          {"icon": "🌷", "item": "Spring is the nicest season.", "category": "opinion", "fresh": true},
          {"icon": "📚", "item": "In my view, comics are more fun.", "category": "opinion", "fresh": true},
          {"icon": "🌄", "item": "I find sunsets beautiful.", "category": "opinion", "fresh": true},

          { item: "Because of the heavy snowstorm, flights were delayed.", category: "cause", icon: "❄️" },
          { item: "Since he didn't set an alarm, he woke up late.", category: "cause", icon: "⏰" },
          { item: "Owing to regular exercise, her stamina improved.", category: "cause", icon: "🏃" },
          { item: "He studied diligently; therefore, he passed with an A+.", category: "result", icon: "🎓" },
          { item: "The river flooded; as a result, the bridge was closed.", category: "result", icon: "🌊" },
          { item: "She practiced every day, so she won the piano contest.", category: "result", icon: "🎹" },
          { item: "Water boils at 100 degrees Celsius at sea level.", category: "fact", icon: "🌡️" },
          { item: "The Earth orbits around the Sun once every 365 days.", category: "fact", icon: "🌍" },
          { item: "The human heart pumps oxygenated blood through the body.", category: "fact", icon: "❤️" },
          { item: "In my view, mystery novels are more thrilling than action films.", category: "opinion", icon: "📚" },
          { item: "I think basketball is the most exciting sport to watch.", category: "opinion", icon: "🏀" },
          { item: "From my perspective, learning languages is easier when traveling.", category: "opinion", icon: "🗣️" },
          { item: "The Pacific Ocean is the largest ocean on Earth.", category: "fact", icon: "🌊" },
          { item: "The match was canceled due to sudden thunderstorms.", category: "cause", icon: "⚡" }
        ]
      },
      {
        id: "g8-l6",
        number: 6,
        title: "Grand Master Challenge",
        description: "The ultimate 5-category cognitive speed test! Sort with precision under pressure!",
        type: "speed",
        timeLimit: 45,
        cardsTarget: 15,
        categories: [
          { id: "advice", name: "ADVICE", icon: "💡", color: "#55EFC4", bg: "rgba(85, 239, 196, 0.15)", border: "#55EFC4" },
          { id: "obligation", name: "OBLIGATION", icon: "⚠️", color: "#FF7675", bg: "rgba(255, 118, 117, 0.15)", border: "#FF7675" },
          { id: "past", name: "SIMPLE PAST", icon: "⏮️", color: "#E17055", bg: "rgba(225, 112, 85, 0.15)", border: "#E17055" },
          { id: "present_perf", name: "PRES. PERFECT", icon: "🏅", color: "#6C5CE7", bg: "rgba(108, 92, 231, 0.15)", border: "#6C5CE7" },
          { id: "future", name: "FUTURE", icon: "🚀", color: "#0984E3", bg: "rgba(9, 132, 227, 0.15)", border: "#0984E3" }
        ],
        deck: [
          {"icon": "🧊", "item": "You should put ice on it.", "category": "advice", "fresh": true},
          {"icon": "📝", "item": "You ought to make a list.", "category": "advice", "fresh": true},
          {"icon": "🧢", "item": "You should wear a hat in the sun.", "category": "advice", "fresh": true},
          {"icon": "📖", "item": "You should read the instructions first.", "category": "advice", "fresh": true},
          {"icon": "✈️", "item": "Passengers must fasten their seat belts.", "category": "obligation", "fresh": true},
          {"icon": "🔇", "item": "We have to stay silent during exams.", "category": "obligation", "fresh": true},
          {"icon": "🏊", "item": "Swimmers must follow the pool rules.", "category": "obligation", "fresh": true},
          {"icon": "🪪", "item": "Staff must wear an ID badge.", "category": "obligation", "fresh": true},
          {"icon": "📬", "item": "I sent the invitation last night.", "category": "past", "fresh": true},
          {"icon": "🏞️", "item": "We explored a cave on Sunday.", "category": "past", "fresh": true},
          {"icon": "🎭", "item": "Our class performed a play last year.", "category": "past", "fresh": true},
          {"icon": "💻", "item": "He repaired the laptop yesterday.", "category": "past", "fresh": true},
          {"icon": "🥇", "item": "They have won three medals so far.", "category": "present_perf", "fresh": true},
          {"icon": "🗝️", "item": "I have just found my keys.", "category": "present_perf", "fresh": true},
          {"icon": "🗺️", "item": "She has never been abroad.", "category": "present_perf", "fresh": true},
          {"icon": "📩", "item": "We have already replied.", "category": "present_perf", "fresh": true},
          {"icon": "🍰", "item": "I will bring dessert tomorrow.", "category": "future", "fresh": true},
          {"icon": "🏡", "item": "We are going to move next year.", "category": "future", "fresh": true},
          {"icon": "📦", "item": "The parcel will arrive on Friday.", "category": "future", "fresh": true},
          {"icon": "🎹", "item": "He is going to learn the piano.", "category": "future", "fresh": true},

          { item: "You should review your notes before the exam.", category: "advice", icon: "📝" },
          { item: "You ought to apologize for your rude remark.", category: "advice", icon: "💬" },
          { item: "Drivers must obey the speed limit in residential areas.", category: "obligation", icon: "🚗" },
          { item: "You have to bring your passport to the boarding gate.", category: "obligation", icon: "🛂" },
          { item: "We traveled across Europe by train last summer.", category: "past", icon: "🚆" },
          { item: "Alexander Graham Bell invented the telephone in 1876.", category: "past", icon: "📞" },
          { item: "She has already read three chapters of that novel.", category: "present_perf", icon: "📖" },
          { item: "Have they ever climbed Mount Everest?", category: "present_perf", icon: "🏔️" },
          { item: "We will plant twenty new trees in the school garden.", category: "future", icon: "🌱" },
          { item: "Autonomous drones will deliver packages very soon.", category: "future", icon: "🚁" },
          { item: "You should eat more fresh fruit instead of sweets.", category: "advice", icon: "🍎" },
          { item: "All candidates must wear identity badges in the building.", category: "obligation", icon: "🪪" },
          { item: "They watched the lunar eclipse from the rooftop yesterday.", category: "past", icon: "🌕" },
          { item: "He has lived in Istanbul since 2018.", category: "present_perf", icon: "🕌" },
          { item: "I am going to learn coding this summer holiday.", category: "future", icon: "💻" }
        ]
      }
    ]
  }
};

/**
 * SORT IT! — Audio Engine
 * Pure Web Audio API procedural synthesis + Web Speech API
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.speechEnabled = true;
    this.voice = null;

    try {
      const savedSound = localStorage.getItem("sortit_sound_enabled");
      if (savedSound !== null) {
        this.soundEnabled = savedSound === "true";
      }
    } catch (e) {
      console.warn("Could not read sound preferences:", e);
    }

    this.initSpeech();
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  initSpeech() {
    if ("speechSynthesis" in window) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        this.voice = voices.find(v => v.lang.startsWith("en") && (v.name.includes("Natural") || v.name.includes("Google") || v.name.includes("Samantha") || v.name.includes("Daniel"))) ||
                     voices.find(v => v.lang.startsWith("en")) || null;
      };
      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    try {
      localStorage.setItem("sortit_sound_enabled", this.soundEnabled.toString());
    } catch (e) {}
    if (this.soundEnabled) {
      this.playClick();
    }
    return this.soundEnabled;
  }

  isSoundOn() {
    return this.soundEnabled;
  }

  playPickup() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.exponentialRampToValueAtTime(540, t + 0.08);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.1);
    } catch (e) {}
  }

  playDropSuccess(combo = 1) {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const baseFreq = 523.25 * (1 + Math.min(combo - 1, 8) * 0.08);
      const freqs = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2];

      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = idx === 3 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, t + idx * 0.04);

        gain.gain.setValueAtTime(0.16 / (idx + 1), t + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35 + idx * 0.04);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t + idx * 0.04);
        osc.stop(t + 0.4 + idx * 0.04);
      });
    } catch (e) {}
  }

  playDropFail() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      [180, 140].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t + idx * 0.09);
        osc.frequency.exponentialRampToValueAtTime(f * 0.7, t + idx * 0.09 + 0.1);

        gain.gain.setValueAtTime(0.18, t + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.09 + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t + idx * 0.09);
        osc.stop(t + idx * 0.09 + 0.13);
      });
    } catch (e) {}
  }

  playComboAlert(combo) {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const notes = [659.25, 830.61, 987.77, 1318.51];
      notes.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, t + idx * 0.05);

        gain.gain.setValueAtTime(0.2, t + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.05 + 0.28);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t + idx * 0.05);
        osc.stop(t + idx * 0.05 + 0.3);
      });
    } catch (e) {}
  }

  playLevelComplete() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const chords = [
        { f: [523.25, 659.25, 783.99], time: 0, dur: 0.2 },
        { f: [587.33, 739.99, 880.00], time: 0.18, dur: 0.2 },
        { f: [659.25, 830.61, 987.77], time: 0.36, dur: 0.25 },
        { f: [783.99, 987.77, 1174.66, 1567.98], time: 0.58, dur: 0.6 }
      ];

      chords.forEach(chord => {
        chord.f.forEach(freq => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t + chord.time);

          gain.gain.setValueAtTime(0.12, t + chord.time);
          gain.gain.exponentialRampToValueAtTime(0.001, t + chord.time + chord.dur);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(t + chord.time);
          osc.stop(t + chord.time + chord.dur + 0.05);
        });
      });
    } catch (e) {}
  }

  playTick(isUrgent = false) {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(isUrgent ? 880 : 440, t);

      gain.gain.setValueAtTime(isUrgent ? 0.15 : 0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.06);
    } catch (e) {}
  }

  playClick() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(600, t);
      osc.frequency.exponentialRampToValueAtTime(300, t + 0.04);

      gain.gain.setValueAtTime(0.1, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.05);
    } catch (e) {}
  }

  speakFeedback(type) {
    if (!this.soundEnabled || !this.speechEnabled || !("speechSynthesis" in window)) return;

    const phrases = {
      correct: ["Correct!", "Nice!", "Great!", "Spot on!", "Awesome!"],
      wrong: ["Try again.", "Not quite.", "Check the category."],
      combo: ["On fire!", "Unstoppable!", "Super combo!", "Incredible!"],
      levelComplete: ["Level Complete! Excellent work!", "Great job! Level cleared!"]
    };

    const list = phrases[type] || phrases.correct;
    const text = list[Math.floor(Math.random() * list.length)];

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.05;
      utter.pitch = 1.05;
      utter.volume = 0.8;
      if (this.voice) {
        utter.voice = this.voice;
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }
}

const soundEngine = new SoundEngine();

/**
 * SORT IT! — Visual FX & Animation Engine
 */

class FXEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext("2d") : null;
    this.particles = [];
    this.isRunning = false;
    this.resize();

    window.addEventListener("resize", () => this.resize());
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  startLoop() {
    if (this.isRunning) return;
    this.isRunning = true;

    const animate = () => {
      if (!this.isRunning) return;
      this.update();
      this.draw();
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }

  update() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity || 0;
      p.rotation += p.vRot || 0;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > this.canvas.height + 50) {
        this.particles.splice(i, 1);
      }
    }
  }

  draw() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (const p of this.particles) {
      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.life);
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rotation);

      if (p.type === "star") {
        this.drawStar(this.ctx, 0, 0, 5, p.size, p.size / 2, p.color);
      } else if (p.type === "spark") {
        this.ctx.fillStyle = p.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (p.type === "confetti") {
        this.ctx.fillStyle = p.color;
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else if (p.type === "ring") {
        this.ctx.strokeStyle = p.color;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, (1 - p.life) * p.maxRadius, 0, Math.PI * 2);
        this.ctx.stroke();
      }

      this.ctx.restore();
    }
  }

  drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius, color) {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  burstCorrect(x, y, color = "#00CEC9") {
    const colors = [color, "#FFD93D", "#FFFFFF", "#6C5CE7", "#55EFC4"];
    for (let i = 0; i < 24; i++) {
      const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5);
      const speed = 4 + Math.random() * 8;
      this.particles.push({
        type: Math.random() > 0.4 ? "star" : "spark",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.15,
        size: 4 + Math.random() * 6,
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.02 + Math.random() * 0.02
      });
    }

    this.particles.push({
      type: "ring",
      x,
      y,
      vx: 0,
      vy: 0,
      maxRadius: 70,
      color: color,
      life: 1,
      decay: 0.04
    });
  }

  burstCombo(x, y, comboCount) {
    const colors = ["#FF7675", "#FDCB6E", "#FF4757", "#FFA502", "#FFFFFF"];
    const count = Math.min(15 + comboCount * 4, 40);
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.8;
      const speed = 6 + Math.random() * 10;
      this.particles.push({
        type: "spark",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.2,
        size: 3 + Math.random() * 5,
        rotation: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.025 + Math.random() * 0.02
      });
    }
  }

  triggerConfetti() {
    const colors = ["#6C5CE7", "#00CEC9", "#FF7675", "#FDCB6E", "#E84393", "#55EFC4", "#0984E3"];
    for (let i = 0; i < 90; i++) {
      this.particles.push({
        type: "confetti",
        x: Math.random() * this.canvas.width,
        y: -20 - Math.random() * 100,
        vx: (Math.random() - 0.5) * 6,
        vy: 3 + Math.random() * 6,
        gravity: 0.05,
        size: 8 + Math.random() * 8,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.15,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.007 + Math.random() * 0.005
      });
    }
  }

  spawnFloatingText(text, x, y, color = "#55EFC4", isLarge = false) {
    const el = document.createElement("div");
    el.className = `floating-toast ${isLarge ? "toast-large" : ""}`;
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = color;
    document.body.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 1000);
  }
}

/**
 * SORT IT! — Unified Drag & Drop + Click-to-Sort Interaction Engine
 */

class DragEngine {
  constructor({ cardContainer, getCategories, onDropAttempt, onCardSelect }) {
    this.cardContainer = cardContainer;
    this.getCategories = getCategories;
    this.onDropAttempt = onDropAttempt;
    this.onCardSelect = onCardSelect;

    this.activeCard = null;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;
    this.currentX = 0;
    this.currentY = 0;
    this.cardOriginX = 0;
    this.cardOriginY = 0;
    this.hoveredCategory = null;
    this.selectedCard = null;

    this.bindEvents();
  }

  bindEvents() {
    window.addEventListener("pointermove", (e) => this.handlePointerMove(e), { passive: false });
    window.addEventListener("pointerup", (e) => this.handlePointerUp(e));
    window.addEventListener("pointercancel", (e) => this.handlePointerUp(e));
  }

  attachCard(cardEl) {
    if (!cardEl) return;
    this.activeCard = cardEl;
    cardEl.style.touchAction = "none";

    cardEl.addEventListener("pointerdown", (e) => this.handlePointerDown(e));
  }

  handlePointerDown(e) {
    if (!this.activeCard || this.activeCard.classList.contains("animating")) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;

    this.isDragging = true;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.currentX = e.clientX;
    this.currentY = e.clientY;

    const rect = this.activeCard.getBoundingClientRect();
    this.cardOriginX = rect.left;
    this.cardOriginY = rect.top;

    this.activeCard.setPointerCapture(e.pointerId);
    this.activeCard.classList.add("dragging");
    this.activeCard.style.zIndex = "1000";

    if (this.onCardSelect) {
      this.onCardSelect(this.activeCard);
    }
  }

  handlePointerMove(e) {
    if (!this.isDragging || !this.activeCard) return;
    e.preventDefault();

    const dx = e.clientX - this.startX;
    const dy = e.clientY - this.startY;
    const tilt = Math.max(-12, Math.min(12, dx * 0.08));

    this.activeCard.style.transform = `translate(${dx}px, ${dy}px) scale(1.06) rotate(${tilt}deg)`;

    this.checkCategoryHover(e.clientX, e.clientY);
  }

  checkCategoryHover(pointerX, pointerY) {
    const categories = this.getCategories();
    let found = null;

    for (const catEl of categories) {
      const rect = catEl.getBoundingClientRect();
      const isInside =
        pointerX >= rect.left &&
        pointerX <= rect.right &&
        pointerY >= rect.top &&
        pointerY <= rect.bottom;

      if (isInside) {
        found = catEl;
        catEl.classList.add("hovered");
      } else {
        catEl.classList.remove("hovered");
      }
    }

    this.hoveredCategory = found;
  }

  handlePointerUp(e) {
    if (!this.isDragging || !this.activeCard) return;
    this.isDragging = false;

    const categories = this.getCategories();
    categories.forEach(cat => cat.classList.remove("hovered"));

    const dx = e.clientX - this.startX;
    const dy = e.clientY - this.startY;
    const dragDistance = Math.hypot(dx, dy);

    if (dragDistance < 8) {
      this.resetCardTransform(this.activeCard);
      this.toggleSelectCard(this.activeCard);
      return;
    }

    if (this.hoveredCategory) {
      const targetCatId = this.hoveredCategory.dataset.categoryId;
      const targetRect = this.hoveredCategory.getBoundingClientRect();
      const cardRect = this.activeCard.getBoundingClientRect();

      if (this.onDropAttempt) {
        this.onDropAttempt({
          cardEl: this.activeCard,
          categoryId: targetCatId,
          categoryEl: this.hoveredCategory,
          targetRect,
          cardRect
        });
      }
    } else {
      this.snapBackToCenter(this.activeCard);
    }
  }

  toggleSelectCard(cardEl) {
    if (this.selectedCard === cardEl) {
      cardEl.classList.remove("selected-tap");
      this.selectedCard = null;
    } else {
      if (this.selectedCard) this.selectedCard.classList.remove("selected-tap");
      this.selectedCard = cardEl;
      cardEl.classList.add("selected-tap");
    }
  }

  handleCategoryClick(catEl) {
    if (!this.activeCard || this.activeCard.classList.contains("animating")) return;
    const targetCatId = catEl.dataset.categoryId;
    const targetRect = catEl.getBoundingClientRect();
    const cardRect = this.activeCard.getBoundingClientRect();

    if (this.onDropAttempt) {
      this.onDropAttempt({
        cardEl: this.activeCard,
        categoryId: targetCatId,
        categoryEl: catEl,
        targetRect,
        cardRect
      });
    }
  }

  snapBackToCenter(cardEl) {
    cardEl.classList.add("animating", "snap-back");
    cardEl.style.transform = "translate(0px, 0px) scale(1) rotate(0deg)";

    setTimeout(() => {
      cardEl.classList.remove("dragging", "animating", "snap-back");
      cardEl.style.transform = "";
      cardEl.style.zIndex = "";
    }, 280);
  }

  resetCardTransform(cardEl) {
    cardEl.classList.remove("dragging");
    cardEl.style.transform = "";
    cardEl.style.zIndex = "";
  }

  animateFlyIntoCategory(cardEl, categoryEl, callback) {
    cardEl.classList.add("animating");
    const cardRect = cardEl.getBoundingClientRect();
    const catRect = categoryEl.getBoundingClientRect();

    const targetCenterX = catRect.left + catRect.width / 2;
    const targetCenterY = catRect.top + catRect.height / 2;
    const currentCenterX = cardRect.left + cardRect.width / 2;
    const currentCenterY = cardRect.top + cardRect.height / 2;

    const deltaX = targetCenterX - currentCenterX;
    const deltaY = targetCenterY - currentCenterY;

    cardEl.style.transition = "transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.28s ease";
    cardEl.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.25) rotate(10deg)`;
    cardEl.style.opacity = "0";

    setTimeout(() => {
      if (callback) callback();
    }, 320);
  }

  animateShakeWrong(cardEl, callback) {
    cardEl.classList.add("animating", "shake-wrong");
    setTimeout(() => {
      cardEl.classList.remove("shake-wrong", "dragging", "animating");
      cardEl.style.transform = "";
      cardEl.style.zIndex = "";
      if (callback) callback();
    }, 450);
  }
}

/**
 * SORT IT! — Core Game State & Logic Engine
 */




class GameEngine {
  constructor() {
    this.currentGrade = "grade7";
    this.currentLevelIndex = 0;
    this.activeLevelData = null;
    
    this.deck = [];
    this.currentCardIndex = 0;
    this.activeCard = null;
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.totalAttempts = 0;
    this.cardStartTime = 0;
    this.levelStartTime = 0;
    this.isLevelActive = false;
    this.isPaused = false;

    this.timeLimit = null;
    this.timeRemaining = 0;
    this.timerInterval = null;

    this.progress = this.loadProgress();
    this.listeners = {};
  }

  on(event, callback) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
  }

  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(cb => cb(data));
    }
  }

  loadProgress() {
    try {
      const saved = localStorage.getItem("sortit_game_progress_v1");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Could not load progress:", e);
    }
    return {
      grade7: { unlockedLevel: 0, levels: {} },
      grade8: { unlockedLevel: 0, levels: {} }
    };
  }

  saveProgress() {
    try {
      localStorage.setItem("sortit_game_progress_v1", JSON.stringify(this.progress));
    } catch (e) {
      console.warn("Could not save progress:", e);
    }
  }

  getLevelProgress(gradeKey, levelIndex) {
    const g = this.progress[gradeKey];
    if (!g) return { unlocked: levelIndex === 0, stars: 0, bestScore: 0, completed: false };
    const levelRecord = g.levels[levelIndex];
    return {
      unlocked: levelIndex <= g.unlockedLevel,
      stars: levelRecord ? levelRecord.stars : 0,
      bestScore: levelRecord ? levelRecord.score : 0,
      completed: !!(levelRecord && levelRecord.completed)
    };
  }

  setGrade(gradeKey) {
    if (!GAME_DATA[gradeKey]) return;
    this.currentGrade = gradeKey;
    this.emit("gradeChange", {
      gradeKey,
      gradeInfo: GAME_DATA[gradeKey]
    });
  }

  getGradeInfo() {
    return GAME_DATA[this.currentGrade];
  }

  startLevel(levelIndex) {
    const gradeData = GAME_DATA[this.currentGrade];
    if (!gradeData || !gradeData.levels[levelIndex]) return;

    this.currentLevelIndex = levelIndex;
    this.activeLevelData = gradeData.levels[levelIndex];

    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.totalAttempts = 0;
    this.currentCardIndex = 0;
    this.isLevelActive = true;
    this.isPaused = false;
    this.levelStartTime = Date.now();

    this.prepareDeck();

    this.stopTimer();
    this.timeLimit = this.activeLevelData.timeLimit;
    if (this.timeLimit) {
      this.timeRemaining = this.timeLimit;
      this.startTimer();
    }

    this.emit("levelStart", {
      level: this.activeLevelData,
      gradeKey: this.currentGrade,
      totalCards: this.deck.length
    });

    this.serveNextCard();
  }

  prepareDeck() {
    const {id, deck, cardsTarget} = this.activeLevelData;
    this.deck = drawFresh('sort-'+id,deck,c=>c.item.toLowerCase(),cardsTarget || deck.length);
  }


  serveNextCard() {
    if (this.currentCardIndex >= this.deck.length) {
      this.completeLevel();
      return;
    }

    this.activeCard = this.deck[this.currentCardIndex];
    this.cardStartTime = Date.now();

    this.emit("cardServed", {
      card: this.activeCard,
      cardIndex: this.currentCardIndex,
      totalCards: this.deck.length
    });
  }

  processDrop(targetCategoryId) {
    if (!this.isLevelActive || !this.activeCard) return { isCorrect: false };

    this.totalAttempts++;
    const isCorrect = this.activeCard.category === targetCategoryId;
    const timeTaken = (Date.now() - this.cardStartTime) / 1000;

    if (isCorrect) {
      this.correctCount++;
      this.combo++;
      if (this.combo > this.maxCombo) {
        this.maxCombo = this.combo;
      }

      let pointsEarned = 100;
      let isFast = false;

      if (timeTaken < 2.5) {
        pointsEarned += 50;
        isFast = true;
      }

      const comboBonus = Math.min((this.combo - 1) * 25, 200);
      pointsEarned += comboBonus;

      this.score += pointsEarned;

      this.emit("cardSuccess", {
        card: this.activeCard,
        pointsEarned,
        isFast,
        combo: this.combo,
        totalScore: this.score,
        accuracy: Math.round((this.correctCount / this.totalAttempts) * 100)
      });

      this.currentCardIndex++;
      return { isCorrect: true, pointsEarned, combo: this.combo, isFast };
    } else {
      const prevCombo = this.combo;
      this.combo = 0;

      this.emit("cardFail", {
        card: this.activeCard,
        targetCategoryId,
        correctCategory: this.activeCard.category,
        lostCombo: prevCombo > 2
      });

      return { isCorrect: false };
    }
  }

  startTimer() {
    this.stopTimer();
    this.emit("timerTick", {
      timeRemaining: this.timeRemaining,
      timeLimit: this.timeLimit,
      percent: 100
    });

    this.timerInterval = setInterval(() => {
      if (this.isPaused || !this.isLevelActive) return;

      this.timeRemaining--;
      const percent = Math.max(0, (this.timeRemaining / this.timeLimit) * 100);

      this.emit("timerTick", {
        timeRemaining: this.timeRemaining,
        timeLimit: this.timeLimit,
        percent
      });

      if (this.timeRemaining <= 5 && this.timeRemaining > 0) {
        soundEngine.playTick(true);
      } else if (this.timeRemaining <= 10 && this.timeRemaining > 5) {
        soundEngine.playTick(false);
      }

      if (this.timeRemaining <= 0) {
        this.stopTimer();
        this.completeLevel(true);
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  completeLevel(isTimeOut = false) {
    this.isLevelActive = false;
    this.stopTimer();

    const timeSpent = Math.round((Date.now() - this.levelStartTime) / 1000);
    const accuracy = this.totalAttempts > 0 ? Math.round((this.correctCount / this.totalAttempts) * 100) : 0;

    let stars = 1;
    if (accuracy >= 85 && (this.maxCombo >= 4 || this.correctCount >= 8)) {
      stars = 3;
    } else if (accuracy >= 70 || this.correctCount >= 6) {
      stars = 2;
    }

    const gradeProg = this.progress[this.currentGrade];
    const prevRecord = gradeProg.levels[this.currentLevelIndex] || { score: 0, stars: 0 };

    gradeProg.levels[this.currentLevelIndex] = {
      completed: true,
      score: Math.max(prevRecord.score, this.score),
      stars: Math.max(prevRecord.stars, stars),
      accuracy: Math.max(prevRecord.accuracy || 0, accuracy)
    };

    const totalLevelsInGrade = GAME_DATA[this.currentGrade].levels.length;
    const isNextUnlocked = this.currentLevelIndex + 1 < totalLevelsInGrade;
    if (isNextUnlocked && gradeProg.unlockedLevel <= this.currentLevelIndex) {
      gradeProg.unlockedLevel = this.currentLevelIndex + 1;
    }

    this.saveProgress();

    const isGradeCompleted = this.currentLevelIndex === totalLevelsInGrade - 1 && stars >= 1;

    const summary = {
      gradeKey: this.currentGrade,
      levelIndex: this.currentLevelIndex,
      levelData: this.activeLevelData,
      score: this.score,
      maxCombo: this.maxCombo,
      accuracy,
      correctCount: this.correctCount,
      totalAttempts: this.totalAttempts,
      timeSpent,
      stars,
      hasNextLevel: isNextUnlocked,
      isGradeCompleted,
      isTimeOut
    };

    this.emit("levelComplete", summary);
  }

  getGradeCompletionStats(gradeKey) {
    const gradeData = GAME_DATA[gradeKey];
    const prog = this.progress[gradeKey];
    if (!gradeData || !prog) return null;

    let totalScore = 0;
    let totalStars = 0;
    let totalAccuracySum = 0;
    let levelsCount = gradeData.levels.length;
    let completedLevelsCount = 0;

    for (let i = 0; i < levelsCount; i++) {
      const rec = prog.levels[i];
      if (rec && rec.completed) {
        completedLevelsCount++;
        totalScore += rec.score;
        totalStars += rec.stars;
        totalAccuracySum += rec.accuracy || 80;
      }
    }

    return {
      gradeTitle: gradeData.title,
      gradeBadge: gradeData.badge,
      totalScore,
      totalStars,
      maxStars: levelsCount * 3,
      avgAccuracy: completedLevelsCount > 0 ? Math.round(totalAccuracySum / completedLevelsCount) : 0,
      completedLevelsCount,
      totalLevelsCount: levelsCount
    };
  }
}

/**
 * SORT IT! — Main Application Controller
 */







class App {
  constructor() {
    this.game = new GameEngine();
    this.fx = new FXEngine(document.getElementById("fxCanvas"));
    this.dragEngine = null;

    this.currentScreen = "startScreen";
    this.activeCardEl = null;

    this.initElements();
    this.initEventListeners();
    this.initGameListeners();
    this.updateSoundUI();
  }

  initElements() {
    this.screens = {
      startScreen: document.getElementById("startScreen"),
      mapScreen: document.getElementById("mapScreen"),
      gameScreen: document.getElementById("gameScreen")
    };

    this.modals = {
      tutorial: document.getElementById("tutorialModal"),
      levelResult: document.getElementById("levelResultModal"),
      gradeComplete: document.getElementById("gradeCompleteModal")
    };

    this.btnSelectGrade7 = document.getElementById("btnSelectGrade7");
    this.btnSelectGrade8 = document.getElementById("btnSelectGrade8");
    this.btnToggleSound = document.getElementById("btnToggleSound");
    this.soundIcon = document.getElementById("soundIcon");
    this.soundLabel = document.getElementById("soundLabel");
    this.btnHowToPlay = document.getElementById("btnHowToPlay");
    this.btnCloseTutorial = document.getElementById("btnCloseTutorial");

    this.btnBackToGrades = document.getElementById("btnBackToGrades");
    this.mapGradeTitle = document.getElementById("mapGradeTitle");
    this.mapGradeSubtitle = document.getElementById("mapGradeSubtitle");
    this.mapStarsCount = document.getElementById("mapStarsCount");
    this.levelsGridContainer = document.getElementById("levelsGridContainer");

    this.btnPauseGame = document.getElementById("btnPauseGame");
    this.btnInGameSound = document.getElementById("btnInGameSound");
    this.hudGradePill = document.getElementById("hudGradePill");
    this.hudLevelTitle = document.getElementById("hudLevelTitle");
    this.hudScore = document.getElementById("hudScore");
    this.hudComboBadge = document.getElementById("hudComboBadge");
    this.hudComboText = document.getElementById("hudComboText");
    this.hudTimerBadge = document.getElementById("hudTimerBadge");
    this.hudTimerVal = document.getElementById("hudTimerVal");
    this.deckProgressText = document.getElementById("deckProgressText");
    this.cardDeckStack = document.getElementById("cardDeckStack");
    this.categoriesDock = document.getElementById("categoriesDock");

    this.resIcon = document.getElementById("resIcon");
    this.resTitle = document.getElementById("resTitle");
    this.resSubtitle = document.getElementById("resSubtitle");
    this.resStarsRow = document.getElementById("resStarsRow");
    this.resScore = document.getElementById("resScore");
    this.resCombo = document.getElementById("resCombo");
    this.resAccuracy = document.getElementById("resAccuracy");
    this.btnRetryLevel = document.getElementById("btnRetryLevel");
    this.btnMapFromModal = document.getElementById("btnMapFromModal");
    this.btnNextLevel = document.getElementById("btnNextLevel");

    this.gradeTotalScore = document.getElementById("gradeTotalScore");
    this.gradeStarsEarned = document.getElementById("gradeStarsEarned");
    this.gradeAvgAccuracy = document.getElementById("gradeAvgAccuracy");
    this.btnReplayGrade = document.getElementById("btnReplayGrade");
    this.btnSwitchGrade = document.getElementById("btnSwitchGrade");
  }

  showScreen(screenId) {
    Object.values(this.screens).forEach(screen => screen.classList.remove("active"));
    if (this.screens[screenId]) {
      this.screens[screenId].classList.add("active");
      this.currentScreen = screenId;
    }
  }

  showModal(modalId) {
    if (this.modals[modalId]) {
      this.modals[modalId].classList.add("active");
    }
  }

  hideModals() {
    Object.values(this.modals).forEach(m => m.classList.remove("active"));
  }

  updateSoundUI() {
    const isMuted = !soundEngine.isSoundOn();
    if (this.soundIcon) this.soundIcon.textContent = isMuted ? "🔇" : "🔊";
    if (this.soundLabel) this.soundLabel.textContent = isMuted ? "Sound OFF" : "Sound ON";
    if (this.btnInGameSound) this.btnInGameSound.textContent = isMuted ? "🔇" : "🔊";
  }

  initEventListeners() {
    this.btnToggleSound.addEventListener("click", () => {
      soundEngine.toggleSound();
      this.updateSoundUI();
    });

    this.btnInGameSound.addEventListener("click", () => {
      soundEngine.toggleSound();
      this.updateSoundUI();
    });

    this.btnHowToPlay.addEventListener("click", () => {
      soundEngine.playClick();
      this.showModal("tutorial");
    });

    this.btnCloseTutorial.addEventListener("click", () => {
      soundEngine.playClick();
      this.hideModals();
    });

    this.btnSelectGrade7.addEventListener("click", () => {
      soundEngine.playClick();
      this.openGradeMap("grade7");
    });

    this.btnSelectGrade8.addEventListener("click", () => {
      soundEngine.playClick();
      this.openGradeMap("grade8");
    });

    this.btnBackToGrades.addEventListener("click", () => {
      soundEngine.playClick();
      this.showScreen("startScreen");
    });

    this.btnPauseGame.addEventListener("click", () => {
      soundEngine.playClick();
      this.game.stopTimer();
      this.openGradeMap(this.game.currentGrade);
    });

    this.btnRetryLevel.addEventListener("click", () => {
      soundEngine.playClick();
      this.hideModals();
      this.game.startLevel(this.game.currentLevelIndex);
    });

    this.btnMapFromModal.addEventListener("click", () => {
      soundEngine.playClick();
      this.hideModals();
      this.openGradeMap(this.game.currentGrade);
    });

    this.btnNextLevel.addEventListener("click", () => {
      soundEngine.playClick();
      this.hideModals();
      if (this.game.currentLevelIndex + 1 < GAME_DATA[this.game.currentGrade].levels.length) {
        this.game.startLevel(this.game.currentLevelIndex + 1);
      } else {
        this.openGradeMap(this.game.currentGrade);
      }
    });

    this.btnReplayGrade.addEventListener("click", () => {
      soundEngine.playClick();
      this.hideModals();
      this.game.startLevel(0);
    });

    this.btnSwitchGrade.addEventListener("click", () => {
      soundEngine.playClick();
      this.hideModals();
      this.showScreen("startScreen");
    });
  }

  openGradeMap(gradeKey) {
    this.game.setGrade(gradeKey);
    const gradeData = GAME_DATA[gradeKey];

    this.mapGradeTitle.textContent = `${gradeData.badge} Levels`;
    this.mapGradeSubtitle.textContent = gradeData.subtitle;

    this.levelsGridContainer.innerHTML = "";
    let totalStars = 0;
    const maxPossibleStars = gradeData.levels.length * 3;

    gradeData.levels.forEach((level, idx) => {
      const prog = this.game.getLevelProgress(gradeKey, idx);
      totalStars += prog.stars;

      const card = document.createElement("div");
      card.className = `level-card glass-card ${prog.unlocked ? "unlocked" : "locked"}`;
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", prog.unlocked ? "0" : "-1");

      const starsHtml = prog.unlocked
        ? (prog.stars > 0 ? "⭐".repeat(prog.stars) + "☆".repeat(3 - prog.stars) : "☆☆☆")
        : "🔒";

      card.innerHTML = `
        <div class="level-card-top">
          <span class="level-badge-num" style="color: ${gradeKey === 'grade7' ? 'var(--grade7-accent)' : 'var(--grade8-accent)'}">
            Stage ${level.number}
          </span>
          <div class="level-stars-row">${starsHtml}</div>
        </div>
        <h3 class="level-title-text">${level.title}</h3>
        <p class="level-desc-text">${level.description}</p>
        <div class="level-card-bottom">
          <span>${level.categories.length} Categories</span>
          <span>${level.timeLimit ? `⏱️ ${level.timeLimit}s` : '🧘 Relaxed'}</span>
        </div>
      `;

      if (prog.unlocked) {
        card.addEventListener("click", () => {
          soundEngine.playClick();
          this.game.startLevel(idx);
        });
      }

      this.levelsGridContainer.appendChild(card);
    });

    this.mapStarsCount.textContent = `${totalStars} / ${maxPossibleStars} Stars`;
    this.showScreen("mapScreen");
  }

  initGameListeners() {
    this.game.on("levelStart", ({ level, gradeKey, totalCards }) => {
      this.setupGameUI(level, gradeKey, totalCards);
      this.showScreen("gameScreen");
    });

    this.game.on("cardServed", ({ card, cardIndex, totalCards }) => {
      this.renderActiveCard(card, cardIndex, totalCards);
    });

    this.game.on("cardSuccess", ({ pointsEarned, isFast, combo, totalScore }) => {
      this.hudScore.textContent = totalScore.toLocaleString();

      if (combo >= 2) {
        this.hudComboBadge.classList.add("active");
        this.hudComboText.textContent = `COMBO x${combo}`;
      } else {
        this.hudComboBadge.classList.remove("active");
      }
    });

    this.game.on("cardFail", ({ lostCombo }) => {
      this.hudComboBadge.classList.remove("active");
    });

    this.game.on("timerTick", ({ timeRemaining }) => {
      if (this.hudTimerBadge) {
        this.hudTimerBadge.style.display = "inline-flex";
        this.hudTimerVal.textContent = `${timeRemaining}s`;
        if (timeRemaining <= 10) {
          this.hudTimerBadge.classList.add("urgent");
        } else {
          this.hudTimerBadge.classList.remove("urgent");
        }
      }
    });

    this.game.on("levelComplete", (summary) => {
      this.handleLevelCompletion(summary);
    });
  }

  setupGameUI(level, gradeKey, totalCards) {
    const isGrade7 = gradeKey === "grade7";
    this.hudGradePill.className = `hud-pill ${isGrade7 ? "pill-grade7" : "pill-grade8"}`;
    this.hudGradePill.textContent = isGrade7 ? "🟢 G7" : "🔵 G8";
    this.hudLevelTitle.textContent = `Stage ${level.number}: ${level.title}`;
    this.hudScore.textContent = "0";
    this.hudComboBadge.classList.remove("active");

    if (level.timeLimit) {
      this.hudTimerBadge.style.display = "inline-flex";
      this.hudTimerBadge.classList.remove("urgent");
      this.hudTimerVal.textContent = `${level.timeLimit}s`;
    } else {
      this.hudTimerBadge.style.display = "none";
    }

    this.categoriesDock.innerHTML = "";
    level.categories.forEach(cat => {
      const bin = document.createElement("div");
      bin.className = "category-bin glass-card";
      bin.dataset.categoryId = cat.id;
      bin.style.borderColor = cat.border || "rgba(255, 255, 255, 0.2)";
      bin.style.background = cat.bg || "rgba(22, 30, 49, 0.75)";

      bin.innerHTML = `
        <span class="bin-icon">${cat.icon}</span>
        <span class="bin-name" style="color: ${cat.color || '#fff'}">${cat.name}</span>
        <span class="bin-drop-hint">Drop here</span>
      `;

      bin.addEventListener("click", () => {
        if (this.dragEngine) {
          this.dragEngine.handleCategoryClick(bin);
        }
      });

      this.categoriesDock.appendChild(bin);
    });

    this.dragEngine = new DragEngine({
      cardContainer: this.cardDeckStack,
      getCategories: () => Array.from(document.querySelectorAll(".category-bin")),
      onCardSelect: () => soundEngine.playPickup(),
      onDropAttempt: (attemptData) => this.handleDropAttempt(attemptData)
    });
  }

  renderActiveCard(card, cardIndex, totalCards) {
    this.deckProgressText.textContent = `${cardIndex + 1} / ${totalCards}`;
    this.cardDeckStack.innerHTML = "";

    const cardEl = document.createElement("div");
    cardEl.className = "sort-card";
    cardEl.setAttribute("tabindex", "0");
    cardEl.setAttribute("aria-label", `Sort item: ${card.item}`);

    cardEl.innerHTML = `
      ${card.icon ? `<span class="card-item-icon">${card.icon}</span>` : ""}
      <div class="card-item-text">${card.item}</div>
      <div class="card-instruction-hint">Drag into matching category</div>
    `;

    this.cardDeckStack.appendChild(cardEl);
    this.activeCardEl = cardEl;

    this.dragEngine.attachCard(cardEl);
  }

  handleDropAttempt({ cardEl, categoryId, categoryEl, targetRect, cardRect }) {
    const result = this.game.processDrop(categoryId);
    const dropCenterX = targetRect.left + targetRect.width / 2;
    const dropCenterY = targetRect.top + targetRect.height / 2;

    if (result.isCorrect) {
      soundEngine.playDropSuccess(result.combo);
      if (result.combo === 3 || result.combo === 5 || result.combo === 10) {
        soundEngine.playComboAlert(result.combo);
        soundEngine.speakFeedback("combo");
      }

      const catColor = categoryEl.style.borderColor || "#00CEC9";
      this.fx.burstCorrect(dropCenterX, dropCenterY, catColor);

      if (result.combo >= 2) {
        this.fx.burstCombo(dropCenterX, dropCenterY, result.combo);
      }

      const toastText = result.isFast ? `+${result.pointsEarned} FAST! ⚡` : `+${result.pointsEarned}`;
      this.fx.spawnFloatingText(toastText, dropCenterX, dropCenterY - 40, "#55EFC4", result.isFast);

      this.dragEngine.animateFlyIntoCategory(cardEl, categoryEl, () => {
        this.game.serveNextCard();
      });

    } else {
      soundEngine.playDropFail();
      this.fx.spawnFloatingText("Try Again ❌", dropCenterX, dropCenterY - 20, "#FF7675");

      this.dragEngine.animateShakeWrong(cardEl, () => {});
    }
  }

  handleLevelCompletion(summary) {
    soundEngine.playLevelComplete();
    this.fx.triggerConfetti();

    if (summary.isGradeCompleted) {
      const gradeStats = this.game.getGradeCompletionStats(summary.gradeKey);
      this.gradeTotalScore.textContent = gradeStats.totalScore.toLocaleString();
      this.gradeStarsEarned.textContent = `${gradeStats.totalStars} / ${gradeStats.maxStars}`;
      this.gradeAvgAccuracy.textContent = `${gradeStats.avgAccuracy}%`;
      this.showModal("gradeComplete");
      return;
    }

    this.resScore.textContent = summary.score.toLocaleString();
    this.resCombo.textContent = `x${summary.maxCombo}`;
    this.resAccuracy.textContent = `${summary.accuracy}%`;

    const starsHtml = "⭐".repeat(summary.stars) + "☆".repeat(3 - summary.stars);
    this.resStarsRow.textContent = starsHtml;

    if (summary.stars === 3) {
      this.resIcon.textContent = "🏆";
      this.resTitle.textContent = "PERFECT SORTING!";
      this.resSubtitle.textContent = "Flawless accuracy and swift sorting!";
    } else if (summary.stars === 2) {
      this.resIcon.textContent = "🎉";
      this.resTitle.textContent = "GREAT WORK!";
      this.resSubtitle.textContent = "Solid vocabulary and context sorting!";
    } else {
      this.resIcon.textContent = "👍";
      this.resTitle.textContent = "LEVEL CLEARED!";
      this.resSubtitle.textContent = "Keep practicing to earn 3 full stars!";
    }

    this.btnNextLevel.style.display = summary.hasNextLevel ? "flex" : "none";
    this.showModal("levelResult");
  }
}

window.addEventListener("load", () => {
  window.sortItApp = new App();
});

})();