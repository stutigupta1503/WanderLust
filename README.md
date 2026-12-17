# 🏡 WanderLust — Simple Airbnb Clone

A lightweight, simplified replica of **Airbnb** built with **Node.js**, **Express**, **MongoDB**, and **EJS**. This project focuses on core full-stack web development fundamentals—allowing users to browse stays, view property details, and manage listings without the complexity of booking engines or payment gateways.


## 🌐 Live Demo

[🔗 Visit WanderLust](https://wanderlust-e1x0.onrender.com)

# 📸 Preview

### All Listings
![All Listings](./preview/All-Listings.png)

### Show Listing
![Show Listing](./preview/Show-Listing.png)

## ✨ Features

- 🔍 **Browse Stays**: View all available property listings with images, titles, and pricing in a clean card layout.
- 🏡 **Property Details**: Inspect individual listings with full descriptions, locations, and pricing.
- 🛠️ **Listing Management (CRUD)**: Create new property listings, edit existing listing details, and delete listings.
- 🖼️ **Default Image Fallback**: Automatically assigns a default property image via Mongoose schema setters if no image URL is provided.
-📱 **Responsive Design**: Clean, mobile-friendly UI styled with Bootstrap and custom CSS.

## 🧰 Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Frontend / Templating**: EJS, HTML5, CSS3, Bootstrap
- **Middleware**: `method-override` (for `PUT` and `DELETE` form requests)

## 📁 Project Structure

```text
WanderLust/
├── init/
│   ├── data.js              # Sample listing data
│   └── index.js             # Database seeding script
├── models/
│   └── listing.js           # Mongoose Listing schema
├── preview/
│   ├── All-Listings.png     # Screenshot of all listings grid
│   └── Show-Listing.png     # Screenshot of single listing details
├── public/
│   ├── css/
│   │   └── style.css        # Custom stylesheet
│   └── js/
│       └── script.js        # Client-side scripts
├── views/
│   ├── includes/
│   │   ├── footer.ejs       # Reusable footer partial
│   │   └── navbar.ejs       # Reusable navigation bar partial
│   ├── layouts/
│   │   └── boilerplate.ejs  # Main EJS layout template
│   └── listings/
│       ├── edit.ejs         # Edit listing form
│       ├── index.ejs        # All listings view
│       ├── new.ejs          # Create new listing form
│       └── show.ejs         # Single listing details view
├── .gitignore
├── app.js                   # Express server & CRUD routes
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) installed on your machine
- [MongoDB](https://mongodb.com) running locally or a MongoDB Atlas URI

### ⚙️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd WanderLust
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start MongoDB**
   Ensure your local MongoDB service is running (default: `mongodb://127.0.0.1:27017/wanderlust`).

4. **Run the application**
   ```bash
   node app.js
   ```

5. **Open in browser**
   Go to `http://localhost:8080/listings` to explore the app.

## Routes

| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/listings` | View all property listings |
| `GET` | `/listings/new` | Form to create a new listing |
| `POST` | `/listings` | Save a new listing to MongoDB |
| `GET` | `/listings/:id` | View details of a single listing |
| `GET` | `/listings/:id/edit` | Form to edit an existing listing |
| `PUT` | `/listings/:id` | Update an existing listing |
| `DELETE` | `/listings/:id` | Delete a listing |

## Future Improvements

- Client-side and server-side form validation
- User reviews and ratings for properties
- User authentication (sign up, login, and listing ownership)


## 👩‍💻 Author

**Stuti Gupta**

- 💻 GitHub: [@stutigupta1503](https://github.com/stutigupta1503)
- 🔗 LinkedIn: [Stuti Gupta](https://www.linkedin.com/in/stuti-gupta1503/)
