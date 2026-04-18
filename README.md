# 🎟️ Ticket Booking App

> Discover and book tickets for events, concerts, movies & transport — a sleek mobile app built with **React Native (Expo)** featuring a stunning dark theme with cyan & pink accents.







***

## 📸 Screenshots

### 🏠 Home — Discover Events
<img width="951" height="440" alt="Screenshot 2026-04-18 010812" src="https://github.com/user-attachments/assets/6239edef-adbb-47b2-8650-cbe27c24f2f8" />


### 🎫 Ticket Selection & Order Summary
<img width="947" height="439" alt="Screenshot 2026-04-18 010857" src="https://github.com/user-attachments/assets/f381de64-e1a2-40af-8b67-dd00917431c9" />


### ✅ Booking Confirmed
<img width="950" height="440" alt="Screenshot 2026-04-18 010916" src="https://github.com/user-attachments/assets/62055d48-c395-4f0b-92c9-2ce349480871" />


***

## ✨ Features

- 🎭 Browse events — movies, concerts, comedy shows & transport
- 🎟️ Select number of seats with live price calculation
- 🧾 Order summary with subtotal, 18% taxes & total amount
- ✅ Instant booking confirmation
- 🌑 Sleek dark theme with cyan & pink accent colors
- 💾 Local SQLite database for persistent event data
- 📱 Cross-platform — iOS, Android & Web

***

## 🛠️ Tech Stack

| Layer       | Technology                        | Version  |
|-------------|-----------------------------------|----------|
| Framework   | React Native + Expo               | 0.74 / 51|
| Navigation  | React Navigation (Native Stack)   | 6.x      |
| Icons       | Expo Vector Icons                 | 14.x     |
| Gradients   | Expo Linear Gradient              | 13.0     |
| Database    | SQLite (local)                    | Latest   |
| Platform    | iOS, Android, Web                 | —        |

***

## 📁 Project Structure

```
ticket-booking-app/
├── components/
│   └── TicketCard.js        # Reusable event ticket card UI
├── database/
│   └── sqlite.js            # SQLite database setup & queries
├── screens/
│   ├── HomeScreen.js        # Event listing — Discover Amazing Events
│   └── BookingScreen.js     # Ticket selection + order summary + confirm
├── assets/                  # Icons, splash screen, images
├── App.js                   # Navigation setup + dark theme config
├── app.json                 # Expo app config
├── babel.config.js          # Babel config
├── package-lock.json
└── package.json
```

***

## ⚙️ Getting Started

### Prerequisites

- Node.js (v16+)
- Expo CLI installed globally
- iOS Simulator / Android Emulator **or** Expo Go app on your phone

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ticket-booking-app.git
cd ticket-booking-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the App

```bash
npm start
# or
expo start
```

Then scan the QR code with **Expo Go** on your phone, or press:
- `a` → Open on Android Emulator
- `i` → Open on iOS Simulator
- `w` → Open in Web Browser

***

## 📜 Available Scripts

| Script          | Description                    |
|-----------------|--------------------------------|
| `npm start`     | Start Expo development server  |
| `npm run web`   | Launch in web browser          |

***

## 🗺️ Navigation Structure

```
App
└── Stack Navigator
    ├── HomeScreen      # Browse & discover all events
    └── BookingScreen   # Select seats, view order summary & confirm
```

***

## 🗄️ Database

Event data is stored locally using **SQLite** via `database/sqlite.js`. The database is initialized on app launch and includes pre-seeded events across categories:

| Category   | Examples                         |
|------------|----------------------------------|
| 🎬 Movies  | Avengers: Endgame                |
| 🎵 Music   | Coldplay Concert, Jazz Night     |
| 🚌 Transport | City Bus Ticket                |
| 🎭 Comedy  | Standup Comedy                   |

***

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create your branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

***

## 📄 License

This project is licensed under the [MIT License](LICENSE).

***

⭐ If you found this useful, give it a star!
