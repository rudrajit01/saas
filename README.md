# 🚀 SaaS Productivity Dashboard
A modern full-stack productivity dashboard to manage tasks, notes, reminders, weather, news, and daily planning in one clean interface.

## 🌟 Overview
SaaS Productivity Dashboard is a full-stack web application designed to help users stay organized and productive. It combines task management, notes, calendar support, reminder tracking, weather updates, recent news, and dark mode in a single dashboard.

This project is built with a modern frontend-backend architecture and focuses on usability, responsive design, and a clean user experience.

## ✨ Features
📌 Core Features
✅ User authentication and secure login system

✅ Dashboard with productivity summary cards

✅ Task management with due dates

✅ Upcoming task tracking

✅ Notes section for quick information storage

✅ Responsive sidebar navigation

✅ Light mode / dark mode support

## 🧩 Smart Widgets
🌦️ Weather widget with location change option

📰 Recent news panel

📅 Calendar widget

🔴 Task due-date indicator in calendar

⏰ Reminder support inside calendar

🎨 UI Features
💻 Clean and modern dashboard UI

📱 Responsive layout for different screen sizes

🌙 Dark mode toggle

📂 Organized component-based structure

🛠️ Tech Stack
Frontend
React.js

JavaScript (ES6+)

CSS3

Axios

React Router DOM

Backend
Node.js

Express.js

MongoDB

Mongoose

JWT Authentication

# 📁 Project Structure

bash
SaaS-productivity-dashboard/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md

⚙️ Installation
1️⃣ Clone the repository
bash
git clone https://github.com/rudrajit01/SaaS-productivity-dashboard.git
cd SaaS-productivity-dashboard
2️⃣ Install backend dependencies
bash
cd server
npm install
3️⃣ Install frontend dependencies
bash
cd ../client
npm install
### 🔐 Environment Variables
Create a .env file inside the server folder and add the following:

text
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
If your project uses external APIs for widgets, you can also add:

text
WEATHER_API_KEY=your_weather_api_key
NEWS_API_KEY=your_news_api_key
▶️ Run the Project
Start backend server
bash
cd server
npm start
Start frontend server
bash
cd client
npm start
After running both servers:

Frontend: http://localhost:3000

Backend: http://localhost:5000

## 📚 Main Modules
### 🏠 Dashboard
Displays summary cards and smart widgets in a clean dashboard layout.

✅ Tasks
Allows users to create, view, update, and manage tasks with due dates.

📝 Notes
Helps users save and manage quick notes efficiently.

🌦️ Weather Widget
Shows live weather data for the selected city.

📰 News Section
Displays recent headlines directly inside the dashboard.

📅 Calendar Widget
Shows the monthly calendar, highlights task due dates, and supports reminders.

## 🧠 Future Improvements
🔔 Notification system

🏷️ Task categories and labels

📊 Productivity analytics and charts

👤 Profile settings page

☁️ Deployment support

🧲 Drag and drop task board

📸 Screenshots
You can add screenshots here after final UI completion.

text
![Dashboard Screenshot](./assets/dashboard-screenshot.png)
🤝 Contributing
Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

Fork the repository

Create a new branch

Make your changes

Commit your changes

Push to your branch

Open a Pull Request

## 👨‍💻 Author
Rudrajit Pramanik

GitHub: @rudrajit01

## 📜 License
This project is created for learning, development, and portfolio purposes.

## ⭐ Support
If you like this project, give it a star on GitHub and share it with others.
