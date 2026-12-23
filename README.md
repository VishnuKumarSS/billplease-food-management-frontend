# BillPlease

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/billplease.png" alt="BillPlease: the menu with dishes, prices and your bill"></a>

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/billplease-2.png" width="49%" alt="BillPlease: the Manage menu page with price, stock and number sold"></a>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/billplease-3.png" width="49%" alt="BillPlease: your orders, each drawn as a printed bill"></a>
</p>

Robust food management application features role-based access, allowing restaurant owners to authorize workers to manage inventory, view sold items, and handle orders. It includes secure email OTP verification with a 5-minute expiration to ensure authentication. Backend performance is optimized through data pagination, enhancing efficiency. Regular users can manage their cart and orders, with all actions securely authenticated.

> [Backend Server Repository ➡️](https://github.com/VishnuKumarSS/billplease-food-management-backend)

## 🚀 Features
- Registration with an email OTP that expires in 5 minutes
- Menu with prices and the stock left for every dish
- Cart with quantities and a running bill
- Orders page with the full history of your orders
- Admin exclusive features like adding, editing and deleting dishes, and viewing every order
- Pagination for the menu and the orders
- Pages protected by login and by role

## Screenshots

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/menu.png" width="49%" alt="BillPlease: menu with dishes, prices, stock and your bill"></a>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/cart.png" width="49%" alt="BillPlease: cart with three dishes, their quantities and the total"></a>
  <br>Menu (left) and cart (right)
</p>

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/orders.png" width="49%" alt="BillPlease: your orders, each drawn as a printed bill"></a>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/pagination.png" width="49%" alt="BillPlease: the second page of your orders, with buttons for each page"></a>
  <br>Your orders (left) and moving between pages of orders (right)
</p>

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/register.png" width="49%" alt="BillPlease: register page with username, email and password"></a>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/otp-login.png" width="49%" alt="BillPlease: login page that also asks for the code from your email"></a>
  <br>Register (left) and log in with the code from your email (right)
</p>

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/login.png" width="49%" alt="BillPlease: login page with email and password"></a>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/request-otp.png" width="49%" alt="BillPlease: page that emails you a new login code"></a>
  <br>Log in (left) and get a new code (right)
</p>

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/all-orders.png" width="49%" alt="BillPlease: every order, with the name of the person who placed it"></a>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/manage-menu.png" width="49%" alt="BillPlease: manage menu page with price, stock and number sold"></a>
  <br>Every order (left) and manage the menu (right), for admins
</p>

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/add-dish.png" width="49%" alt="BillPlease: empty form for a new dish, with a preview of it on the menu"></a>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/edit-dish.png" width="49%" alt="BillPlease: form for changing a dish, filled in for Masala Dosa"></a>
  <br>Add a dish (left) and edit a dish (right), for admins
</p>

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/not-found.png" width="49%" alt="BillPlease: not found page with a button back to the menu"></a>
  <br>Page not found
</p>

## 📚 What I've learned
- Role-based access in React with protected routes
- Token authentication between a React app and a Django REST API
- OTP verification by email
- Pagination from the backend to the page
- And much more...

## 🗺️ Diagrams
**Flow diagram:**

![BillPlease flow diagram](https://github.com/VishnuKumarSS/Food-Management-System-ReactJS-FE/assets/90044424/51d79e63-6b09-4009-8323-f02c757fd18c)

**Entity relationship diagram:**

![BillPlease entity relationship diagram](https://github.com/VishnuKumarSS/Food-Management-System-ReactJS-FE/assets/90044424/f5b0554f-2f8f-4096-bce4-9063e25a630e)

## ⚡ Main Technologies
<code>JavaScript</code> <code>ReactJS</code> <code>Vite</code> <code>Tailwind CSS</code> <code>React Router</code> <code>Axios</code> <code>Python</code> <code>Django REST Framework</code>

## ⚙️ Installation
```bash
# Clone the repository to your local machine.
git clone https://github.com/VishnuKumarSS/billplease-food-management-frontend.git
```
**Install the required packages:**
```bash
$ npm install
```
## Run the application:
> Start the [backend server](https://github.com/VishnuKumarSS/billplease-food-management-backend) first. The app looks for it at http://localhost:8000.

```bash
$ npm run dev
```
**View the app:**
> Open http://localhost:5173 (or the address shown in your console) in your web browser to view the app.
