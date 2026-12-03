from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session

from database import SessionLocal, engine
from models import Task
import models
from schemas import TaskCreate

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/tasks")
def get_tasks():

    db = SessionLocal()

    try:
        return db.query(Task).all()

    finally:
        db.close()

@app.post("/tasks")
def create_task(task: TaskCreate):

    db = SessionLocal()

    existing = db.query(Task).filter(
        Task.title == task.title,
        Task.candidate_name == task.candidate_name
    ).first()

    if existing:
        return {
            "message": "Task already exists"
        }

    new_task = Task(
        title=task.title,
        candidate_name=task.candidate_name,
        priority=task.priority,
        status=task.status
    )

    db.add(new_task)
    db.commit()

    return {
        "message": "Task Created"
    }

@app.put("/tasks/{task_id}")
def update_task(task_id: int, data: dict):

    db = SessionLocal()

    task = db.query(Task).filter(Task.id == task_id).first()

    task.status = data["status"]

    db.commit()

    return {"message": "updated"}

@app.post("/interviews")
def schedule_interview(data: dict):

    db = SessionLocal()

    task = db.query(Task).filter(
        Task.id == data["task_id"]
    ).first()

    if task:
        task.status = "Interview Scheduled"
        db.commit()

    return {
        "message": "Interview Scheduled"
    }

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):

    db = SessionLocal()

    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    if not task:
        return {
            "message": "Task not found"
        }

    db.delete(task)

    db.commit()

    return {
        "message": "Deleted"
    }

@app.get("/")
def home():
    return {
        "status": "Running",
        "project": "Salarite Virtual HR ATS"
    }

baseURL: "https://salarite-virtual-hr-production-67d979c2.up.railway.app"