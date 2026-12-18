# Smart Classroom Comfort & Energy Optimization System

A fifth-semester mini project developed by a team of four AIML students at AJ Institute of Engineering and Technology, Mangaluru (2026–27).

## About the Project

The idea behind this project is to monitor classroom conditions and understand how comfortable the classroom environment is for students.

We use an ESP32 connected to sensors to collect temperature, humidity, light, noise and motion readings. These readings are sent to a Flask backend over Wi-Fi and stored in a MySQL database.

The system calculates a comfort score, detects unusual readings using Isolation Forest and provides recommendations through a React dashboard.

We initially developed and tested the software using simulated data before integrating the actual hardware.

## Features

- Real-time sensor data collection using ESP32
- Classroom comfort score calculation
- Anomaly detection using Isolation Forest
- Motion-based occupancy monitoring
- Energy-related analysis
- Recommendations based on classroom conditions
- Interactive dashboard with charts and alerts

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Recharts
- **Backend:** Python, Flask
- **Database:** MySQL
- **Machine Learning:** Scikit-learn (Isolation Forest)
- **Data Processing:** Pandas, NumPy
- **Hardware:** ESP32, Arduino IDE
- **Communication:** Wi-Fi, HTTP REST API

## Hardware Used

| Component | Purpose | GPIO |
|---|---|---|
| ESP32 | Sensor data collection and transmission | — |
| DHT11 | Temperature and humidity | 4 |
| Sound sensor | Relative noise level | 34 |
| PIR sensor | Motion detection | 26 |
| LDR sensor | Light detection | 27 |

## How It Works

```text
Sensors → ESP32 → Flask API → MySQL
                      ↓
             Comfort Score & ML
                      ↓
               React Dashboard
```

The ESP32 sends sensor readings to the backend approximately every 5 seconds. The backend processes the readings, calculates comfort scores and detects anomalies. The results are displayed on the dashboard.

## Project Structure

```text
Smart-Classroom-System/
├── backend/
├── dashboard/
├── data/
├── database/
│   └── schema.sql
├── frontend/
├── hardware/
│   └── smart_classroom.ino
├── images/
├── src/
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

## Running the Project

### 1. Clone the repository

```bash
git clone https://github.com/rajpashwin-13/Smart-Classroom-System.git
cd Smart-Classroom-System
```

### 2. Install Python dependencies

```bash
pip install -r requirements.txt
```

### 3. Set up MySQL

- Create the `smart_classroom` database.
- Import `database/schema.sql` into the new database.
- Create a copy of `.env.example` and rename it to `.env`.
- Update the database credentials in the `.env` file.
- Make sure the MySQL server is running.

### 4. Start the backend

```bash
python backend/app.py
```

### 5. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

### 6. Set up the ESP32

- Open `hardware/smart_classroom.ino` in Arduino IDE.
- Install the ESP32 board package and DHT sensor library.
- Connect the sensors according to the GPIO table.
- Update the Wi-Fi credentials and backend server IP address.
- Upload the code to the ESP32.
- Open the Serial Monitor at 115200 baud to verify sensor readings.

Make sure the ESP32 and backend server are connected to the same accessible network.

## Current Limitations

- Energy consumption is currently simulated and not measured directly.
- Light and noise readings are not calibrated to lux and decibels.
- The PIR sensor detects motion rather than the actual number of people.

## Future Improvements

- Actual energy consumption monitoring
- Automatic control of lights and fans
- Improved sensor accuracy
- Occupancy counting
- Multi-classroom monitoring
- Cloud deployment

## Project Screenshots

### Hardware Setup
![Hardware Setup](images/hardware_setup.jpeg)

### Dashboard Overview
![Dashboard Overview](images/dashboard_overview.png)

### Environmental Analysis
![Environmental Analysis](images/environmental_analysis.png)

### AI Insights
![AI Insights](images/ai_insights.png)

### Alerts and Anomalies
![Alerts and Anomalies](images/alerts_and_anomalies.png)

## Project Status

The hardware and software components have been successfully integrated, implemented and demonstrated as part of the final project evaluation.


## Team

- **Ashwin Raj P** — Team Lead
- Ashin K
- Arjun Bhaskar
- Adithya N Poojari

**Project Guide:** Mr. Sharad Shandi Ravi

Department of CSE (AI & ML)  
AJ Institute of Engineering and Technology, Mangaluru  
Academic Year 2026–27