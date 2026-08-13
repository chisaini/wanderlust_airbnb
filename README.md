# Wanderlust

### A Full-Stack Airbnb-Inspired Vacation Rental Platform

![Node.js](https://img.shields.io/badge/Node.js-22.x-green)
![Express.js](https://img.shields.io/badge/Express.js-4.x-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-purple)
![License](https://img.shields.io/badge/License-MIT-blue)

A full-stack Airbnb-inspired web application where users can discover, create, edit, and review vacation rental listings. The application features secure user authentication, image uploads using Cloudinary, interactive maps powered by Mapbox, and a responsive user interface built with Bootstrap.

---

## 🌐 Live Demo

**Website:**
https://wanderlust-airbnb-t1xz.onrender.com/

## ✨ Features

* 🔐 Secure User Authentication (Sign Up, Login & Logout)
* 🏠 Create, Read, Update & Delete Property Listings
* ☁️ Upload Images using Cloudinary
* 🗺️ Interactive Location Search with Mapbox Geocoding
* ⭐ Add and Delete Reviews
* 👤 Authorization (Only owners can edit/delete their listings)
* 💬 Flash Messages for User Feedback
* 📱 Fully Responsive UI
* 🔒 Secure Session Management
* 🏗️ MVC Architecture
* 🚀 Deployed on Render

---

## 🛠️ Tech Stack

| Category           | Technologies                                  |
| ------------------ | --------------------------------------------- |
| **Frontend**       | HTML5, CSS3, Bootstrap 5, JavaScript, EJS     |
| **Backend**        | Node.js, Express.js                           |
| **Database**       | MongoDB Atlas, Mongoose                       |
| **Authentication** | Passport.js, Passport Local, Express Session  |
| **Cloud Storage**  | Cloudinary, Multer, Multer Storage Cloudinary |
| **Maps**           | Mapbox Geocoding API                          |
| **Architecture**   | MVC (Model-View-Controller)                   |

---

## 🏗️ Project Architecture

The project follows the **MVC (Model-View-Controller)** architecture to ensure clean code organization and maintainability.

```
wanderlust/
│
├── controllers/
├── middleware.js/
├── models/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
├── routes/
├── utils/
├── views/
│   ├── includes/
│   ├── layouts/
│   └── listings/
├── cloudConfig.js
├── app.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/chisaini/wanderlust_airbnb.git
```

### Navigate into the project

```bash
cd wanderlust_airbnb
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_access_token
```

### Start the application

```bash
npm start
```

For development:

```bash
nodemon app.js
```

---

## 📂 Key Functionalities

### 🔐 Authentication

* User Registration
* Secure Login
* Logout
* Password Hashing using Passport.js
* Session-based Authentication

### 🏠 Listings

* Create New Listings
* View Listings
* Edit Listings
* Delete Listings
* Upload Images to Cloudinary

### ⭐ Reviews

* Add Reviews
* Delete Reviews
* Rating Support

### 🗺️ Maps

* Convert entered locations into coordinates using Mapbox Geocoding.
* Store geographic coordinates in MongoDB.
* Display location information for every listing.

---

## 📦 Major Packages Used

* Express.js
* Mongoose
* Passport.js
* Passport Local
* Passport Local Mongoose
* Express Session
* Connect-Mongo
* Connect-Flash
* Multer
* Cloudinary
* Multer Storage Cloudinary
* Joi
* Method Override
* EJS
* EJS Mate
* Mapbox SDK

---

## 🚀 Challenges Faced

During development, several real-world challenges were encountered and resolved, including:

* Integrating Passport.js authentication with Express sessions.
* Uploading and managing images using Cloudinary.
* Configuring MongoDB Atlas for local development and production deployment.
* Implementing secure authorization to ensure only listing owners can edit or delete their listings.
* Converting user-entered locations into geographic coordinates using the Mapbox Geocoding API.
* Managing environment variables securely for deployment on Render.

---

## 📚 Learning Outcomes

This project strengthened practical knowledge of:

* Full-Stack Web Development
* MVC Architecture
* RESTful Routing
* Authentication & Authorization
* MongoDB Relationships
* Mongoose ODM
* Session Management
* Middleware
* Image Upload & Cloud Storage
* Environment Variables
* Error Handling
* Deployment with Render

---

## 🔮 Future Improvements

* ❤️ Wishlist / Favorites
* 📅 Booking System
* 💳 Stripe Payment Integration
* 🔍 Advanced Search & Filters
* 👤 User Profiles
* 🛎️ Property Categories
* 🔔 Email Notifications
* 📊 Admin Dashboard
* 💬 Real-Time Chat
* 📈 Image Optimization & Lazy Loading

---

## 👨‍💻 Author

**Chirag Saini**

* GitHub: https://github.com/chisaini
* LinkedIn: https://www.linkedin.com/in/chirag-saini-a0a0952b1/

---

## 📄 License

This project was developed for educational and portfolio purposes. It is inspired by Airbnb and is not affiliated with, endorsed by, or associated with Airbnb in any way.

---

### ⭐ If you found this project interesting, consider giving it a star on GitHub!
