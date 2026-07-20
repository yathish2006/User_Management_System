# User Management System

A full-stack **User Management System** built using **Next.js, FastAPI, and MySQL**. The application provides a clean and responsive interface for managing users with complete CRUD functionality.

---

## Features

- Create new users
- View all users
- Update existing users
- Delete users
- Search users
- Sort table columns
- Pagination
- Card View and Grid View
- Export data (Excel, CSV, JSON, XML, TXT, SQL)
- Print support
- Column visibility
- Duplicate username validation
- Responsive UI
- FastAPI REST API
- MySQL database integration

---

## Tech Stack

### Frontend
- Next.js
- React.js
- Axios
- React Icons
- SheetJS (XLSX)

### Backend
- FastAPI
- SQLAlchemy
- Pydantic
- PyMySQL

### Database
- MySQL

---

## Project Structure

```
User-Management-System
│
├── frontend
│   ├── app
│   ├── components
│   ├── services
│   └── public
│
├── backend
│   ├── routers
│   ├── crud.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── main.py
│   └── requirements.txt
│
└── README.md
```

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yathish2006/User_Management_System.git

cd User_Management_System

```

---

### 2. Backend Setup

Create a virtual environment.

```bash
python -m venv venv
```

Activate it.

#### Windows

```bash
venv\Scripts\activate
```

Install dependencies.

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder.

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=user_management
```

Run the backend.

```bash
uvicorn main:app --reload
```

Backend will be available at

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

### 3. Frontend Setup

Install dependencies.

```bash
npm install
```

Run the frontend.

```bash
npm run dev
```

Open your browser and visit

```
http://localhost:3000
```

---

## Database Schema

| Column | Type |
|----------|------|
| id | Integer |
| username | VARCHAR(50) |
| full_name | VARCHAR(100) |
| role | VARCHAR(30) |
| active | BOOLEAN |

---

## REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/users/` | Get all users |
| POST | `/users/` | Create a new user |
| PUT | `/users/{id}` | Update a user |
| DELETE | `/users/{id}` | Delete a user |

---

## Screenshots

### Dashboard

![Dashboard](image.png)
---

![Dashboard](image-4.png)
---

### Add User

![Add User](image-1.png)
---

### Card View

![Card View](image-2.png)
---

### Grid View

![Grid View](image-3.png)
---

## Future Improvements

- JWT Authentication
- Role-based access control
- User profile images
- Dark mode
- Server-side pagination
- Toast notifications
- Advanced filtering

---

## Author

**Yathish M**

---

## License

This project is developed for educational and learning purposes.
