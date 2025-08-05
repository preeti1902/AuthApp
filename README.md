# 🔐 AuthApp - Role-Based Authentication API with JWT & MongoDB

A secure, modular authentication API built with **Node.js**, **Express**, and **MongoDB Atlas**, supporting **role-based access control**, **JWT token-based authentication**, and **bcrypt** password hashing.

---

## 🚀 Features

- 🔐 **JWT-based authentication** (1-hour expiry tokens)
- 🔒 **Password hashing** using bcrypt
- 👥 **Role-based access control** (e.g., Admin, User)
- 🌍 **MongoDB Atlas** for cloud database
- 🧾 RESTful API endpoints
- ⚙️ Middleware for auth verification
- 🌱 Environment configuration with `.env`

---

## 📁 Folder Structure

```text 
AUTHAPP/
├── config/
│   └── database.js         # MongoDB Atlas connection
├── controllers/
│   └── Auth.js             # Handles signup/login logic
├── middlewares/
│   └── auth.js             # JWT verification & role checking
├── models/
│   └── Users.js            # Mongoose user schema
├── routes/
│   └── user.js             # API endpoints (login, signup, profile, etc.)
├── .env                    # Environment variables (PORT, DB, JWT\_SECRET)
├── .gitignore
├── index.js                # App entry point
├── package.json
└── package-lock.json
```

## ⚙️ Technologies Used

- **Backend**: Node.js, Express
- **Database**: MongoDB Atlas (with Mongoose)
- **Authentication**: JWT (with 1hr expiry), bcrypt
- **Security**: dotenv, cookie-parser
- **Role-based Access**: Admin/User middleware check

---

## 🛠️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/AuthApp.git
cd AuthApp
````

### 2. Create a `.env` file
```text 
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
TOKEN_EXPIRY=1h
```

> You can adjust `TOKEN_EXPIRY` if needed (e.g., `30m`, `2h`).


### 3. Install dependencies

```bash
npm install
```

### 4. Run the server

```bash
node index.js
```

> App will run at: [http://localhost:5000](http://localhost:5000)

---

## 📡 API Endpoints

| Method | Route          | Description                     | Auth Required  |
|--------|----------------|----------------------------------|---------------|
| POST   | `/api/signup`  | Register a new user              | ❌            |
| POST   | `/api/login`   | User login and JWT issuance      | ❌            |
| GET    | `/api/user`    | Get user profile (JWT required)  | ✅            |
| GET    | `/api/admin`   | Admin-only access                | ✅ (Admin)    |


---

## 🔐 Role-Based Access

Roles are stored in the user schema and validated in middleware:

* `User`: Can access general routes
* `Admin`: Can access protected admin routes

---

## 🧪 API Testing

You can test your API using:

* [Postman](https://www.postman.com/)

---

## 💡 Future Enhancements

* ✉️ Email verification on signup
* 🔁 Forgot/reset password flow
* 🛑 Rate limiting & brute-force protection
* 📜 Swagger API documentation

---

## 🤝 Contributing

We welcome contributions!
Feel free to open issues or submit PRs.

---

## 📄 License

MIT License © Preeti Kumari

