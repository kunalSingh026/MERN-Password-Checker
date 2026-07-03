# 🔐 MERN Password Strength Checker

A modern full-stack **MERN** application that analyzes password strength in real time using the **zxcvbn** algorithm. The application provides instant feedback, estimated crack time, security suggestions, and an interactive UI with smooth animations.

---

## ✨ Features

- 🔒 Real-time password strength analysis
- 📊 Strength score from **0–4**
- 🎯 Password improvement suggestions
- ✅ Password requirement checklist
- ⏱️ Estimated password crack time
- 🎨 Beautiful responsive UI
- ⚡ Framer Motion animations
- 🌐 REST API powered by Express.js

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Axios
- Framer Motion
- CSS3

### Backend
- Node.js
- Express.js
- zxcvbn

---

## 📂 Project Structure

```
password-strength-checker/
│
├── backend/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/password-strength-checker.git

cd password-strength-checker
```

---

## 📦 Backend Setup

```bash
cd backend

npm install

node server.js
```

The backend will start at:

```
http://localhost:5000
```

---

## 💻 Frontend Setup

Open another terminal.

```bash
cd frontend

npm install

npm start
```

The React application will run at:

```
http://localhost:3000
```

---

## 🔌 API Endpoint

### Check Password Strength

**POST**

```
/api/password/check
```

### Request Body

```json
{
  "password": "MyStrongPassword123!"
}
```

### Sample Response

```json
{
  "score": 4,
  "strength": "Strong",
  "feedback": {
    "warning": "",
    "suggestions": []
  },
  "crackTime": "centuries"
}
```

---

## 📸 Preview

> Add screenshots or a demo GIF here.

```
/screenshots/home.png
/screenshots/demo.gif
```

---

## 🎯 Future Improvements

- Password history checker
- Dark / Light mode
- Generate secure passwords
- Copy password button
- Have I Been Pwned API integration
- Authentication support
- Password entropy visualization

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push your branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Kunal Singh**

- GitHub: https://github.com/your-username
- LinkedIn: https://linkedin.com/in/your-profile

---

⭐ If you found this project helpful, don't forget to **star the repository!**
