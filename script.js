// ====== 1. BUSINESS DATA (change this for each new client) ======
const BUSINESS = {
    name: "Rye & Rise Bakery",
    hours: "Mon–Sat: 7:00 AM – 7:00 PM\nSunday: 8:00 AM – 2:00 PM",
    address: "24 Baker Street, Springfield",
    phone: "+1 555 010 2030",
    email: "hello@ryeandrise.com"
};

const MENU =
    "Our menu:\n" +
    "🍞 Sourdough loaf – $6\n" +
    "🥐 Butter croissant – $3.50\n" +
    "🧁 Cupcake (box of 6) – $15\n" +
    "🍰 Custom cake – from $40\n" +
    "☕ Coffee – $3";

// ====== 2. CHATBOT BRAIN ======
// The bot checks from top to bottom and uses the FIRST match.
const INTENTS = [
    { keys: ["discount", "offer", "deal", "cheaper", "coupon", "promo", "sale", "bargain", "student"],
        reply: "Yes, we have offers! 🎉\n• 10% off on orders over $50\n• Buy 2 sourdough loaves, get 1 croissant free\n• 5% off for students with a valid ID\nOffers can’t be combined." },

    { keys: ["payment", "pay", "card", "cash", "visa", "mastercard", "apple pay", "google pay", "installment", "advance", "deposit"],
        reply: "We accept:\n💵 Cash\n💳 Credit/debit cards\n📱 Apple Pay & Google Pay\n\nFor custom cakes, a 50% advance confirms your order. The rest is paid on pickup or delivery." },

    { keys: ["refund", "cancel", "return", "money back", "wrong order", "damaged", "exchange"],
        reply: "Cancellations are free up to 24 hours before pickup or delivery. Custom cakes can’t be refunded once baking starts.\nIf something is wrong with your order, call " + BUSINESS.phone + " and we’ll make it right." },

    { keys: ["allergy", "allergic", "nut", "nuts", "peanut", "gluten", "dairy", "lactose", "vegan", "eggless", "egg free", "sugar free", "diabetic", "halal", "vegetarian"],
        reply: "We can help with special diets 🌱\n• Eggless and vegetarian options: yes\n• Vegan and sugar-free cakes: on request (48 hours’ notice)\n• Gluten-free: limited items\n• Everything is baked in a kitchen that handles nuts, wheat, milk and eggs.\n\nPlease tell us about any allergy when ordering." },

    { keys: ["ingredient", "fresh", "organic", "preservative", "made with", "homemade", "natural"],
        reply: "Everything is baked fresh every morning with real butter, unbleached flour and no artificial preservatives. 🌾" },

    { keys: ["flavor", "flavour", "chocolate", "vanilla", "red velvet", "strawberry", "butterscotch"],
        reply: "Cake flavours 🍰\n• Chocolate fudge\n• Vanilla bean\n• Red velvet\n• Strawberry cream\n• Butterscotch\n\nNeed something else? Just ask and we’ll try our best." },

    { keys: ["size", "serve", "serves", "pound", "kg", "how many people", "tier"],
        reply: "Cake sizes:\n• 1 lb – serves 6–8 – from $40\n• 2 lb – serves 12–16 – from $70\n• 3 lb – serves 20–25 – from $100\n• Tiered wedding cakes: custom quote" },

    { keys: ["cake", "birthday", "anniversary", "wedding", "custom", "design", "photo cake", "name on cake", "message on cake"],
        reply: "We bake custom cakes for any occasion! 🎂\nPrices start at $40. You can choose the flavour, size, design and a message on top. Please order at least 48 hours ahead.\nTo order, call " + BUSINESS.phone + " or email " + BUSINESS.email + "." },

    { keys: ["bulk", "catering", "party", "event", "corporate", "office", "wholesale", "large order", "meeting"],
        reply: "Yes, we do catering and bulk orders for parties, offices and events. 🎉\nOrders over 30 items need 3 days’ notice, and we offer special pricing.\nEmail " + BUSINESS.email + " with the date, number of people and budget for a quote." },

    { keys: ["gift", "present", "hamper", "box"],
        reply: "We make gift boxes 🎁\n• Small box (4 pastries) – $14\n• Large box (8 pastries + coffee beans) – $32\nGift wrapping and a handwritten card are free." },

    { keys: ["special", "best seller", "bestseller", "popular", "recommend", "favourite", "favorite", "today"],
        reply: "Our bestsellers 🌟\n1. Butter croissant\n2. Sourdough loaf\n3. Chocolate fudge cake\n\nToday’s special: almond croissant, $4. Fresh out of the oven at 8 AM!" },

    { keys: ["tea", "drink", "latte", "cappuccino", "espresso", "juice", "beverage", "coffee"],
        reply: "Drinks ☕\n• Espresso – $2.50\n• Latte / Cappuccino – $3.50\n• Tea – $2.50\n• Fresh juice – $4" },

    { keys: ["menu", "price", "prices", "cost", "how much", "bread", "croissant", "cupcake", "pastry", "pastries", "sell", "what do you have"],
        reply: MENU },

    { keys: ["how long", "delivery time", "when will", "track", "late", "where is my order", "status"],
        reply: "Delivery usually takes 30–45 minutes. For order updates, call " + BUSINESS.phone + " with your name and we’ll check right away." },

    { keys: ["deliver", "delivery", "shipping", "home delivery", "free delivery", "courier"],
        reply: "Yes, we deliver within 5 km. Delivery is $4, and free for orders over $50. 🚚" },

    { keys: ["pickup", "pick up", "collect", "takeaway", "take away"],
        reply: "You can pick up from our shop during opening hours. Pre-ordered items are packed and waiting for you. 🛍️" },

    { keys: ["order", "buy", "book", "reserve", "place an order", "how to order", "purchase"],
        reply: "To place an order, call " + BUSINESS.phone + " or email " + BUSINESS.email + ".\nTell us what you’d like, the pickup or delivery time, and we’ll confirm right away." },

    { keys: ["hour", "hours", "open", "close", "closed", "timing", "timings", "time", "sunday", "holiday", "weekend"],
        reply: "We’re open:\n" + BUSINESS.hours + "\n\nClosed on public holidays." },

    { keys: ["where", "address", "location", "find you", "direction", "directions", "map", "near", "parking"],
        reply: "You can find us at:\n📍 " + BUSINESS.address + "\nFree parking is available right outside the shop." },

    { keys: ["dine", "seat", "seating", "sit", "wifi", "wi-fi", "table", "cafe", "kids", "pet", "dog"],
        reply: "We have a cosy seating area for about 20 guests with free Wi-Fi. 🪑\nWell-behaved pets are welcome on our patio." },

    { keys: ["contact", "phone", "call", "email", "number", "whatsapp", "talk to", "human", "agent", "person", "owner", "manager"],
        reply: "You can reach a real person here:\n📞 " + BUSINESS.phone + "\n✉️ " + BUSINESS.email },

    { keys: ["instagram", "facebook", "social", "website", "follow"],
        reply: "Follow us on Instagram and Facebook @ryeandrise for daily specials and photos. 📸" },

    { keys: ["job", "jobs", "hiring", "career", "vacancy", "work for", "apply", "internship"],
        reply: "We’re always happy to meet good people! 🧑‍🍳\nSend your CV to " + BUSINESS.email + " with the role you’re interested in." },

    { keys: ["complaint", "feedback", "review", "bad", "not happy", "disappointed", "problem", "issue"],
        reply: "We’re sorry to hear that, and we’d like to fix it. Please call " + BUSINESS.phone + " or email " + BUSINESS.email + " with your order details and we’ll respond within a day." },

    { keys: ["who are you", "your name", "are you a bot", "are you real", "are you human", "robot"],
        reply: "I’m the virtual assistant for " + BUSINESS.name + ". I can answer common questions, and for anything else you can reach our team on " + BUSINESS.phone + "." },

    { keys: ["how are you", "how r u", "whats up", "what's up"],
        reply: "I’m doing great, thanks for asking! 😊 How can I help you today?" },

    { keys: ["thank", "thanks", "thx", "bye", "goodbye", "ok", "okay", "great", "nice"],
        reply: "You’re welcome! Have a sweet day 🥐" },

    { keys: ["hi", "hello", "hey", "hii", "salam", "good morning", "good evening", "good afternoon"],
        reply: "Hello! 👋 Welcome to " + BUSINESS.name + ". How can I help you today?" }
];

const FALLBACK =
    "Sorry, I didn’t catch that. I can help with our menu, prices, discounts, payment, delivery, custom cakes and opening hours.\nOr call us on " + BUSINESS.phone + ".";

const QUICK = ["Menu & prices", "Opening hours", "Any discounts?", "Place an order"];

// Short words (3 letters or less) must match as a whole word,
// so "hi" does not match inside "this" or "which".
function matches(text, key) {
    const safe = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = key.length <= 3 ? "\\b" + safe + "\\b" : "\\b" + safe;
    return new RegExp(pattern).test(text);
}

function getReply(text) {
    const t = text.toLowerCase();
    for (const intent of INTENTS) {
        if (intent.keys.some(k => matches(t, k))) return intent.reply;
    }
    return FALLBACK;
}

// ====== 3. UI CODE ======
const box = document.getElementById("messages");
const chips = document.getElementById("chips");
const input = document.getElementById("input");
const chat = document.getElementById("chat");
const sendBtn = document.getElementById("sendBtn");

function now() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage(text, who) {
    const div = document.createElement("div");
    div.className = "msg " + who;
    div.textContent = text;

    const time = document.createElement("span");
    time.className = "time";
    time.textContent = now();
    div.appendChild(time);

    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function botReply(text) {
    const typing = document.createElement("div");
    typing.className = "typing";
    typing.innerHTML = "<i></i><i></i><i></i>";
    box.appendChild(typing);
    box.scrollTop = box.scrollHeight;

    setTimeout(() => {
        typing.remove();
        let answer;
        try { answer = getReply(text); } catch (e) { answer = FALLBACK; }
        addMessage(answer, "bot");
    }, 800);
}

function send(text) {
    text = text.trim();
    if (!text) return;

    // send button animation
    sendBtn.classList.remove("fly");
    void sendBtn.offsetWidth;
    sendBtn.classList.add("fly");

    addMessage(text, "user");
    botReply(text);
}

document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
    send(input.value);
    input.value = "";
    input.focus();
});

QUICK.forEach(function (label) {
    const b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.textContent = label;
    b.onclick = function () { send(label); };
    chips.appendChild(b);
});

document.getElementById("launcher").onclick = function () { chat.classList.toggle("open"); };
document.getElementById("closeBtn").onclick = function () { chat.classList.remove("open"); };

// Welcome message
addMessage("Hi there! 👋 I’m the Rye & Rise assistant. Ask me anything or pick an option below.", "bot");