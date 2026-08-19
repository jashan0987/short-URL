# 🔗 URL Shortener

A simple full-stack URL Shortener built with **Node.js, Express.js, MongoDB Atlas, Mongoose, and EJS**.

This application allows users to enter a long URL and generate a unique short URL. When the short URL is opened, the user is redirected to the original URL. The application also tracks visits and provides basic analytics.

---

## 🚀 Features

- Generate unique short URLs
- Redirect short URLs to the original URL
- Track total clicks
- Store visit timestamps
- View URL analytics
- Store URL data in MongoDB Atlas
- Server-side rendering using EJS
- REST API endpoints
- Environment variables using dotenv
- Automatic server restart using Nodemon during development

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side HTML templating |
| ShortID | Generates unique short IDs |
| dotenv | Environment variable management |
| Nodemon | Development server auto-restart |

---

## 📁 Project Structure

```text
short-URL/
│
├── controllers/
│   └── url.js
│
├── models/
│   └── url.js
│
├── routes/
│   └── url.js
│
├── views/
│   └── home.ejs
│
├── .gitignore
├── connect.js
├── index.js
├── package.json
├── package-lock.json
└── README.md