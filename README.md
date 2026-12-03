# Zootopia Police Department – Case Archive

A web-based case management interface inspired by the Zootopia Police Department (ZPD), designed to organize, display, and manage fictional police investigation records.

The application is developed entirely using **HTML5, CSS3, and Vanilla JavaScript**, without relying on frontend frameworks or backend technologies.

## Overview

The ZPD Case Archive provides an interactive interface for accessing investigation records through separate Administrator and Citizen roles. It allows users to explore case information, while administrators have additional controls to manage case records.

## Features

- **Role-Based Login:** Separate login access for Administrator and Citizen roles.
- **Case Listing:** Displays investigation records with case ID, district, species, assigned detective, and case status.
- **Case Details:** Provides individual case information, including investigation overview and associated images.
- **Case Management:** Allows administrators to update case status, modify investigation overviews, and add image URLs.
- **Case Creation:** Enables administrators to add new investigation records with automatically generated case IDs.
- **Dynamic Rendering:** Uses JavaScript DOM manipulation to dynamically display and update case information.
- **Access Control:** Restricts administrative controls based on the selected user role.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structuring the application |
| CSS3 | Styling and layout |
| Vanilla JavaScript | Application logic and interactivity |
| Browser Local Storage | Maintaining the selected login role |

## Project Structure

```text
zootopia-main/
│
├── README.md
├── login.html
├── login.css
├── login.js
├── zootopia.html
├── zootopia.css
├── zootopia.js
└── download.png
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory.

3. Open `login.html` in a web browser.

4. Select a user role and enter the corresponding credentials.

## Demo Credentials

| Role | Password |
|---|---|
| Administrator | admin123 |
| Citizen | citizen123 |

## Implementation Details

- The application uses JavaScript arrays to manage case records during runtime.
- DOM manipulation is used to render case listings and individual case details.
- Browser Local Storage maintains the selected user role.
- CSS is used to create the application's visual layout and styling.

## Future Enhancements

- Database integration for persistent case storage.
- Improved authentication and authorization.
- Search and filtering functionality for case records.
- Enhanced case management and reporting capabilities.

---

**Developed using HTML, CSS, and Vanilla JavaScript.**
