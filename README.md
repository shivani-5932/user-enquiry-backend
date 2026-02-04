# User Enquiry Backend API

A beginner-friendly  **RESTful Backend API** built using **Node.js, Express.js, and MongoDB**.  
This project handles **User Enquiry management** and demonstrates complete **CRUD operations**, clean backend architecture, and real-world backend practices.

This is my **first backend project**, built to strengthen my understanding of backend development fundamentals.

---

## 🚀 Features

- Insert a user enquiry
- View all enquiries
- Update enquiry details
- Delete an enquiry
- MongoDB schema validation
- Proper MVC folder structure
- Environment variable support using `.env`
- Clean & scalable codebase

---

## 🛠 Tech Stack

- **Node.js** – Runtime environment
- **Express.js** – Web framework
- **MongoDB** – NoSQL Database
- **Mongoose** – ODM for MongoDB
- **dotenv** – Environment variables
- **Nodemon** – Development auto-restart

---

## 📂 Folder Structure

Server/
│
├── controllers/
│ └── userEnquiry.js
│
├── models/
│ └── enquiry.model.js
│
├── routes/
│ └── enquiryRoutes.js
│
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── package-lock.json

---

## ⚙️ Installation & Setup

1️⃣ Clone the repository
git clone https://github.com/shivani-5932/user-enquiry-backend.git
2️⃣ Go to project directory
cd user-enquiry-backend/Server
3️⃣ Install dependencies
npm install 

---

🔐 **Environment Variables**
Create a .env file in the Server folder and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
⚠️ **Important**:
.env file is ignored using .gitignore for security reasons.

▶️**Run the Server**
Production mode
npm start
Development mode
npm run dev
__Server will run on__:

http://localhost:5000

**📌 API Endpoints**
Method	Endpoint	Description
POST	/api/enquiry	Create a new enquiry
GET	/api/enquiry	Get all enquiries
GET	/api/enquiry/:id	Get enquiry by ID
PUT	/api/enquiry/:id	Update enquiry
DELETE	/api/enquiry/:id	Delete enquiry

**🧪 Sample Enquiry Data** (JSON)
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "#######847",
  "message": "I want more information about your services"
}

**🎯 Learning Objectives**
This project helped me learn:

_How backend APIs work_

_REST API design principles_

_MongoDB schema & validation_

_Express routing & controllers_

_Environment variable management_

_Git & GitHub workflow_

_Real-world backend project structure_

__👩‍💻 Author__
Shivani Emanuel
Backend Developer (Student)

**📈 Future Enhancements**
JWT Authentication

Input validation using Joi / Zod

Pagination & filtering

API documentation using Swagger

Deployment (Render / Railway)

🤍 **Note**
This project is created for learning and practice purposes.
Feedback, suggestions, and improvements are always welcome!

