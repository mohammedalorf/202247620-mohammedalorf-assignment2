# Assignment 2 – Interactive Portfolio Website

## Project Description
This project is an improved version of Assignment 1 for a personal portfolio website. In Assignment 2, the portfolio was enhanced with JavaScript features that add interactivity, dynamic behavior, smoother user experience, and better user feedback while keeping the original structure and design.

## Features Implemented

### 1. Dynamic Content
The Projects section includes filter buttons that let users view projects by category.

Categories:
- All
- Web
- Backend
- Design

When a user clicks a filter, the displayed project cards update based on the selected category.

### 2. Data Handling
The website uses `localStorage` to save the user’s selected theme preference. When the site is opened again, the saved theme is restored automatically so the user keeps the same viewing experience.

### 3. Animation and Transitions
The site includes:
- Smooth theme transitions
- Hover effects on buttons and project cards
- Smooth transitions when filtering projects

These effects help improve the overall user experience without being distracting.

### 4. Error Handling and User Feedback
The contact form validates the following fields:
- Name
- Email
- Message

The form provides:
- Error messages for invalid or empty input
- A success message for valid input
- An empty-state message when no projects match a selected filter

## Technologies Used
- HTML5
- CSS3
- JavaScript

## Project Structure
```text
assignment-2/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── .gitignore
```

## Setup Instructions
1. Clone the repository:
```bash
git clone https://github.com/mohammedalorf/202247620-mohammedalorf-assignment2
```

2. Open the project folder on your computer.

3. Open `index.html` in your browser.

4. You can also use the Live Server extension in VS Code for a smoother development experience.

## AI Usage Summary
AI tools were used to support planning, review, and coding during this assignment.

- ChatGPT was used for planning, requirement mapping, and reviewing decisions.
- Codex was used to help apply the code changes.

Full details are available in `docs/ai-usage-report.md`.


## Author
- Mohammed Alorf
- Student ID: 202247620
