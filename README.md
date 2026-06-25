# Server-Driven UI (SDUI) Homepage Renderer

This is a high-performance, configuration-driven React Native homepage renderer built using **Expo**, **TypeScript**, and **Zustand**. 

This application functions as a highly resilient client-side rendering engine that dynamically parses structured JSON payloads, injects runtime operational themes over-the-air (OTA), coordinates interactions via a centralized action dispatcher, and safely handles multi-context live marketing campaigns (e.g., *Back to School*, *Summer Playhouse*, and *Mystery Gift Carnival*) with zero app store release dependencies.

---

## 🛠️ Tech Stack & Key Choices

- **Framework**: React Native (Expo)
- **Language**: TypeScript (Strict Mode configured for schema safety)
- **State Management**: Zustand (Leveraged for state isolation & selective rendering selectors)
- **Animations**: `lottie-react-native` (For lightweight, scalable vector animations)
- **List Virtualization**: `@shopify/flash-list` (Configured for strict index stability, Native cell recycling, and 60fps+ frame rates)

---

## 🏗️ Architectural Core Highlights

### 1. Component Registry (Factory Pattern) & Defensive Resilience
Instead of relying on fragile `switch/case` constructs inside the render loop, this architecture implements a dedicated `REGISTRY` map. 
- **Defensive Rule**: If the server transmits an unrecognized structural node signature (such as `NEW_EXPERIMENTAL_WIDGET` in our mock payload), the registry intercepts this gracefully, logs a console warning, and returns `null` to maintain render-tree stability.

### 2. State Collocation & Rendering Isolation (Zustand Selectors)
An architectural constraint of this task is that mutating the product quantity on a single card must **not** trigger re-renders down the remaining 30+ blocks in the vertical layout.
- **The Solution**: Rather than utilizing global React Context which forces full-tree refreshes, this app uses **Zustand** store selectors. The `ProductCard` subscribes narrowly to `state.cart[productId]`. Thus, when item `A` is updated, item `B` (and all other layout blocks) remains completely idle, maximizing frame rates on lower-end devices.

### 3. Dynamic OTA Theming Context
The active server payload dictates the theme colors dynamically. The theme object is injected into a React Context Provider surrounding the root engine screen. Nested interactive child skins automatically read and apply these colors dynamically to CTA buttons, texts, and borders.

### 4. Interactive Full-Screen Campaign Overlays
To present live campaign visuals without disrupting the user interface:
- **Overlay Engine**: Transparent Lottie canvas overlays dynamically resolve matching active marketing categories.
- **Occlusion Resolution**: Applying `pointerEvents="none"` to the canvas container guarantees that touch gestures pass directly through overlay animations down to underlying products.

---

## 📂 Project Structure

```text
KiddoAssignment/
├── src/
│   ├── components/            # Atomic rendering blocks
│   │   ├── BannerHero.tsx
│   │   ├── CampaignOverlay.tsx
│   │   ├── DynamicCollection.tsx
│   │   ├── ProductCard.tsx
│   │   └── ProductGrid2x2.tsx
│   ├── context/               # Dynamic Context Theme Provider
│   │   └── ThemeContext.tsx
│   ├── mock/                  # Simulated Server JSON Payloads
│   │   ├── campaigns.mock.ts  # Distinct campaign mock overrides
│   │   └── homepage_payload.json
│   ├── services/              # API Client Mimic (Simulates network latency)
│   │   └── api.service.ts
│   ├── store/                 # High-performance state engine
│   │   └── useCartStore.ts
│   ├── types/                 # Pure TypeScript definitions
│   │   └── sdui.types.ts
│   ├── utils/                 # Mapping Factory & Action Dispatcher
│   │   ├── ActionDispatcher.ts
│   │   └── ComponentRegistry.tsx
│   └── SDUIApp.tsx            # Main root layout coordinator
├── App.tsx                    # Application bootstrap
└── README.md
```

---

## 🚀 How to Setup & Run

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation
1. Clone or download this repository.
2. Open your terminal and navigate to the project directory:
   ```bash
   cd KiddoAssignment
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the App
Start the Expo development server:
```bash
npx expo start
```

Once the server is running, you can:
- Press `a` in the terminal to open it on an Android emulator.
- Press `i` to open it on an iOS simulator.
- Scan the QR code using the Expo Go app on your physical device.