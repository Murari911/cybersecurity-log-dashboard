# Cybersecurity Log Monitoring Dashboard

## Overview
The Cybersecurity Log Monitoring Dashboard is a full-stack web application developed to monitor, manage, and visualize cybersecurity incident logs in real time. The system centralizes security events and provides analytics using interactive dashboard charts.

This project demonstrates the integration of frontend development, backend APIs, database management, and data visualization using modern JavaScript technologies.

---

## Features

- Add and manage cybersecurity incident logs
- Store logs securely in MongoDB Atlas
- REST API integration using Express.js
- Real-time dashboard updates
- Severity-based analytics visualization
- Interactive charts using Chart.js
- Responsive dark-themed user interface

---

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas

### Visualization
- Chart.js

---

## Project Architecture

```text
Frontend (HTML/CSS/JavaScript)
            ↓
Node.js + Express.js Backend
            ↓
MongoDB Atlas Database
```

---

## Project Structure

```bash
cybersecurity-dashboard/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── models/
│   └── Log.js
│
├── routes/
│   └── logRoutes.js
│
├── .env
├── server.js
├── package.json
└── README.md
```

---

## Database Schema

Each security log contains:

- IP Address
- Attack Type
- Severity Level
- Status
- Timestamp

Example:

```json
{
  "ipAddress": "192.168.1.10",
  "attackType": "SQL Injection",
  "severity": "High",
  "status": "Open"
}
```

---

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/cybersecurity-log-dashboard.git
```

### Navigate to Project Folder

```bash
cd cybersecurity-log-dashboard
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Run Server

```bash
npx nodemon server.js
```

### Open Application

```text
http://localhost:5000
```

---

## Dashboard Functionalities

- Add new cybersecurity logs
- Monitor attack severity
- Visualize analytics using charts
- Retrieve logs from MongoDB
- Centralized security event monitoring

---

## Future Enhancements

- User Authentication & Authorization
- ELK Stack Integration
- Real-time Notifications
- AI-based Threat Detection
- Advanced Filtering & Search
- Export Logs as PDF/CSV

---

## Applications

This project can be used for:

- Cybersecurity Monitoring
- SIEM Demonstrations
- Security Operations Center (SOC) Simulations
- Educational Projects
- Log Management Systems

---

## Author

**Murari**

---

## License

This project is developed for educational and learning purposes.