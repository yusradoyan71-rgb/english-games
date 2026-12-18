/**
 * English Taboo — Game Script
 * Complete client-side game engine with authentic curriculum cards & procedural Web Audio
 */

// Authentic cards extracted from teacher materials
const TABOO_DECK = [
  { word: "BEACH", taboo: ["sea", "sand", "swim", "summer"] },
  { word: "TEACHER", taboo: ["school", "student", "lesson", "class"] },
  { word: "HAMBURGER", taboo: ["food", "meat", "bread", "restaurant"] },
  { word: "ELEPHANT", taboo: ["animal", "big", "Africa", "trunk"] },
  { word: "DOCTOR", taboo: ["hospital", "sick", "medicine", "nurse"] },
  { word: "MOBILE PHONE", taboo: ["call", "message", "internet", "screen"] },
  { word: "BIRTHDAY", taboo: ["cake", "present", "party", "age"] },
  { word: "AIRPLANE", taboo: ["fly", "airport", "sky", "travel"] },
  { word: "LIBRARY", taboo: ["book", "read", "school", "quiet"] },
  { word: "POLICE OFFICER", taboo: ["police", "crime", "uniform", "arrest"] },
  { word: "PIZZA", taboo: ["cheese", "Italian", "food", "tomato"] },
  { word: "RAIN", taboo: ["water", "weather", "umbrella", "wet"] },
  { word: "MOUNTAIN", taboo: ["high", "climb", "snow", "hill"] },
  { word: "CINEMA", taboo: ["movie", "film", "watch", "popcorn"] },
  { word: "SCHOOL BUS", taboo: ["school", "bus", "student", "drive"] },
  { word: "GUITAR", taboo: ["music", "instrument", "play", "strings"] },
  { word: "SUPERMARKET", taboo: ["food", "shop", "buy", "shopping"] },
  { word: "DOOR", taboo: ["open", "close", "room", "house"] },
  { word: "SLEEP", taboo: ["bed", "night", "tired", "dream"] },
  { word: "SUMMER", taboo: ["hot", "holiday", "sun", "beach"] },
  { word: "FOOTBALL", taboo: ["ball", "player", "goal", "sport"] },
  { word: "BREAKFAST", taboo: ["morning", "eat", "egg", "bread"] },
  { word: "ZOO", taboo: ["animals", "lion", "cage", "park"] },
  { word: "CAMERA", taboo: ["photo", "picture", "take", "phone"] },
  { word: "HOMEWORK", taboo: ["school", "teacher", "study", "exercise"] },
  { word: "COLD", taboo: ["winter", "snow", "weather", "ice"] },
  { word: "BASKETBALL", taboo: ["ball", "sport", "hoop", "player"] },
  { word: "RESTAURANT", taboo: ["food", "eat", "waiter", "menu"] },
  { word: "VACATION", taboo: ["holiday", "travel", "hotel", "summer"] },
  { word: "DOG", taboo: ["animal", "pet", "bark", "tail"] },
  { word: "CHOCOLATE", taboo: ["sweet", "candy", "brown", "eat"] },
  { word: "CAR", taboo: ["drive", "road", "vehicle", "wheel"] },
  { word: "TELEVISION", taboo: ["watch", "screen", "program", "remote"] },
  { word: "TELEPHONE", taboo: ["call", "speak", "number", "mobile"] },
  { word: "BEDROOM", taboo: ["sleep", "bed", "room", "house"] },
  { word: "SUN", taboo: ["hot", "sky", "yellow", "light"] },
  { word: "WINTER", taboo: ["cold", "snow", "season", "December"] },
  { word: "BICYCLE", taboo: ["ride", "wheel", "helmet", "bike"] },
  { word: "KITCHEN", taboo: ["cook", "food", "house", "room"] },
  { word: "PARK", taboo: ["trees", "children", "play", "outside"] },
  { word: "CAT", taboo: ["animal", "pet", "meow", "mouse"] },
  { word: "ICE CREAM", taboo: ["cold", "sweet", "summer", "dessert"] },
  { word: "BOOKSTORE", taboo: ["book", "buy", "read", "shop"] },
  { word: "BUS", taboo: ["travel", "driver", "passengers", "road"] },
  { word: "MUSIC", taboo: ["song", "listen", "singer", "sound"] },
  { word: "RAINBOW", taboo: ["colors", "sky", "rain", "seven"] },
  { word: "GHOST", taboo: ["scary", "dead", "spirit", "Halloween"] },
  { word: "CASTLE", taboo: ["king", "queen", "old", "building"] },
  { word: "PILOT", taboo: ["airplane", "fly", "airport", "person"] },
  { word: "FIRE", taboo: ["hot", "burn", "smoke", "red"] },
  { word: "CAMEL", taboo: ["desert", "animal", "hump", "sand"] },
  { word: "JACKET", taboo: ["clothes", "wear", "cold", "coat"] },
  { word: "SCHOOLBAG", taboo: ["school", "books", "carry", "student"] },
  { word: "MIRROR", taboo: ["look", "face", "see", "glass"] },
  { word: "TEETH", taboo: ["mouth", "dentist", "brush", "white"] },
  { word: "BREAK", taboo: ["rest", "school", "time", "lunch"] },
  { word: "MORNING", taboo: ["wake up", "breakfast", "early", "day"] },
  { word: "THUNDER", taboo: ["storm", "sound", "rain", "lightning"] },
  { word: "ISLAND", taboo: ["sea", "land", "ocean", "beach"] },
  { word: "BIRTHDAY CANDLE", taboo: ["cake", "fire", "present", "party"] },
  { word: "DINOSAUR", taboo: ["extinct", "animal", "T-Rex", "old"] },
  { word: "ASTRONAUT", taboo: ["space", "moon", "rocket", "NASA"] },
  { word: "ROBOT", taboo: ["machine", "computer", "metal", "future"] },
  { word: "PRINCESS", taboo: ["king", "queen", "castle", "girl"] },
  { word: "PIRATE", taboo: ["ship", "sea", "treasure", "sword"] },
  { word: "DETECTIVE", taboo: ["crime", "police", "mystery", "find"] },
  { word: "WIZARD", taboo: ["magic", "spell", "Harry Potter", "witch"] },
  { word: "MERMAID", taboo: ["sea", "fish", "girl", "tail"] },
  { word: "SUPERHERO", taboo: ["power", "hero", "cape", "save"] },
  { word: "TREASURE", taboo: ["gold", "money", "pirate", "find"] },
  { word: "VOLCANO", taboo: ["mountain", "lava", "hot", "eruption"] },
  { word: "DESERT", taboo: ["sand", "hot", "camel", "dry"] },
  { word: "FOREST", taboo: ["trees", "animals", "green", "woods"] },
  { word: "WATERFALL", taboo: ["water", "river", "fall", "mountain"] },
  { word: "BRIDGE", taboo: ["river", "road", "cross", "over"] },
  { word: "ELEVATOR", taboo: ["building", "up", "down", "stairs"] },
  { word: "BALLOON", taboo: ["air", "party", "fly", "birthday"] },
  { word: "UMBRELLA", taboo: ["rain", "wet", "weather", "hold"] },
  { word: "SUNGLASSES", taboo: ["eyes", "sun", "wear", "summer"] },
  { word: "TOOTHBRUSH", taboo: ["teeth", "bathroom", "brush", "toothpaste"] },
  { word: "PILLOW", taboo: ["bed", "sleep", "head", "soft"] },
  { word: "BLANKET", taboo: ["bed", "warm", "sleep", "cover"] },
  { word: "FRIDGE", taboo: ["kitchen", "cold", "food", "refrigerator"] },
  { word: "MICROWAVE", taboo: ["kitchen", "heat", "food", "oven"] },
  { word: "KEY", taboo: ["door", "lock", "open", "house"] },
  { word: "WALLET", taboo: ["money", "pocket", "cards", "carry"] },
  { word: "BACKPACK", taboo: ["bag", "school", "books", "carry"] },
  { word: "MAP", taboo: ["country", "place", "directions", "find"] },
  { word: "TICKET", taboo: ["bus", "cinema", "price", "travel"] },

  // --- GRADE 7 UNIT 1: LIFE ONLINE CARDS ---
  { word: "ALGORITHM", taboo: ["computer", "code", "feed", "recommend"], unit: "g7_life_online" },
  { word: "PRIVACY", taboo: ["secret", "password", "personal", "safe"], unit: "g7_life_online" },
  { word: "SCREEN TIME", taboo: ["phone", "hours", "limit", "day"], unit: "g7_life_online" },
  { word: "FOLLOW", taboo: ["account", "friend", "social", "subscribe"], unit: "g7_life_online" },
  { word: "STREAM", taboo: ["live", "watch", "video", "internet"], unit: "g7_life_online" },
  { word: "UPLOAD", taboo: ["photo", "send", "internet", "cloud"], unit: "g7_life_online" },
  { word: "DOWNLOAD", taboo: ["save", "file", "computer", "get"], unit: "g7_life_online" },
  { word: "SCROLL", taboo: ["down", "screen", "finger", "feed"], unit: "g7_life_online" },
  { word: "SWIPE", taboo: ["touch", "screen", "left", "right"], unit: "g7_life_online" },
  { word: "NAVIGATION", taboo: ["map", "GPS", "direction", "route"], unit: "g7_life_online" },
  { word: "PRODUCTIVITY", taboo: ["work", "calendar", "task", "organize"], unit: "g7_life_online" },
  { word: "ECHO CHAMBER", taboo: ["same", "opinion", "agree", "bubble"], unit: "g7_life_online" },
  { word: "DIGITAL IDENTITY", taboo: ["profile", "online", "person", "real"], unit: "g7_life_online" },
  { word: "NOTIFICATION", taboo: ["sound", "message", "alert", "phone"], unit: "g7_life_online" },
  { word: "HASHTAG", taboo: ["symbol", "trend", "search", "post"], unit: "g7_life_online" },
  { word: "STATIVE VERB", taboo: ["action", "ing", "like", "know"], unit: "g7_life_online" },
  { word: "GERUND", taboo: ["verb", "ing", "noun", "enjoy"], unit: "g7_life_online" },
  { word: "INFINITIVE", taboo: ["to", "verb", "base", "decide"], unit: "g7_life_online" },
  { word: "FITNESS APP", taboo: ["health", "steps", "exercise", "walk"], unit: "g7_life_online" },
  { word: "MOBILE BANKING", taboo: ["money", "account", "pay", "card"], unit: "g7_life_online" },
  { word: "PHOTOGRAPHY", taboo: ["picture", "camera", "filter", "photo"], unit: "g7_life_online" },
  { word: "BROWSE", taboo: ["web", "look", "search", "page"], unit: "g7_life_online" },
  { word: "LOG ON", taboo: ["enter", "password", "username", "account"], unit: "g7_life_online" },
  { word: "TREND", taboo: ["popular", "viral", "now", "everyone"], unit: "g7_life_online" },
  { word: "DIGITAL DETOX", taboo: ["break", "no phone", "off", "healthy"], unit: "g7_life_online" }
];
TABOO_DECK.forEach((card,i) => {
  card.level = i < 47 ? 1 : i < 89 ? 2 : 3;
  if (card.unit && ['FOLLOW','STREAM','UPLOAD','DOWNLOAD','SWIPE','SCROLL','BROWSE','LOG ON','TREND','HASHTAG'].includes(card.word)) card.level = 2;
});
TABOO_DECK.push(...[
  {
    "word": "MOUSE",
    "level": 1,
    "taboo": [
      "click",
      "hand",
      "animal"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "SCREEN",
    "level": 1,
    "taboo": [
      "see",
      "monitor",
      "picture"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "EMAIL",
    "level": 1,
    "taboo": [
      "send",
      "letter",
      "message"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "VIDEO",
    "level": 1,
    "taboo": [
      "watch",
      "film",
      "play"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "GAME",
    "level": 1,
    "taboo": [
      "fun",
      "win",
      "play"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "PHOTO",
    "level": 1,
    "taboo": [
      "picture",
      "take",
      "camera"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "KEYBOARD",
    "level": 1,
    "taboo": [
      "letter",
      "type",
      "computer"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "TABLET",
    "level": 1,
    "taboo": [
      "screen",
      "touch",
      "phone"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "LAPTOP",
    "level": 1,
    "taboo": [
      "computer",
      "carry",
      "screen"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "INTERNET",
    "level": 1,
    "taboo": [
      "online",
      "web",
      "connection"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "APPLE",
    "level": 1,
    "taboo": [
      "fruit",
      "red",
      "tree"
    ],
    "fresh": true
  },
  {
    "word": "BUS STOP",
    "level": 1,
    "taboo": [
      "wait",
      "transport",
      "road"
    ],
    "fresh": true
  },
  {
    "word": "CLOCK",
    "level": 1,
    "taboo": [
      "time",
      "wall",
      "hour"
    ],
    "fresh": true
  },
  {
    "word": "SHOE",
    "level": 1,
    "taboo": [
      "foot",
      "wear",
      "walk"
    ],
    "fresh": true
  },
  {
    "word": "MILK",
    "level": 1,
    "taboo": [
      "drink",
      "cow",
      "white"
    ],
    "fresh": true
  },
  {
    "word": "CHAIR",
    "level": 1,
    "taboo": [
      "sit",
      "table",
      "legs"
    ],
    "fresh": true
  },
  {
    "word": "BREAD",
    "level": 1,
    "taboo": [
      "eat",
      "bakery",
      "sandwich"
    ],
    "fresh": true
  },
  {
    "word": "FISH",
    "level": 1,
    "taboo": [
      "swim",
      "water",
      "animal"
    ],
    "fresh": true
  },
  {
    "word": "HAT",
    "level": 1,
    "taboo": [
      "head",
      "wear",
      "cap"
    ],
    "fresh": true
  },
  {
    "word": "FLOWER",
    "level": 1,
    "taboo": [
      "garden",
      "smell",
      "plant"
    ],
    "fresh": true
  },
  {
    "word": "BIRD",
    "level": 1,
    "taboo": [
      "fly",
      "wing",
      "sky"
    ],
    "fresh": true
  },
  {
    "word": "PENCIL",
    "level": 1,
    "taboo": [
      "write",
      "draw",
      "school"
    ],
    "fresh": true
  },
  {
    "word": "WINDOW",
    "level": 1,
    "taboo": [
      "glass",
      "open",
      "wall"
    ],
    "fresh": true
  },
  {
    "word": "DANCE",
    "level": 1,
    "taboo": [
      "music",
      "move",
      "party"
    ],
    "fresh": true
  },
  {
    "word": "CHEESE",
    "level": 1,
    "taboo": [
      "milk",
      "yellow",
      "pizza"
    ],
    "fresh": true
  },
  {
    "word": "HORSE",
    "level": 1,
    "taboo": [
      "ride",
      "animal",
      "farm"
    ],
    "fresh": true
  },
  {
    "word": "CAKE",
    "level": 1,
    "taboo": [
      "birthday",
      "sweet",
      "candle"
    ],
    "fresh": true
  },
  {
    "word": "ORANGE",
    "level": 1,
    "taboo": [
      "fruit",
      "juice",
      "colour"
    ],
    "fresh": true
  },
  {
    "word": "SOCK",
    "level": 1,
    "taboo": [
      "foot",
      "shoe",
      "wear"
    ],
    "fresh": true
  },
  {
    "word": "SWIM",
    "level": 1,
    "taboo": [
      "water",
      "pool",
      "sea"
    ],
    "fresh": true
  },
  {
    "word": "PASSWORD",
    "level": 2,
    "taboo": [
      "secret",
      "account",
      "login",
      "key"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "CHARGER",
    "level": 2,
    "taboo": [
      "battery",
      "phone",
      "electricity",
      "cable"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "SEARCH",
    "level": 2,
    "taboo": [
      "find",
      "internet",
      "look",
      "type"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "HEADPHONES",
    "level": 2,
    "taboo": [
      "listen",
      "music",
      "ears",
      "sound"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "PRINTER",
    "level": 2,
    "taboo": [
      "paper",
      "ink",
      "computer",
      "copy"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "WEBSITE",
    "level": 2,
    "taboo": [
      "page",
      "internet",
      "address",
      "browser"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "MESSAGE",
    "level": 2,
    "taboo": [
      "text",
      "send",
      "phone",
      "friend"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "LINK",
    "level": 2,
    "taboo": [
      "click",
      "address",
      "page",
      "web"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "COMMENT",
    "level": 2,
    "taboo": [
      "post",
      "write",
      "opinion",
      "reply"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "PROFILE",
    "level": 2,
    "taboo": [
      "account",
      "picture",
      "name",
      "user"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "TRAFFIC",
    "level": 2,
    "taboo": [
      "road",
      "car",
      "busy",
      "jam"
    ],
    "fresh": true
  },
  {
    "word": "SUITCASE",
    "level": 2,
    "taboo": [
      "travel",
      "bag",
      "clothes",
      "holiday"
    ],
    "fresh": true
  },
  {
    "word": "LIFEGUARD",
    "level": 2,
    "taboo": [
      "pool",
      "save",
      "swim",
      "beach"
    ],
    "fresh": true
  },
  {
    "word": "RECIPE",
    "level": 2,
    "taboo": [
      "cook",
      "food",
      "ingredients",
      "steps"
    ],
    "fresh": true
  },
  {
    "word": "NEIGHBOUR",
    "level": 2,
    "taboo": [
      "house",
      "next",
      "live",
      "street"
    ],
    "fresh": true
  },
  {
    "word": "DENTIST",
    "level": 2,
    "taboo": [
      "teeth",
      "mouth",
      "doctor",
      "pain"
    ],
    "fresh": true
  },
  {
    "word": "MUSEUM",
    "level": 2,
    "taboo": [
      "history",
      "old",
      "art",
      "visit"
    ],
    "fresh": true
  },
  {
    "word": "WHISPER",
    "level": 2,
    "taboo": [
      "quiet",
      "voice",
      "speak",
      "ear"
    ],
    "fresh": true
  },
  {
    "word": "STADIUM",
    "level": 2,
    "taboo": [
      "sport",
      "crowd",
      "match",
      "seats"
    ],
    "fresh": true
  },
  {
    "word": "APPOINTMENT",
    "level": 2,
    "taboo": [
      "time",
      "meet",
      "doctor",
      "date"
    ],
    "fresh": true
  },
  {
    "word": "FACTORY",
    "level": 2,
    "taboo": [
      "make",
      "workers",
      "machines",
      "products"
    ],
    "fresh": true
  },
  {
    "word": "QUEUE",
    "level": 2,
    "taboo": [
      "line",
      "wait",
      "people",
      "turn"
    ],
    "fresh": true
  },
  {
    "word": "JOURNEY",
    "level": 2,
    "taboo": [
      "travel",
      "trip",
      "long",
      "train"
    ],
    "fresh": true
  },
  {
    "word": "POCKET",
    "level": 2,
    "taboo": [
      "clothes",
      "small",
      "trousers",
      "money"
    ],
    "fresh": true
  },
  {
    "word": "SOUVENIR",
    "level": 2,
    "taboo": [
      "gift",
      "holiday",
      "remember",
      "buy"
    ],
    "fresh": true
  },
  {
    "word": "BORROW",
    "level": 2,
    "taboo": [
      "take",
      "return",
      "lend",
      "book"
    ],
    "fresh": true
  },
  {
    "word": "INVITE",
    "level": 2,
    "taboo": [
      "party",
      "ask",
      "come",
      "friend"
    ],
    "fresh": true
  },
  {
    "word": "RECYCLE",
    "level": 2,
    "taboo": [
      "waste",
      "paper",
      "plastic",
      "reuse"
    ],
    "fresh": true
  },
  {
    "word": "REFEREE",
    "level": 2,
    "taboo": [
      "match",
      "rules",
      "whistle",
      "player"
    ],
    "fresh": true
  },
  {
    "word": "CALENDAR",
    "level": 2,
    "taboo": [
      "date",
      "month",
      "year",
      "day"
    ],
    "fresh": true
  },
  {
    "word": "ATTACHMENT",
    "level": 3,
    "taboo": [
      "file",
      "email",
      "send",
      "document"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "SUBSCRIBER",
    "level": 3,
    "taboo": [
      "channel",
      "follow",
      "videos",
      "join"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "BOOKMARK",
    "level": 3,
    "taboo": [
      "save",
      "page",
      "browser",
      "favourite"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "FIREWALL",
    "level": 3,
    "taboo": [
      "security",
      "network",
      "protect",
      "computer"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "USERNAME",
    "level": 3,
    "taboo": [
      "login",
      "account",
      "name",
      "password"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "CYBERBULLYING",
    "level": 3,
    "taboo": [
      "online",
      "hurt",
      "message",
      "internet"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "UPDATE",
    "level": 3,
    "taboo": [
      "new",
      "version",
      "software",
      "install"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "LOCATION",
    "level": 3,
    "taboo": [
      "map",
      "address",
      "place",
      "GPS"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "ADVERTISEMENT",
    "level": 3,
    "taboo": [
      "sell",
      "product",
      "buy",
      "commercial"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "VIRUS",
    "level": 3,
    "taboo": [
      "computer",
      "sick",
      "program",
      "damage"
    ],
    "fresh": true,
    "unit": "g7_life_online"
  },
  {
    "word": "RESPONSIBILITY",
    "level": 3,
    "taboo": [
      "duty",
      "task",
      "job",
      "must"
    ],
    "fresh": true
  },
  {
    "word": "PERMISSION",
    "level": 3,
    "taboo": [
      "allow",
      "ask",
      "can",
      "parent"
    ],
    "fresh": true
  },
  {
    "word": "ACHIEVEMENT",
    "level": 3,
    "taboo": [
      "success",
      "goal",
      "win",
      "proud"
    ],
    "fresh": true
  },
  {
    "word": "EARTHQUAKE",
    "level": 3,
    "taboo": [
      "shake",
      "ground",
      "disaster",
      "building"
    ],
    "fresh": true
  },
  {
    "word": "VOLUNTEER",
    "level": 3,
    "taboo": [
      "help",
      "free",
      "work",
      "money"
    ],
    "fresh": true
  },
  {
    "word": "PREDICTION",
    "level": 3,
    "taboo": [
      "future",
      "guess",
      "happen",
      "weather"
    ],
    "fresh": true
  },
  {
    "word": "RESERVATION",
    "level": 3,
    "taboo": [
      "book",
      "hotel",
      "table",
      "restaurant"
    ],
    "fresh": true
  },
  {
    "word": "COMPETITION",
    "level": 3,
    "taboo": [
      "contest",
      "prize",
      "win",
      "race"
    ],
    "fresh": true
  },
  {
    "word": "INGREDIENT",
    "level": 3,
    "taboo": [
      "recipe",
      "cook",
      "food",
      "add"
    ],
    "fresh": true
  },
  {
    "word": "INVENTION",
    "level": 3,
    "taboo": [
      "new",
      "create",
      "idea",
      "scientist"
    ],
    "fresh": true
  },
  {
    "word": "EXPERIMENT",
    "level": 3,
    "taboo": [
      "science",
      "test",
      "lab",
      "result"
    ],
    "fresh": true
  },
  {
    "word": "POLLUTION",
    "level": 3,
    "taboo": [
      "air",
      "dirty",
      "environment",
      "waste"
    ],
    "fresh": true
  },
  {
    "word": "APOLOGY",
    "level": 3,
    "taboo": [
      "sorry",
      "mistake",
      "forgive",
      "say"
    ],
    "fresh": true
  },
  {
    "word": "PATIENCE",
    "level": 3,
    "taboo": [
      "wait",
      "calm",
      "time",
      "slow"
    ],
    "fresh": true
  },
  {
    "word": "EVIDENCE",
    "level": 3,
    "taboo": [
      "proof",
      "show",
      "true",
      "detective"
    ],
    "fresh": true
  },
  {
    "word": "DECISION",
    "level": 3,
    "taboo": [
      "choice",
      "choose",
      "make",
      "option"
    ],
    "fresh": true
  },
  {
    "word": "OPPORTUNITY",
    "level": 3,
    "taboo": [
      "chance",
      "time",
      "possible",
      "job"
    ],
    "fresh": true
  },
  {
    "word": "SHELTER",
    "level": 3,
    "taboo": [
      "safe",
      "protect",
      "animals",
      "home"
    ],
    "fresh": true
  },
  {
    "word": "CONFIDENCE",
    "level": 3,
    "taboo": [
      "believe",
      "self",
      "sure",
      "brave"
    ],
    "fresh": true
  },
  {
    "word": "AGREEMENT",
    "level": 3,
    "taboo": [
      "same",
      "opinion",
      "yes",
      "deal"
    ],
    "fresh": true
  }
]);


// Sound System (Web Audio API)
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.ctx = new AudioContext();
    }
  }

  playCorrect() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
    osc.frequency.setValueAtTime(659.25, this.ctx.currentTime + 0.1); // E5
    osc.frequency.setValueAtTime(783.99, this.ctx.currentTime + 0.2); // G5
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  }

  playBuzz() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(130, this.ctx.currentTime);
    osc.frequency.setValueAtTime(90, this.ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.35);
  }

  playTick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }
}

const sfx = new SoundFX();

// Game State
let gameState = {
  mode: "teams", // 'teams', '3teams', 'practice'
  roundTime: 60,
  maxPasses: 3,
  currentTeam: 0,
  teams: [
    { name: "Team 1", score: 0 },
    { name: "Team 2", score: 0 }
  ],
  passesLeft: 3,
  timeRemaining: 60,
  timerInterval: null,
  deck: [],
  currentCardIndex: 0
};

// DOM Elements
const setupScreen = document.getElementById("setupScreen");
const playScreen = document.getElementById("playScreen");
const resultScreen = document.getElementById("resultScreen");

const targetWordEl = document.getElementById("targetWord");
const forbiddenListEl = document.getElementById("forbiddenList");
const timerSecondsEl = document.getElementById("timerSeconds");
const timerDisplayEl = document.getElementById("timerDisplay");
const turnIndicatorEl = document.getElementById("turnIndicator");
const scoreboardBarEl = document.getElementById("scoreboardBar");
const passBtnTextEl = document.getElementById("passBtnText");
const btnPassEl = document.getElementById("btnPass");

document.addEventListener("DOMContentLoaded", () => {
  setupOptionPills();
  initEventListeners();
});

function setupOptionPills() {
  document.querySelectorAll(".option-pills").forEach(group => {
    group.querySelectorAll(".pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  });
}

function initEventListeners() {
  document.getElementById("btnSoundToggle").addEventListener("click", (e) => {
    sfx.muted = !sfx.muted;
    e.currentTarget.textContent = sfx.muted ? "🔇" : "🔊";
  });

  document.getElementById("btnStartGame").addEventListener("click", startGame);
  document.getElementById("btnCorrect").addEventListener("click", handleCorrect);
  document.getElementById("btnTabooBuzzer").addEventListener("click", handleTaboo);
  document.getElementById("btnPass").addEventListener("click", handlePass);
  document.getElementById("btnNextRound").addEventListener("click", nextRound);
  document.getElementById("btnEndGame").addEventListener("click", resetToSetup);
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startGame() {
  sfx.init();
  const selectedMode = document.querySelector("#modeOptions .pill-btn.active").dataset.mode;
  const selectedTime = parseInt(document.querySelector("#timerOptions .pill-btn.active").dataset.time, 10);
  const selectedPasses = document.querySelector("#passOptions .pill-btn.active").dataset.passes;

  gameState.mode = selectedMode;
  gameState.roundTime = selectedTime;
  gameState.maxPasses = selectedPasses === "unlimited" ? 999 : parseInt(selectedPasses, 10);
  gameState.passesLeft = gameState.maxPasses;
  gameState.currentTeam = 0;

  if (selectedMode === "3teams") {
    gameState.teams = [
      { name: "Team 1", score: 0 },
      { name: "Team 2", score: 0 },
      { name: "Team 3", score: 0 }
    ];
  } else if (selectedMode === "teams") {
    gameState.teams = [
      { name: "Team 1", score: 0 },
      { name: "Team 2", score: 0 }
    ];
  } else {
    gameState.teams = [{ name: "Player Score", score: 0 }];
  }

  const selectedDeckBtn = document.querySelector("#deckOptions .pill-btn.active");
  const selectedDeck = selectedDeckBtn ? selectedDeckBtn.dataset.deck : "g7_life_online";
  let pool = selectedDeck === "g7_life_online"
    ? TABOO_DECK.filter(card => card.unit === "g7_life_online")
    : [...TABOO_DECK];

  const level = Number(document.querySelector('#difficulty').value);
  gameState.deck = pool.filter(card => !level || card.level === level)
    .map(card => ({ ...card, taboo: card.taboo.slice(0, (level || card.level) === 1 ? 3 : 4) }));
  startRound();
}

function startRound() {
  gameState.timeRemaining = gameState.roundTime;
  gameState.passesLeft = gameState.maxPasses;

  setupScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  playScreen.classList.remove("hidden");

  updateScoreboard();
  updatePassButton();
  displayNextCard();
  startTimer();
}

function updateScoreboard() {
  scoreboardBarEl.innerHTML = "";
  gameState.teams.forEach((t, idx) => {
    const chip = document.createElement("div");
    chip.className = `score-chip ${idx === gameState.currentTeam ? "active-team" : ""}`;
    chip.innerHTML = `<span class="team-name">${t.name}</span><span class="team-pts">${t.score}</span>`;
    scoreboardBarEl.appendChild(chip);
  });

  if (gameState.mode !== "practice") {
    turnIndicatorEl.textContent = `${gameState.teams[gameState.currentTeam].name}'s Turn`;
  } else {
    turnIndicatorEl.textContent = "Practice Round";
  }
}

function updatePassButton() {
  if (gameState.maxPasses > 50) {
    passBtnTextEl.textContent = "PASS";
    btnPassEl.disabled = false;
  } else {
    passBtnTextEl.textContent = `PASS (${gameState.passesLeft} left)`;
    btnPassEl.disabled = gameState.passesLeft <= 0;
  }
}

function displayNextCard() {
  const [card] = drawFresh('taboo',gameState.deck,c=>c.word);
  targetWordEl.textContent = card.word;

  forbiddenListEl.innerHTML = "";
  card.taboo.forEach(w => {
    const li = document.createElement("li");
    li.textContent = w;
    forbiddenListEl.appendChild(li);
  });

  // Card pop animation
  const cardEl = document.getElementById("activeCard");
  cardEl.style.transform = "scale(0.96)";
  setTimeout(() => { cardEl.style.transform = "scale(1)"; }, 150);
}

function startTimer() {
  clearInterval(gameState.timerInterval);
  timerSecondsEl.textContent = gameState.timeRemaining;
  timerDisplayEl.classList.remove("timer-warning");

  gameState.timerInterval = setInterval(() => {
    gameState.timeRemaining--;
    timerSecondsEl.textContent = gameState.timeRemaining;

    if (gameState.timeRemaining <= 10) {
      timerDisplayEl.classList.add("timer-warning");
      sfx.playTick();
    }

    if (gameState.timeRemaining <= 0) {
      clearInterval(gameState.timerInterval);
      endRound();
    }
  }, 1000);
}

function handleCorrect() {
  sfx.playCorrect();
  gameState.teams[gameState.currentTeam].score += 1;
  updateScoreboard();
  displayNextCard();
}

function handleTaboo() {
  sfx.playBuzz();
  gameState.teams[gameState.currentTeam].score = Math.max(0, gameState.teams[gameState.currentTeam].score - 1);
  updateScoreboard();
  displayNextCard();
}

function handlePass() {
  if (gameState.passesLeft > 0 || gameState.maxPasses > 50) {
    if (gameState.maxPasses <= 50) gameState.passesLeft--;
    updatePassButton();
    displayNextCard();
  }
}

function endRound() {
  sfx.playBuzz();
  playScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  renderResults();
}

function renderResults() {
  const podium = document.getElementById("resultsPodium");
  podium.innerHTML = "";

  const sorted = [...gameState.teams].sort((a, b) => b.score - a.score);

  sorted.forEach((team, idx) => {
    const card = document.createElement("div");
    card.className = `podium-card ${idx === 0 ? "winner" : ""}`;
    const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : "🥉";
    card.innerHTML = `
      <div class="podium-rank">${medal}</div>
      <h3 style="font-family: var(--font-heading); margin-bottom: 0.25rem;">${team.name}</h3>
      <div style="font-size: 1.5rem; font-weight: 700; color: #38bdf8;">${team.score} pts</div>
    `;
    podium.appendChild(card);
  });
}

function nextRound() {
  if (gameState.mode !== "practice") {
    gameState.currentTeam = (gameState.currentTeam + 1) % gameState.teams.length;
  }
  startRound();
}

function resetToSetup() {
  clearInterval(gameState.timerInterval);
  resultScreen.classList.add("hidden");
  playScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
}
