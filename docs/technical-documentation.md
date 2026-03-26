# Technical Documentation

## Overview
This project extends Assignment 1 by adding interactive front-end features to the existing personal portfolio website. Assignment 2 focuses on improving the site with dynamic behavior, smoother user experience, and better user feedback while keeping the portfolio as a front-end project built with HTML, CSS, and JavaScript.

## Project Files

### index.html
This file contains the main structure of the portfolio website. It includes the core sections such as About, Projects, Contact, and the footer. It also holds the theme toggle button, the project filter buttons, the project cards, and the contact form elements that are used by JavaScript.

### css/styles.css
This file contains the visual styling for the website. It defines the layout, colors, typography, responsive behavior, hover effects, and transitions. It also includes the styles for the theme system, project filter buttons, project cards, form feedback states, and empty-state messaging.

### js/script.js
This file contains the interactive logic for the portfolio. It handles project filtering, theme persistence with `localStorage`, contact form validation, smooth scrolling, and dynamic feedback messages shown to the user.

## Implemented Features

### 1. Dynamic Content: Project Filtering
Filter buttons were added above the Projects section so users can display projects by category.

Categories used:
- All
- Web
- Backend
- Design

Each project card includes category data that JavaScript uses when a filter button is selected. The script checks the selected category and updates which project cards are visible on the page.

Project category mapping:
- ASUsoccer → Web, Backend
- MyBooksReview → Web, Backend
- K-Parking → Design

The selected filter button also shows a visible active state so users can clearly see which category is currently applied. If no project matches the selected category, an empty-state message is displayed.

This satisfies the dynamic content requirement because the visible content changes directly in response to user interaction.

### 2. Data Handling: Theme Preference with localStorage
The portfolio includes a theme toggle that allows the user to switch between light mode and dark mode. When the theme is changed, the selected value is saved using `localStorage`.

On page load, JavaScript checks for a saved theme and restores it automatically. This improves usability because the website remembers the user’s preference between visits.

This satisfies the data handling requirement by storing and reusing user-selected data in the browser.

### 3. Animation and Transitions
The site includes smooth transitions when switching between light and dark themes. Buttons have hover effects to make interaction feel more responsive, and project cards also have a hover effect to give them a clearer interactive presence.

When projects are filtered, a smooth visual transition is applied as matching cards appear. These animations were kept simple and subtle so they support usability and polish without distracting the user.

### 4. Error Handling and User Feedback
The contact form uses client-side validation in JavaScript. The following fields are validated:
- Name
- Email
- Message

If a required field is empty, an error message is shown next to that field. If the email does not match a valid email format, an error message is displayed for the email input. When the user corrects the input, the previous error can be cleared so the feedback stays current.

Actual form submission is prevented because the project does not include a backend. When all fields are valid, a success message is shown instead of submitting the form.

The Projects section also provides feedback through a no-results message when no project matches the selected filter.

This satisfies the user feedback and error handling requirement by giving clear responses for both valid and invalid user actions.

## Accessibility and Usability Notes
The site keeps its semantic HTML structure from the original portfolio, which helps preserve readability and accessibility. Buttons are used for interactive controls such as theme switching and project filtering. Form labels remain connected to their inputs, and text-based feedback is shown clearly for both validation errors and successful form interaction.

## Conclusion
Assignment 2 builds meaningfully on Assignment 1 by adding interactive front-end behavior while preserving the original portfolio structure and content. The final site now demonstrates dynamic content updates, basic JavaScript data handling, smoother transitions, clearer user feedback, and a more interactive portfolio experience.
