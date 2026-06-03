# Spring Boot Microfinance Backend

This is the fully operational, production-ready **Java Spring Boot Backend** for the Microfinance Management System. It handles real persistent database states, user registrations, and secure **verification emails** with fallbacks.

---

## 🛠️ Tech Stack & Features

- **Java JDK 17+**
- **Spring Boot 3.2.5** (Spring Web MVC, JPA, Validation, JavaMail Sender)
- **H2 In-Memory Database** (stores routes, clients, collections, and users)
- **CORS Configured** (ready to connect with your Vite React frontend)
- **Automatic Seed Engine**: Automatically seeds default verified users (`admin`/`password123`), 3 routes, 6 active clients, and initial transactions on boot.
- **Fail-Safe Verification Loop**: Dispatches verification links to the user's email. If no SMTP server is configured or the connection fails, the **activation URL is printed directly to the system terminal console** so you can click and verify immediately!

---

## 🚀 How to Run the Backend

### Prerequisites
1. Ensure **Java JDK 17** (or higher) is installed on your computer.
2. Ensure **Maven** is installed globally, OR open the project directly in your preferred IDE (IntelliJ IDEA, Eclipse, VS Code) which will auto-resolve dependencies.

### Step-by-Step Launch
1. Open your terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Run the Spring Boot application using Maven:
   ```bash
   mvn spring-boot:run
   ```
3. The server will start up on **`http://localhost:8080`**.

---

## 📬 Testing the Email Verification Flow

1. Open your web browser to the frontend panel at `http://localhost:5173`.
2. Click **Sign Up** and register a new user account (e.g. username: `karthik`, email: `karthik@gmail.com`).
3. Click **Confirm & Register** on the Privacy Policy disclaimer.
4. Try to log in with `karthik` and your password on the Login panel.
5. An **amber alert banner** will block the login, stating that **email verification is pending**.
6. Switch back to your **Spring Boot Java Server Terminal**. You will see a beautiful printed box containing the activation link:
   ```text
   ==========================================================================
   📬 SIMULATED VERIFICATION EMAIL DISPATCH:
   To: karthik@gmail.com
   Subject: Verify Your Account - MicroFinance Manager
   Click the link below to verify your account:
   👉 http://localhost:8080/api/auth/verify?token=7c77c688-6625-4b0d-9b16-950efef97fbd
   ==========================================================================
   ```
7. **Click or Copy-paste the verification URL** in your browser.
8. The backend will verify the token in the database, activate the account, and automatically **redirect you back to your React app** at `http://localhost:5173/?verified=true`!
9. The React app will capture the redirect and show a **green success toast** notifying you that activation succeeded.
10. Enter your credentials and click **Login**—you are successfully verified and logged in!

---

## 🛢️ H2 Database Web Console

While the server is running, you can audit the live SQL tables and data in your browser:
- **URL:** `http://localhost:8080/h2-console`
- **JDBC URL:** `jdbc:h2:mem:microfinancedb`
- **Username:** `sa`
- **Password:** `password`
- Click **Connect** to query, edit, and view tables for `users`, `routes`, `clients`, and `collections`!
