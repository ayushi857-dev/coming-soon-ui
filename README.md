# 🚧 Coming Soon Page

A launch page with an animated orbit logo, a live countdown timer, floating particles and an email notify form.

![Coming Soon screenshot](screenshot.png)

## ✨ Features
- Live countdown (days, hours, minutes, seconds)
- Orbiting rings around the logo, with a reverse-spinning second ring
- Animated gradient headline
- 30 floating particles in the background
- Email notify form with inline messages
- Social links with hover lift

## 🛠 Tech Stack
- HTML5, CSS3 (keyframes, `font-variant-numeric`)
- Vanilla JavaScript (`setInterval`, `Date`)

## 🚀 How to Run
Open `index.html` in your browser.

## ✏️ Customise
Change the launch date in the script. It is currently set to 30 days from now:
```js
const LAUNCH = new Date(); LAUNCH.setDate(LAUNCH.getDate() + 30);
```
Replace it with a fixed date if you prefer, for example `new Date("2027-01-01T00:00:00")`.

## 📂 Structure
```
17-coming-soon-ui/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Countdown math with milliseconds
- Padding numbers with `padStart`
- Layered CSS animations
