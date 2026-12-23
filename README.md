# BillPlease

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/billplease.png" alt="BillPlease: the menu with dishes, prices and your bill"></a>

<p>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/billplease-2.png" width="49%" alt="BillPlease: the Manage menu page with price, stock and number sold"></a>
  <a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/billplease-3.png" width="49%" alt="BillPlease: your orders, each drawn as a printed bill"></a>
</p>

Robust food management application features role-based access, allowing restaurant owners to authorize workers to manage inventory, view sold items, and handle orders. It includes secure email OTP verification with a 5-minute expiration to ensure authentication. Backend performance is optimized through data pagination, enhancing efficiency. Regular users can manage their cart and orders, with all actions securely authenticated.

> [Backend Server Repository ➡️](https://github.com/VishnuKumarSS/billplease-food-management-backend)

## Client side configurations

#### 1. Install npm packages:
```bash
npm i
```

#### 2. Run development server:
```bash
npm run dev
```

# Flow Diagram
![Food Management System drawio 1](https://github.com/VishnuKumarSS/Food-Management-System-ReactJS-FE/assets/90044424/51d79e63-6b09-4009-8323-f02c757fd18c)

# Entity Relationship Diagram
![Food Management System ER diagram 1](https://github.com/VishnuKumarSS/Food-Management-System-ReactJS-FE/assets/90044424/f5b0554f-2f8f-4096-bce4-9063e25a630e)

# Screenshots

## Pagination for specific pages with complete backend implementation (Homepage, Orders section)
<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/pagination.png" alt="The second page of your orders, with buttons for each page"></a>

## Registration/Login flow
> Register Page

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/register.png" alt="Register page with username, email and password"></a>

> Login with OTP (First Time)

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/otp-login.png" alt="Login page that also asks for the code from your email"></a>

> Login page

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/login.png" alt="Login page with email and password"></a>

> Request New OTP

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/request-otp.png" alt="Page that emails you a new login code"></a>

## OTP Authenticated users can view
> Homepage (With food items)

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/menu.png" alt="Menu with dishes, prices, stock and your bill"></a>

> Their Cart with items

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/cart.png" alt="Cart with three dishes, their quantities and the total"></a>

> Orders page 

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/orders.png" alt="Your orders, each drawn as a printed bill"></a>

## Admin Features:

### View every order (Including the orders made by themselves)
<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/all-orders.png" alt="Every order, with the name of the person who placed it"></a>

### Manage Food Items (Add, Edit and Delete)

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/manage-menu.png" alt="Manage menu page with price, stock and number sold"></a>

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/add-dish.png" alt="Empty form for a new dish, with a preview of it on the menu"></a>

<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/edit-dish.png" alt="Form for changing a dish, filled in for Masala Dosa"></a>

## Not found page (For unmatching routes) 
<a href="https://github.com/VishnuKumarSS/billplease-food-management-frontend"><img src="docs/images/screens/not-found.png" alt="Not found page with a button back to the menu"></a>
