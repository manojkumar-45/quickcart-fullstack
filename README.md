# 🛒 QuickCart — eCommerce Web Application

QuickCart is a modern, fast, and fully responsive eCommerce Web Application built using
React + Spring Boot + MySQL.

Users can browse products, add them to the cart, place orders, and all order details are securely stored in MySQL.

This project delivers a smooth shopping experience with a clean UI and a powerful backend — perfect for learning, portfolio, and real-world use.

---
## 🌟 Features

✔ Browse and view available products

✔ Add products to cart

✔ Update cart quantities instantly

✔ Place orders with customer details

✔ Orders saved directly into MySQL

✔ Fast and secure backend using Spring Boot

✔ Modern frontend built with React + Vite

✔ Fully responsive design

✔ Real-time cart update and total calculation

---

## 🛠️ Technologies Used

### Frontend

- React JS

- Axios

- React Router DOM

- CSS

### Backend

- Spring Boot

- Spring Web

- Spring Data JPA

- Hibernate

- Lombok

### Database

- MySQL 8+

---

## ⚙️ Setup Guide — How to Run QuickCart App

Follow these steps to run the project on your system.

### 🗄️ 1. Create Database in MySQL

Open your MySQL command line or MySQL Workbench and create the database:

```
CREATE DATABASE quickcart_db;
```

Make sure your MySQL server is running properly.

---

### ⚙️ 2. Configure Backend (Spring Boot)

Open the backend project in IntelliJ IDEA or any IDE.

Navigate to:

```
src/main/resources/application.properties
```

Update your MySQL username and password:

```
spring.datasource.url=jdbc:mysql://localhost:3306/quickcart_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Save the file.

---

### ▶️ 3. Run the Backend Server

In your IDE:

- Open the main Spring Boot application class

- Click Run

- Once started successfully, the backend will be running at:

```
http://localhost:8080
```

You can now test backend APIs using Postman if needed.

---

### 💻 4. Setup Frontend (React)

Open the frontend folder in VS Code or Terminal:

```
cd qc-frontend
```

Install all required packages:
```
npm install
```

Start the React development server:
```
npm run dev
```

The frontend will run at:
```
http://localhost:5173
```
---

### 🛒 5. Launch the Application

Open the frontend URL in your browser — your QuickCart eCommerce App is now ready to use!

You can now:

- Browse products

- Add items to your cart

- Update quantities

- Enter customer details and place orders

- All orders will be saved automatically in MySQL

---

### ⭐ Why Choose QuickCart?

🛒 Smooth Shopping Experience
Fast, clean, and user-friendly shopping flow.

⚡ High Performance
React + Vite ensures lightning-fast UI rendering.

🧩 Reliable Backend
Spring Boot provides a secure and scalable API.

🗄️ Persistent Storage
All orders and customer data are stored safely in MySQL.

🎨 Modern UI Design
A clean and attractive interface that feels like a real eCommerce platform.
