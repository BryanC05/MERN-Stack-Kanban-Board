# 📝 MERN Stack Kanban Board

A full-stack project management application inspired by Trello. This application allows users to create boards, manage task lists, add cards, and reorganize tasks using a smooth drag-and-drop interface.

## 🚀 Features

  * **Full Stack Architecture:** Built with the MERN stack (MongoDB, Express, React, Node.js).
  * **Drag & Drop:** Smooth, persistent drag-and-drop functionality for cards using `@hello-pangea/dnd`.
  * **CRUD Operations:** Create, Read, and Delete support for both Lists and Cards.
  * **Modern UI:** Styled with Tailwind CSS for a responsive and clean look.
  * **Type Safety:** Built entirely with **TypeScript** for both backend and frontend.
  * **Persistent Data:** All changes (including drag reordering) are saved instantly to MongoDB.

## 🛠️ Tech Stack

**Frontend:**

  * React 18 (Vite)
  * TypeScript
  * Tailwind CSS
  * Axios
  * @hello-pangea/dnd

**Backend:**

  * Node.js & Express
  * TypeScript (running via `tsx`)
  * MongoDB (Mongoose)
  * CORS

-----

## 📦 Installation & Setup

Follow these steps to run the project locally.

### 1\. Prerequisites

  * Node.js installed on your machine.
  * MongoDB installed locally OR a MongoDB Atlas connection string.

### 2\. Backend Setup (Server)

The server handles the API and database connections.

```bash
# 1. Navigate to the server folder
cd server

# 2. Install dependencies
npm install

# 3. Configure Database
# Open 'server.ts' and ensure your MongoDB URI is correct:
# mongoose.connect('mongodb://127.0.0.1:27017/kanban')

# 4. Start the Server
npx tsx watch server.ts
```

*The server will start on **http://localhost:5000**.*

### 3\. Frontend Setup (Client)

The client is the React application.

```bash
# 1. Open a new terminal and navigate to the client folder
cd client

# 2. Install dependencies
npm install

# 3. Start the Vite Dev Server
npm run dev
```

*The app will run on **http://localhost:5173**.*

-----

## 📂 Project Structure

```text
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # UI Components (KanbanBoard.tsx)
│   │   ├── App.tsx         # Main entry point
│   │   └── index.css       # Tailwind imports
│   └── package.json
│
└── server/                 # Node.js Backend
    ├── controllers/        # Logic (createBoard, deleteCard, etc.)
    ├── models/             # Mongoose Schemas (Board, List, Card)
    ├── routes/             # API Routes
    ├── server.ts           # Server entry point
    └── package.json
```

## 🎮 How to Use

1.  **Open the App:** Go to `http://localhost:5173`.
2.  **Create Lists:** Click "+ Add another list" to create columns (e.g., "To Do", "Doing", "Done").
3.  **Add Cards:** Click "+ Add a card" inside any list to create tasks.
4.  **Drag & Drop:** Drag cards between lists or reorder them within the same list. The new order is automatically saved.
5.  **Delete:** Hover over a card to see the **X** button to delete it, or click the **X** next to a list title to remove the entire list.
