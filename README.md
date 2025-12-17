# TaskBoard Project

## Setup Instructions

### Prerequisites
*   Python 3.8+
*   Node.js & npm
*   PostgreSQL (running locally)

### 1. Backend Setup
1.  Navigate to the `backend` folder.
2.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
3.  Configure Database in `app.py`:
    *   Update user, password, and db name in `app.py` line 13.
4.  Run the server:
    ```bash
    python app.py
    ```
    (Runs on http://localhost:5000)

### 2. Frontend Setup
1.  Navigate to the `frontend` folder.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the app:
    ```bash
    npm start
    ```
    (Runs on http://localhost:3000)

## Features
*   Task Dashboard with floating 3D Card UI.
*   Comments System (Add, Edit, Delete).
*   PostgreSQL Integration.
*   Modern Dark Mode Aesthetic with Glassmorphism.
