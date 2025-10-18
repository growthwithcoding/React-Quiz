# Open Trivia Quiz (React + Vite)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Single-question multiple-choice quiz using the [Open Trivia Database](https://opentdb.com/).

## Screenshot

![Winning Result](public/win.png)

## Quick Start

```bash
# Windows PowerShell
python .\run.py --install --start
```

Then visit the URL Vite prints (usually http://localhost:5173).

## Features mapped to the assignment

- **Home page**: welcome + instructions; single state object for name/category/difficulty; required-field validation.
- **Question form**: multiple-choice answers rendered from a looped list (radio group); submit validation; conditional error UI if the API fails.
- **Results**: personalized message with user name; correctness display; show the correct answer if wrong; buttons to try another question or start over.

## Notes

- Categories are the official OpenTDB IDs (e.g., 9 General Knowledge, 17 Science & Nature, etc.).
- We decode HTML entities in questions and answers so they display cleanly.

## Author

**Austin Carlson**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/growthwithcoding)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/austin-carlson-720b65375/)
