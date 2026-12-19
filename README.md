# 🥐 Rye & Rise Bakery Chatbot

A lightweight, animated website chatbot built with pure HTML, CSS and JavaScript. No frameworks, no API keys, no backend. Just open `index.html` and it works.

This project is a demo for a small bakery, but it is designed as a **reusable template** that can be adapted to any small business (restaurant, salon, clinic, shop) in minutes.

## ✨ Features

- Floating chat widget with open/close launcher button
- Animated gradient background with a glass-style chat window
- Smooth message animations and a send-button animation
- Typing indicator for a natural feel
- Quick-reply buttons for common questions
- 30+ built-in topics: menu, prices, discounts, payment, delivery, custom cakes, allergies, opening hours, location, jobs, complaints and more
- Smart keyword matching (short words like "hi" will not match inside "this")
- Fully responsive, works on desktop and mobile
- Respects `prefers-reduced-motion` for accessibility

## 📁 Project Structure

```
bakery-chatbot/
├── index.html   # Page structure and chat widget markup
├── style.css    # Design, colours and animations
├── script.js    # Business data and chatbot logic
└── README.md
```

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   ```
2. Open the folder.
3. Double-click `index.html` to open it in your browser.

That is all. There is nothing to install.

## 🛠️ Customise for Another Business

**1. Change the business details** in `script.js`:

```javascript
const BUSINESS = {
  name: "Your Business Name",
  hours: "Mon–Fri: 9 AM – 6 PM",
  address: "Your address",
  phone: "+1 555 000 0000",
  email: "info@yourbusiness.com"
};
```

**2. Add or edit questions** in the `INTENTS` list:

```javascript
{
  keys: ["parking", "park"],
  reply: "Free parking is available behind the building."
}
```

The bot checks the list from top to bottom and replies with the first match, so put more specific topics above general ones.

**3. Change the colours** in `style.css`:

```css
:root {
  --night: #0d0b24;
  --gold: #f4c95d;
  --rose: #ff6b9a;
  --violet: #7c5cff;
}
```

## 🧠 How It Works

1. The user types a message or taps a quick-reply button.
2. `getReply()` converts the message to lowercase and compares it with the keywords in `INTENTS`.
3. The first matching intent returns its reply. If nothing matches, a friendly fallback message is shown.
4. A short typing animation plays before the reply appears.

## ⚠️ Limitations

This is a **rule-based** chatbot. It only understands the keywords it has been given, so it can miss spelling mistakes, questions with two topics, or unusual phrasing.

## 🗺️ Roadmap

- [ ] Connect to the Claude API for natural, AI-powered replies
- [ ] Add multi-language support
- [ ] Add an order form inside the chat
- [ ] Save chat history
- [ ] WhatsApp and Telegram versions

## 🧰 Built With

- HTML5
- CSS3 (animations, backdrop-filter, CSS variables)
- Vanilla JavaScript (ES6)
![Chatbot demo](screenshot.png)
<img width="1366" height="606" alt="p1 AI" src="https://github.com/user-attachments/assets/d0e76c4c-1f28-4171-8d56-c2af4b6c8be3" />
<img width="423" height="604" alt="p2 Ai" src="https://github.com/user-attachments/assets/acbc1c8d-6864-46b1-96b2-1f6a182e527a" />
<img width="438" height="592" alt="p3 Ai" src="https://github.com/user-attachments/assets/9c0ea29c-53a5-4b59-8b31-6b4d6491eaa1" />
<img width="435" height="594" alt="p4 Ai" src="https://github.com/user-attachments/assets/bcd5023c-9129-4dc4-b5c2-97242c2a22ed" />
<img width="449" height="596" alt="p5 Ai" src="https://github.com/user-attachments/assets/fe29ff9c-e3bb-434c-9683-b52ab5297eb9" />
<img width="440" height="594" alt="p6 Ai" src="https://github.com/user-attachments/assets/42627fa9-946b-4b03-855f-d1756298c98e" />
<img width="436" height="593" alt="p7 Ai" src="https://github.com/user-attachments/assets/19bb16ea-d4e9-4f65-bf2e-fa6e97b14c8c" />


