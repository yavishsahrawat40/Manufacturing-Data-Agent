# Manufacturing Data Agent

A full-stack AI chatbot application built with the MERN stack (MongoDB, Express, React, Node.js) and Ollama for local LLM inference. The agent uses Retrieval-Augmented Generation (RAG) to answer questions based on specific manufacturing data (Suppliers, Inventory, Purchase Orders, etc.) and includes a feedback loop for collecting user feedback on AI responses.

## Features

- **Manufacturing Domain Knowledge**: Answers questions specifically about suppliers, raw materials, inventory, and production batches using a local JSON dataset.
- **RAG Implementation**: Injects relevant data into the system prompt of the local LLM to provide accurate, context-aware answers.
- **Local AI Inference**: Uses [Ollama](https://ollama.com/) running the `llama3.2` model for privacy and offline capability.
- **Feedback Loop**: Users can rate responses as "Bad" (Thumbs Down), which are logged to a MongoDB database for future analysis.
- **Modern UI**: Built with React, Vite, and Tailwind CSS for a clean and responsive interface.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Atlas or Local).
- **AI Engine**: Ollama (Local LLM).

## Prerequisites

1.  **Node.js**: Installed on your machine.
2.  **MongoDB**: A running MongoDB instance (either local or MongoDB Atlas).
3.  **Ollama**: Installed and running locally.
    - Install from [ollama.com](https://ollama.com/).
    - Pull the model: `ollama pull llama3.2`.

## Setup & Installation

### 1. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure Environment Variables:
    - Open `backend/.env`.
    - Update `MONGO_URI` with your MongoDB connection string.
    - Example: `MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/db?retryWrites=true&w=majority`
4.  Start the server:
    ```bash
    npm start
    ```
    - The server will run on `http://localhost:5000`.

### 2. Frontend Setup

1.  Open a new terminal and navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    - The application will be accessible at `http://localhost:5173`.

## Usage

1.  Open external browser at `http://localhost:5173`.
2.  **Ask Questions**: Try asking things like:
    - "How many batches were produced today?"
    - "Who supplies chemicals?"
    - "What is the inventory level of Aluminum Sheets?"
3.  **Provide Feedback**: If the AI gives an incorrect answer, click the "Bad Response" button to log it.

## Project Structure

```
Manufacturing Data Agent/
├── backend/            # Express Server
│   ├── models/         # Mongoose Models (Feedback)
│   ├── data.json       # Manufcaturing Dataset (Knowledge Base)
│   ├── server.js       # Main Server File
│   └── .env            # Environment Variables
└── frontend/           # React Application
    ├── src/
    │   ├── components/ # React Components (ChatInterface)
    │   └── api.js      # API Utility functions
    └── tailwind.config.js
```
