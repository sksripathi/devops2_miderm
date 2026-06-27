# Documentation

## Problem Statement
The goal is to build a responsive static dashboard that analyzes the Titanic dataset and presents key metrics such as survival rate, average age, and passenger class distribution using only HTML, CSS, and JavaScript.

## Dataset
The dashboard uses the Titanic dataset from the public GitHub repository:
https://raw.githubusercontent.com/datasciencedojo/datasets/master/titanic.csv

## Analysis
The Python script in the analysis folder reads the CSV file, calculates the required statistics, and stores them in a JSON file for the frontend to consume.

## Dashboard Features
- Responsive layout for desktop, tablet, and mobile
- Animated loading screen
- Dark mode toggle
- Refresh data button
- Search box
- Charts with Chart.js
- Print dashboard support

## Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript
- Chart.js
- Python with pandas

## Deployment Steps
1. Run the analysis script.
2. Upload the site files to an S3 bucket.
3. Enable static website hosting.
4. Set public read permissions via bucket policy.

## Key Insights
- Passenger class distribution highlights the majority of passengers traveling in third class.
- Survival rate shows that the dataset is imbalanced across outcomes.
- Average age provides a quick demographic profile.

## Conclusion
The dashboard provides an attractive and professional presentation of Titanic dataset metrics while remaining simple to deploy as a static website.
