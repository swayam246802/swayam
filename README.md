# 📚 Smart Study Planner

A simple **Flask-based study timetable generator** that helps students allocate topics over a date range based on their difficulty levels.  
This app lets users input subjects, topics, and difficulty values — then produces a personalized study schedule.

---

## 🚀 Project Overview

The **Smart Study Planner** is a lightweight web application built with **Python** and **Flask**. It helps users design a study timetable that distributes topic study days according to difficulty levels.

- 🧠 Prioritizes topics based on difficulty
- 📅 Generates a timetable between chosen dates
- 🧪 Simple and beginner-friendly project

---

## 🛠️ Tech Stack

This project is built using:

| Technology | Purpose |
|------------|---------|
| Python | Backend logic and routing |
| Flask | Web framework |
| HTML/CSS | Frontend template rendering |
| Jinja2 | Flask template engine |

---

## 📋 Features

👍 Allow users to specify up to 3 subjects  
📌 Each subject can have 2 topics  
🧮 Difficulty based scheduling  
📆 Generates a day-by-day timetable  
📈 Easy to understand output page

---

## 📁 Project Structure
temp1/
├── app.py
├── templates/
│ ├── index.html
│ └── result.html
├── static/ ← (optional for CSS/images)
└── README.md ← (this file


---

## 🧩 How It Works

1. The user opens the homepage form  
2. They enter:
   - Start date & end date
   - Subjects & topics
   - Difficulty (integer) for each topic  
3. The app evenly divides the total days based on topic difficulty  
4. The timetable is shown with assigned dates

---

## 📥 How to Run Locally

### 🔹 Prerequisites

✔ Python (3.7 or higher)  
✔ Flask installed (`pip install flask`)
