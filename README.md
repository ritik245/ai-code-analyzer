# 🤖 AI Code Analyzer

An AI-powered web application that analyzes code snippets and provides simple, beginner-friendly explanations using modern LLM APIs.

---

## 🚀 Features

* 🔍 Analyze code snippets instantly
* 🧠 AI-generated explanations in simple language
* ⚡ Fast and responsive UI
* 🌐 Full-stack Next.js application
* 🔐 Secure API handling using environment variables

---

## 🛠️ Tech Stack

* **Frontend:** Next.js, React, Tailwind CSS
* **Backend:** Next.js API Routes
* **AI API:** OpenRouter (LLM integration)
* **Language:** TypeScript

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-code-analyzer.git
cd ai-code-analyzer
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Add environment variables

Create a `.env.local` file in the root:

```env
OPENROUTER_API_KEY=your_api_key_here
```

---

### 4. Run the development server

```bash
npm run dev
```

Open 👉 http://localhost:3000

---

## 🔐 Environment Variables

| Variable           | Description            |
| ------------------ | ---------------------- |
| OPENROUTER_API_KEY | API key for OpenRouter |

---

## 📂 Project Structure

```
src/
 ├── app/
 │   ├── api/
 │   │   └── analyze/route.ts   # Backend API
 │   ├── page.tsx               # Frontend UI
```

---

## ⚠️ Notes

* Do NOT commit `.env.local` (contains API key)
* Use `.env.example` for sharing environment structure
* Free API models may have rate limits

---

## 🚀 Future Improvements

* 📁 File upload support
* 🌙 Dark mode toggle
* 📊 Code complexity analysis
* 🔗 GitHub repo analyzer
* 🎨 Improved UI/UX

---

## 🤝 Contributing

Feel free to fork this repo and submit pull requests!

---

## 📄 License

This project is open-source and available under the MIT License.

---

## ⭐ Acknowledgements

* OpenRouter API
* Next.js
* React

---

## 💡 Author

Made with ❤️ by Ritik Raj
