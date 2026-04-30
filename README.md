# 🚨 Rapid Crisis Response (Basic Version)

## 📌 Project Description

Rapid Crisis Response is a simple full-stack web application designed for hospitality staff to quickly report and manage emergency situations.

This beginner-friendly project demonstrates how to build a basic CRUD (Create, Read, Update, Delete) system using **Next.js (frontend)** and **Node.js + Express (backend)** without using a database.

---

## 🎯 Objective

To create a lightweight system that:

* Allows staff to report emergencies instantly
* Displays all active reports in one place
* Helps track and update the status of incidents
* Eliminates confusion during crisis handling

---

## ⚙️ Tech Stack

### 🖥️ Frontend

* Next.js
* Tailwind CSS
* Axios

### 🔧 Backend

* Node.js
* Express.js

### 🗂️ Data Storage

* In-memory array (⚠️ resets when server restarts)

---

## 📁 Folder Structure

```
project-root/
├── client/   # Next.js frontend
├── server/   # Express backend
└── README.md
```

---

## 🧩 Features

* ➕ Create Emergency Report
* 📋 View All Reports
* 🔍 View Single Report
* ✏️ Update Report (title, description, status)
* ❌ Delete Report

---

## 📌 Data Format

Each report contains:

```
{
  id: number,
  title: string,
  description: string,
  status: "Pending" | "Resolved"
}
```

---

## ⚠️ Important Notes

* No database is used
* Data is stored in a temporary array
* All data will be lost when the server restarts
* This project is for learning purposes only

---

## 🛠️ Installation & Setup

### 1️⃣ Clone or Create Project Folder

```
mkdir rapid-crisis-response
cd rapid-crisis-response
```

---

### 2️⃣ Backend Setup

```
cd server
npm init -y
npm install express cors nodemon
```

Add this to `package.json`:

```
"scripts": {
  "dev": "nodemon server.js"
}
```

Run backend:

```
npm run dev
```

Server will run on:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup (Next.js)

```
cd client
npx create-next-app@latest .
npm install axios
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Run frontend:

```
npm run dev
```

App will run on:

```
http://localhost:3000
```

---

## 🔄 API Endpoints

| Method | Endpoint     | Description       |
| ------ | ------------ | ----------------- |
| GET    | /reports     | Get all reports   |
| GET    | /reports/:id | Get single report |
| POST   | /reports     | Create report     |
| PUT    | /reports/:id | Update report     |
| DELETE | /reports/:id | Delete report     |

---

## 🧪 How to Use

1. Open the app in browser
2. Click **Add Report**
3. Enter title & description
4. Submit the form
5. View reports on homepage
6. Edit or delete reports

---

## 🚀 Future Improvements

* Add user authentication
* Connect to MongoDB database
* Add priority levels (High/Medium/Low)
* Real-time alerts (Socket.io)
* Search and filter reports
* Improve UI design

---

## 👩‍💻 Author

Built as a beginner-friendly full-stack project to understand how frontend and backend communicate in real-world applications.

---

## 📄 License

This project is open-source and free to use for learning purposes.
