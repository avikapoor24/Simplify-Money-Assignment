# 📱 Metal Prices App

A React Native mobile application that displays real-time (or mocked) prices of precious metals like **Gold, Silver, Platinum, and Palladium**.

The app demonstrates clean architecture, API handling, navigation, and UI/UX best practices.

---

## 🚀 Features

- 🟡 Display live prices for:
  - Gold (XAU)
  - Silver (XAG)
  - Platinum (XPT)
  - Palladium (XPD)

- 🧱 Tile-based UI on the home screen

- ⏳ Individual loading states for each metal tile

- ❌ Error handling with retry mechanism

- 📊 Detailed view for each metal:
  - Current price
  - Open price
  - Previous close
  - Timestamp

- 🧭 Navigation using React Navigation

- 🌐 API integration with fallback mock data

---

## 📁 Project Structure

```
MetalPricesApp/
│── App.js
│
├── src/
│   ├── navigation/
│   │     └── AppNavigator.js
│   │
│   ├── screens/
│   │     ├── HomeScreen.js
│   │     └── DetailScreen.js
│   │
│   ├── components/
│   │     ├── MetalTile.js
│   │     └── Loader.js
│   │
│   ├── services/
│   │     └── api.js
│   │
│   └── constants/
│         └── metals.js
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone <your-repo-link>
cd MetalPricesApp
```

### 2. Install dependencies

```
npm install
```

### 3. Install iOS pods (for macOS)

```
cd ios && pod install && cd ..
```

### 4. Run the app

#### Android

```
npx react-native run-android
```

#### iOS

```
npx react-native run-ios
```

---

## 🌐 API Configuration

This app supports both:

### ✅ Mock Data (default)

- No API key required
- Used for development/testing

### 🔑 Real API (Optional)

You can use services like:

- https://www.goldapi.io/

Update in:

```
src/services/api.js
```

Replace:

```js
const API_KEY = "YOUR_API_KEY";
```

Uncomment the real API section and remove mock logic.

---

## 🧠 Architecture Decisions

- **Component-based design** for reusability
- **Service layer (api.js)** for API abstraction
- **Separate loading states per tile** for better UX
- **Navigation handled via stack navigator**
- **Error-first approach** with retry option

---

## ⚠️ Error Handling

- API failures are caught and handled gracefully
- Each tile shows:
  - Error message
  - Tap-to-retry functionality

---

## ⏳ Loading Strategy

- Each tile independently fetches data
- Displays its own loader instead of blocking entire screen

---

## 🔮 Future Improvements

- 📈 Graphs for price trends
- 🌙 Dark mode support
- 💱 Currency switch (INR/USD)
- 🔄 Pull-to-refresh
- 🧠 State management (Redux/Zustand)
- 🧪 Unit & integration tests

---

## 🛠️ Tech Stack

- React Native
- React Navigation
- Axios
- JavaScript (ES6+)

---

## 📸 Screens

- Home Screen → Metal tiles with live prices
- Detail Screen → Full metal price breakdown

---

## 👨‍💻 Author

**Teghdeep Kapoor**

---

## 📄 License

This project is for assignment/demo purposes.

---

## ⭐ If you like this project

Give it a star ⭐ on GitHub!
