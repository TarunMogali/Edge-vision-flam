# Edge-Vision-Flam

## ✅ Features Implemented

### Android
- [ ] Real-time video processing with OpenCV integration
- [ ] JNI bridge to native code for efficient frame handling
- [ ] Android UI with live preview and controls

### Web
- [ ] Live video streaming from client camera
- [ ] Interactive controls (threshold sliders, toggle options)
- [ ] Real-time processing and visualization in browser
- [ ] Responsive, modern web interface with TypeScript and Next.js

---

## 📷 Screenshots / GIFs

![alt text](<images/Screenshot 2025-10-07 231536.png>)

![alt text](<images/Screenshot 2025-10-07 231600.png>) ![alt text](<images/Screenshot 2025-10-07 231619.png>) ![alt text](<images/Screenshot 2025-10-07 231659.png>) ![alt text](<images/Screenshot 2025-10-07 231718.png>) ![alt text](<images/Screenshot 2025-10-07 231731.png>)

---

## ⚙️ Setup Instructions

### Prerequisites
- [ ] Android Studio (for Android build)
- [ ] Node.js & npm (for Web app)
- [ ] NDK (Native Development Kit) installed for Android native code
- [ ] OpenCV SDK for Android included in project/libs

### Android Setup
1. Clone the repository and open with Android Studio.
2. Set up the NDK path in local.properties:
    ```
    ndk.dir=PATH_TO_YOUR_NDK
    ```
3. Add OpenCV SDK to your project (see [OpenCV Android installation guide](https://opencv.org/releases/)).
4. Build and run the app on an Android device.

### Web Setup
1. Clone the repository:
    ```
    git clone https://github.com/TarunMogali/Edge-vision-flam.git
    cd Edge-vision-flam
    ```
2. Install dependencies:
    ```
    npm install
    ```
3. Run the development server:
    ```
    npm run dev
    ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧠 Architecture Overview

### Native - JNI - Frame Flow
- **Android Camera → Native C++ (OpenCV):**
  - Camera preview frames are captured on Android and sent to native (C/C++) code via JNI.
  - Native layer processes frames using OpenCV, then sends output back to the Java layer.
- **JNI Bridge:**
  - Serves as a communication channel between Android (Java/Kotlin) code and native C/C++ libraries.
- **Processed Frames:**
  - Resulting frames are shown in Android UI. Optionally, these frames can be sent to the web front-end via sockets/network.

### TypeScript + Web Frontend
- **Frontend (Next.js + React/TypeScript):**
  - Web interface interacts with user's webcam, processes and displays frames in real-time.
  - Provides configuration controls (sliders, toggles, etc.) to adjust processing parameters.
- **Shared Logic:**
  - For web, all image/frame processing is done on the client side, directly in TypeScript code (see `src/` for details).

---

## 📄 License

MIT License

---


