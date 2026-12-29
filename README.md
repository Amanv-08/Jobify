# 💼 Jobify – MERN Stack Job Portal

A full-stack job portal built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)** that connects job seekers with recruiters through a modern, responsive and user-friendly platform.

Jobify allows job seekers to explore job opportunities, manage their profiles, upload resumes and track applications, while recruiters can publish job openings, manage applicants and monitor recruitment activity through an interactive dashboard.

---

## 🌟 Features

### 👤 Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication using HTTP-only cookies.
- Persistent login sessions.
- Role-based access control for job seekers and recruiters.
- Protected routes.

### 🔍 Job Management
- Browse available job opportunities.
- Search and filter jobs.
- View detailed job descriptions.
- Recruiters can create, edit and delete job listings.
- Job pagination.

### 📌 Saved Jobs
- Save interesting job opportunities.
- View all saved jobs in one place.
- Remove jobs from saved listings.

### 📄 Application Management
- Apply for available jobs.
- Track submitted applications.
- View application status.
- Application timeline.

### 🏢 Recruiter Dashboard
- View total jobs and applicants.
- Manage published job listings.
- View applicants for individual jobs.
- Review applicant information and resumes.
- Update application statuses.
- Visualize application statistics.

### 📊 Analytics & Charts
- Application status chart.
- Monthly application statistics.
- Dashboard statistics using Recharts.

### 🔔 Notifications
- Receive application-related notifications.
- View unread notification count.
- Mark notifications as read.

### 👨‍💻 User Profile
- View and update profile information.
- Manage skills and personal details.
- Upload PDF resumes.
- View uploaded resumes.

### 📱 Responsive Design
- Responsive layouts for desktop, tablet and mobile.
- Mobile-friendly navigation.
- Modern dark-themed user interface.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS v4
- React Router DOM
- Axios
- Recharts
- Lucide React
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- CORS

### Other Tools & Services
- Git & GitHub
- ImageKit (file and resume management)
- Vercel (frontend hosting)
- Render (backend hosting)

---

## 📂 Project Structure

```text
Jobify/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── server.js
│   │   └── app.js
│   │
│   ├── .env (local only, not committed)
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │ 
│   ├── public/
│   ├── .env (local only, not committed)
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run Jobify locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Amanv-08/Jobify.git
```

Navigate into the project:

```bash
cd Jobify
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

Add the following environment variables:

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_strong_jwt_secret

CLIENT_URL=http://localhost:5173

NODE_ENV=development

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key

IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key

IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

**Important:**
- Replace the placeholder values with your actual credentials.
- Create a MongoDB database using MongoDB Atlas or a local MongoDB instance.
- Configure ImageKit credentials for file and resume management.
- Never share or commit your `.env` file.

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for JWT signing |
| `CLIENT_URL` | Frontend origin allowed by CORS |
| `NODE_ENV` | Application environment |
| `IMAGEKIT_PUBLIC_KEY` | ImageKit public key |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit URL endpoint |
| `VITE_API_URL` | Backend base URL for frontend API requests |

**Security Note:** Environment variables containing secrets must never be exposed publicly or committed to GitHub. Only public configuration values should use the Vite `VITE_` prefix.

---

## ▶️ Available Scripts

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Start development server using Nodemon |
| `npm start` | Start backend server |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint checks |

---

## 🔒 Security

Jobify implements several security-related practices:

- Password hashing using bcryptjs.
- JWT authentication.
- HTTP-only authentication cookies.
- Role-based authorization.
- Protected frontend routes.
- Credential-enabled CORS configuration.
- Environment-based secret management.

---

## 🚀 Deployment

The application is deployed and accessible online.

| Service | Purpose |
|---|---|
| Vercel | Frontend hosting |
| Render | Backend hosting |
| MongoDB Atlas | Cloud database |
| ImageKit | File and resume management |

### Live Application

- **Frontend:** https://jobify-career.vercel.app
- **Backend API:** https://jobify-rdf8.onrender.com

---

## 🧪 Testing

The following application workflows have been tested:

- User registration and login.
- Authentication persistence and logout.
- Job creation, editing and deletion.
- Job search and pagination.
- Job applications and status updates.
- Saved jobs.
- Notifications.
- Profile updates and resume uploads.
- Recruiter dashboard and analytics.
- Role-based access control.
- Responsive layouts.
- Production frontend build.
- Backend server and database connection.

---

## 🔮 Future Improvements

- Advanced job recommendation system.
- Email notifications.
- Improved search and filtering.
- More detailed recruiter analytics.
- Additional performance optimizations.

---

## 👨‍💻 Author

**Aman Verma**

Full Stack Developer | MERN Stack

GitHub: [Amanv-08](https://github.com/Amanv-08)

Linkedin: [Amanv08](https://www.linkedin.com/in/amanv08/)

---

## 📄 License

This project is currently available for learning and portfolio demonstration purposes.

A formal open-source license can be added when required.

---

⭐ If you find this project interesting, consider giving it a star on GitHub!

**Built with ❤️ using the MERN Stack.**