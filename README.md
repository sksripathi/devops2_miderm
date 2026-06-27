# Titanic Dataset Dashboard

## Project Overview
This project is a polished static dashboard built with HTML, CSS, and vanilla JavaScript. It visualizes key metrics from the Titanic dataset and is designed for direct deployment to AWS S3 static website hosting.

## Folder Structure
```text
Titanic-Dashboard/
├── index.html
├── style.css
├── script.js
├── README.md
├── documentation.md
├── assets/
├── data/
│   └── titanic.csv
└── analysis/
    ├── analysis.py
    └── results.json
```

## Installation
1. Clone or download the project folder.
2. Ensure Python 3 and pandas are installed.
3. Run the analysis script to generate the JSON results file.

```bash
python analysis/analysis.py
```

## Running Locally
Open index.html in a browser, or serve the folder with a simple static server.

```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## GitHub Steps
```bash
git init
git add .
git commit -m "Initial dashboard deployment"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## AWS S3 Deployment Steps
1. Create an S3 bucket.
2. Enable public access and set the bucket policy.
3. Enable static website hosting.
4. Upload the project files.
5. Open the website URL.

## Screenshots Placeholder
- Add screenshots of the dashboard here after deployment.
