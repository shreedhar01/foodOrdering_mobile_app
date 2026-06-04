# Food Ordering App

A modern, high-performance food ordering mock mobile application built with Expo and React Native.

## 🚀 Features

- **Onboarding Flow**: Beautifully designed onboarding screens for chefs and delivery.
- **Category Browsing**: Explore a wide variety of food categories with rich imagery.
- **Recipe Discovery**: Paginated recipes with detailed information.
- **Search**: Fast and efficient food search functionality.
- **Cart Management**: Add and manage items in your cart.
- **User Profiles**: Manage user details and location settings.
- **Local Persistence**: Offline-first capabilities using Expo SQLite and Drizzle ORM.
- **Push Notifications**: Integrated notification system.
- **Location Services**: Real-time location tracking and address management.

## 🛠 Tech Stack

- **Framework**: [Expo](https://expo.dev/) (SDK 56) / [React Native](https://reactnative.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **State Management & Data Fetching**: [TanStack React Query v5](https://tanstack.com/query/latest)
- **Database (Local)**: [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) with [Drizzle ORM](https://orm.drizzle.team/)
- **Validation**: [Zod](https://zod.dev/)
- **Styling**: React Native StyleSheet (Custom Global Styles)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Icons**: Expo Symbols & Vector Icons

## 📂 Project Structure

```text
src/
├── app/                # Expo Router file-based navigation
│   ├── (protected)/    # Authenticated/Setup required routes
│   │    │ 
│   │    └── (tabs)/    # Main application tabs
│   └── (public)/       # Onboarding and public routes
├── components/         # Reusable UI components
├── db/                 # Database schema and repositories
├── features/           # API integration and business logic
├── lib/                # Shared utilities and configurations
├── providers/          # React Context providers
├── style/              # Global styling constants
└── validations/        # Zod validation schemas
```

## 🏁 Getting Started
**`Note:`** I have tried this application in android.

### Prerequisites

- Node.js (Latest LTS recommended)
- [pnpm](https://pnpm.io/)
- Expo Development app on your mobile device

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shreedhar01/foodOrdering_mobile_app.git
   cd foodordering
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

### Database Setup

This project uses Drizzle ORM with Expo SQLite. To generate migrations:

```bash
pnpm db:generate
```

### Running the App

Start the Expo development server:

```bash
pnpm expo run:android
```

- Press **`a`** for Android emulator.
- Press **`i`** for iOS simulator.
- Press **`w`** for web.
- Scan the QR code with Expo Go to run on a physical device.

## 📜 Scripts

- `pnpm start`: Starts the Expo development server.
- `pnpm android`: Runs the app on an Android device/emulator.
- `pnpm ios`: Runs the app on an iOS device/emulator.
- `pnpm web`: Runs the app in a web browser.
- `pnpm lint`: Lints the codebase.
- `pnpm db:generate`: Generates database migrations using Drizzle Kit.

