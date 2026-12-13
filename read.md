# Expense Tracker

A full-stack personal finance management application built using **FastAPI, Python, SQLite, SQLAlchemy, and JavaScript**. It helps users track their daily income and expenses, manage transactions, and monitor their overall financial balance through a simple dashboard.

## Project Overview

Managing daily expenses manually can be difficult. This application provides a centralized platform where users can record income and expenses, view transaction history, update or delete transactions, and filter records based on different criteria.

The application uses JWT-based authentication to protect user accounts and ensure that each user can access their own financial records.

## Key Features

- **User Registration:** Create a new account.
- **User Authentication:** Secure login using JWT authentication.
- **Dashboard:** View total income, total expenses, and available balance.
- **Add Transactions:** Record income and expense transactions.
- **Transaction History:** View all recorded transactions.
- **Edit Transactions:** Update existing transaction details.
- **Delete Transactions:** Remove unwanted transactions.
- **Transaction Filtering:** Filter records by category, transaction type, and amount range.
- **Logout:** Securely end the user session.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| SQLite | Database |
| SQLAlchemy | ORM and database operations |
| JWT | Authentication and authorization |
| HTML5 | Frontend structure |
| CSS3 | Styling and layout |
| JavaScript | Frontend logic and API integration |
| Git | Version control |

## Project Architecture

The application follows a client-server architecture.

1. **Frontend:** HTML, CSS, and JavaScript provide the user interface.
2. **Backend:** FastAPI handles API requests, authentication, and business logic.
3. **Database:** SQLite stores user information and transaction records.
4. **ORM:** SQLAlchemy manages communication between the backend and database.
5. **Authentication:** JWT tokens are used to protect user-specific API endpoints.

## Project Structure

```text
expense-tracker/
│
├── routers/
│   ├── expenses.py
│   └── users.py
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── script.js
│   ├── style.css
│   └── css/
│       ├── base.css
│       ├── components.css
│       └── layout.css
│
├── models.py
├── schemas.py
├── database.py
├── main.py
├── requirements.txt
├── expenses.db
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd expense-tracker
```

### 2. Create a Virtual Environment

```bash
python -m venv myenv
```

### 3. Activate the Virtual Environment

For Linux/macOS:

```bash
source myenv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Start the Backend Server

```bash
python -m uvicorn main:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

### 6. Start the Frontend Server

Open another terminal:

```bash
cd frontend
python -m http.server 5500
```

Open the application in your browser:

`http://127.0.0.1:5500`

### 7. API Documentation

FastAPI automatically provides interactive API documentation.

`http://127.0.0.1:8000/docs`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Authenticate a user |
| GET | `/expenses/` | Retrieve transactions |
| POST | `/expenses/` | Add a transaction |
| PUT | `/expenses/{expense_id}` | Update a transaction |
| DELETE | `/expenses/{expense_id}` | Delete a transaction |
| GET | `/expenses/summary` | Retrieve dashboard summary |

*Note: Authentication is required for protected transaction endpoints.*

## Security

- JWT-based authentication.
- Password hashing for secure password storage.
- Protected API endpoints.
- User-specific transaction access.
- Authorization checks to prevent access to another user's transactions.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs using FastAPI.
- Designing and managing relational databases.
- Using SQLAlchemy ORM.
- Implementing JWT authentication.
- Integrating frontend applications with backend APIs.
- Performing CRUD operations.
- Implementing filtering and query parameters.
- Debugging and testing a full-stack application.

## Future Improvements

- Data visualization and financial analytics.
- Monthly budgeting functionality.
- Export transactions to CSV or PDF.
- Cloud deployment and online accessibility.

## Author

**Sonu Kumar**

GitHub: [Add your GitHub Profile URL](https://github.com/)

LinkedIn: [Add your LinkedIn Profile URL](https://linkedin.com/)

---

**Project:** Expense Tracker  
**Category:** Full-Stack Web Development  
**Status:** Completed