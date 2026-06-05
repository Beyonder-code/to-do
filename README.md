# Simple To-Do List & Sticky Notes Application

A clean, responsive, full-stack web application designed for task planning and quick scribbled reminders. Built with modern JavaScript frameworks and integrated with cloud database storage.

> [!NOTE]
> **Developer Collaboration Credit**  
> This project was developed by the student developer in collaboration with **Antigravity**, Google DeepMind's agentic AI coding assistant.

---

## 🛠️ Technology Stack & Architecture

*   ⚛️ **React** – Component-based reactive user interface.
*   🚀 **Next.js (App Router)** – Frontend framework managing pages, routing, and compilation.
*   🔥 **Firebase Firestore** – Cloud NoSQL database storing task lists and sticky notes.
*   📁 **Browser LocalStorage** – Auto-detecting backup adapter that keeps the app fully functional offline.
*   🎨 **Vanilla CSS Variables** – Custom academic Navy & Steel Blue design tokens.
*   🛠️ **Lucide React** – Clean vector icons library.

---

## 🌟 Application Webpages

*   📋 **To-Do Dashboard (Root Route `/`)**: The central work board. Supports task creation, checkbox completion toggles, inline editing, search filtering, and is equipped with an interactive progress gauge.
*   📌 **Quick Notes (`/notes`)**: A sticky notes board to write, save, and pin color-coded reminders (Yellow, Blue, Green, Pink) in a responsive grid.
*   📊 **Task Stats (`/stats`)**: Visual dashboard displaying analytics (Total tasks, Completed, Pending, and Completion Rate %).
*   ✉️ **Contact Us (`/contact`)**: Centered feedback form built with React state bindings.

---

## 💻 Running the App Locally (1-Click Startup)

### For Windows Users
Simply double-click the **`run_locally.bat`** file in the root folder. The automated script will:
1.  Verify your Node.js installation.
2.  Install dependencies (`npm install`) if `node_modules` is missing.
3.  Open `http://localhost:3000` in your default browser.
4.  Launch the Next.js development server.

### For Mac/Linux Users
1.  Open your terminal in the project directory.
2.  Run `npm install` to install dependencies.
3.  Run `npm run dev` to start the development server.
4.  Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🔗 Configuring Firebase Database

To sync tasks and notes to the cloud:
1.  Create a project in the [Firebase Console](https://console.firebase.google.com/).
2.  Register a Web app and copy your configuration keys.
3.  Copy `.env.local.example` to a new file named `.env.local`.
4.  Insert your keys:
    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-app.firebaseapp.com"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-app.appspot.com"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
    NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"
    ```
5.  Enable **Firestore Database** in test mode on the Firebase Console, and restart your local dev server.

---

## ☁️ Deploying on Render

The project includes a **`render.yaml`** Blueprint template for cloud hosting:
1.  Push your code repository to **GitHub**.
2.  Link your GitHub account in the [Render Console](https://render.com/).
3.  Create a new **Blueprint** service, select this project's repo, and approve.
4.  Render will automatically build and host the app using the configured commands.
