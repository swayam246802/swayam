from flask import Flask, render_template, request
from datetime import datetime, timedelta

app = Flask(__name__)

def generate_timetable(subjects, start_date, end_date):
    start = datetime.strptime(start_date, "%Y-%m-%d")
    end = datetime.strptime(end_date, "%Y-%m-%d")

    total_days = (end - start).days + 1

    total_difficulty = sum(
        topic["difficulty"]
        for subject in subjects
        for topic in subject["topics"]
    )

    timetable = []
    current_day = start

    for subject in subjects:
        for topic in subject["topics"]:
            allocated_days = max(
                1,
                round((topic["difficulty"] / total_difficulty) * total_days)
            )

            for _ in range(allocated_days):
                if current_day <= end:
                    timetable.append({
                        "date": current_day.strftime("%d %b %Y"),
                        "subject": subject["name"],
                        "topic": topic["name"]
                    })
                    current_day += timedelta(days=1)

    return timetable


@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        start_date = request.form["start_date"]
        end_date = request.form["end_date"]

        subjects = []

        for i in range(1, 4):
            subject_name = request.form[f"subject{i}"]
            topics = []

            for j in range(1, 3):
                topic_name = request.form[f"subject{i}_topic{j}"]
                difficulty = int(request.form[f"subject{i}_difficulty{j}"])

                topics.append({
                    "name": topic_name,
                    "difficulty": difficulty
                })

            subjects.append({
                "name": subject_name,
                "topics": topics
            })

        timetable = generate_timetable(subjects, start_date, end_date)

        return render_template("result.html", timetable=timetable)

    return render_template("index.html")


if __name__ == "__main__":
    app.run(debug=True)