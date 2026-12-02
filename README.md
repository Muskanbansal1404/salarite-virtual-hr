# Salarite Virtual HR Dashboard

## Overview

A mini ATS and Virtual HR Management System where employers assign tasks, Virtual HR updates task progress, and interviews can be scheduled.

---

## Features

- Employer Task Assignment
- Virtual HR Task Updates
- Interview Scheduling
- Status Tracking
- SQLite Database
- FastAPI Backend
- React Frontend

---

## Tech Stack

### Frontend

- React
- Material UI
- Axios
- React Router

### Backend

- FastAPI
- SQLAlchemy

### Database

- SQLite

---

## Run Backend

```bash
cd salarite-backend

pip install -r requirements.txt

python -m uvicorn main:app --reload
```

## Run Frontend

```bash
cd salarite-frontend

npm install

npm run dev
```

---

## Workflow

Employer → Assign Task

Virtual HR → Update Status

Employer → Track Progress

Virtual HR → Schedule Interview

Employer → Monitor Updates

---

## Demo Credentials

No authentication required.