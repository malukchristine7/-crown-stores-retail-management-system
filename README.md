# Crown Stores Retail Management System

A full-stack retail management application for managing products, inventory and sales. Built with **HTML, CSS, JavaScript, Node.js, Express.js, EJS and MySQL**.

## Features
- Administrator/staff sign-in with bcrypt password hashing and session authentication
- Dashboard showing product count, stock units, low-stock alerts and today's revenue
- Product catalogue with unique SKU values and stock status
- Sales recording using a database transaction and automatic stock deduction
- Sales history with payment method tracking
- Responsive layout for desktop and mobile

## Technology
Node.js · Express.js · EJS · MySQL · HTML5 · CSS3 · JavaScript

## Requirements
- Node.js 18+
- MySQL 8 or compatible MariaDB
- npm

## Run locally
1. Clone the repository:
   `git clone https://github.com/malukchristine7/-crown-stores-retail-management-system.git`
2. Enter the project folder:
   `cd -crown-stores-retail-management-system`
3. Install dependencies:
   `npm install`
4. Create the database and tables by running `database/schema.sql` in MySQL.
5. Copy `.env.example` to `.env` and enter your MySQL credentials and a long, random session secret.
6. Generate a password hash (replace the example password with one you choose):
   ```bash
   node -e "console.log(require('bcryptjs').hashSync('ChangeMe123!', 12))"
   ```
7. Insert your first administrator in MySQL, replacing the hash with the generated value:
   ```sql
   INSERT INTO users (name,email,password,role)
   VALUES ('Store Administrator','admin@crownstores.com','PASTE_HASH_HERE','admin');
   ```
8. Start the application:
   `npm run dev`
9. Open `http://localhost:3000` and sign in using the administrator email and the password you selected.

## Environment variables
See `.env.example`. Never commit your real `.env` file or production secrets.

## Deployment
Deploy the Node.js app to a host such as Render or Railway and provision a managed MySQL database. Configure the environment variables in the hosting dashboard, run `database/schema.sql` against the production database, and use the port supplied by the host. Add the deployed URL here once deployment is complete.

## Project structure
```
config/       MySQL connection pool
database/     SQL schema
middleware/   Authentication middleware
public/       CSS and browser JavaScript
routes/       Authentication, dashboard, products and sales
views/        EJS pages and shared partials
server.js     Express application entry point
```

## Future improvements
Customer management, product editing, advanced reporting, audit logs, automated tests and production-grade session storage are not yet included in this first version.
