# FestPass – College Festival Session Booking System

FestPass is a full-stack web application designed to simplify session reservations during college festivals. It allows students to explore festival events, reserve sessions, manage their bookings and track reservation statuses. Staff members can manage festival sessions through a dedicated dashboard.

## Features

### Student Features
- Student registration and login.
- Browse available festival sessions.
- Filter sessions by day and venue.
- View session details, timings and available seats.
- Reserve festival sessions.
- View personal booking history.
- Cancel existing reservations.
- Track booking statuses:
  - Upcoming
  - Ongoing
  - Completed
  - Cancelled
- View profile information and booking statistics.

### Staff Features
- Dedicated staff login.
- Staff dashboard.
- Create new festival sessions.
- Edit existing session details.
- Manage festival session information.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, Django |
| API | Django REST Framework |
| Database | PostgreSQL (Neon) |
| Frontend Hosting | Vercel |
| Backend Hosting | Railway |
| Version Control | Git and GitHub |

## Application Architecture

The frontend communicates with the Django REST Framework backend through API requests.

The backend handles authentication, session management, booking operations and validation. PostgreSQL stores the application data.

## Live Deployment

- **Website:** https://fest-pass-omega.vercel.app/
- **Backend API:** https://festpass-production-30c6fbf9.up.railway.app/api/sessions/

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/navamianair/FestPass.git
cd FestPass
```

### 2. Set up the backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment and install dependencies:

```bash
pip install -r requirements.txt
```

Configure the required Django environment variables, including `DJANGO_SECRET_KEY`, and configure the database and CORS settings.

Run migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

### 3. Run the frontend

From the repository root, start a local HTTP server:

```bash
py -m http.server 5501
```

Open:

```text
http://127.0.0.1:5501/frontend/login.html
```

For local development, configure the frontend API base URL to point to the local Django backend.

## Repository Structure

```text
FestPass/
│
├── backend/
│   ├── bookings/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   │
│   ├── config/
│   │   └── settings.py
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── schedule.html
│   ├── staff.html
│   ├── api.js
│   ├── main.js
│   └── styles.css
│
└── README.md
```

## Developer

Developed as an individual full-stack web development project.

**GitHub:** https://github.com/navamianair/FestPass
