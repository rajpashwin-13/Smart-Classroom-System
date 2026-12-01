# Smart Classroom Comfort & Energy Optimization System

A mini project developed by a team of four students at AJ Institute of Engineering and Technology.

The project focuses on monitoring classroom conditions such as temperature, humidity, light, noise and occupancy. Based on these readings, the system analyses classroom comfort, detects unusual patterns and provides suggestions through a web dashboard.

Currently, the system uses simulated sensor data. Hardware integration using ESP32 and sensors is planned as the next phase.

## Technologies Used

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Python, Flask
- **Database:** MySQL
- **Machine Learning:** Scikit-learn
- **Data Processing:** Pandas, NumPy
- **Charts:** Recharts

## Features

- Classroom environmental monitoring
- Comfort score calculation
- Anomaly detection using Isolation Forest
- Energy-related data analysis
- Occupancy analysis
- Automatic recommendations
- Alerts for unusual conditions
- Dashboard with charts and summaries

## Project Structure

```text
Smart-Classroom-System/
├── backend/
├── database/
├── dashboard/
├── data/
├── frontend/
├── src/
├── requirements.txt
└── README.md
```

## Running the Project

**1. Clone the repository**

```bash
git clone <repository-url>
cd Smart-Classroom-System
```

**2. Install Python dependencies**

```bash
pip install -r requirements.txt
```

**3. Configure MySQL**

- Create the `smart_classroom` database.
- Run the SQL script in `database/schema.sql`.
- Add your database credentials to a local `.env` file.

**4. Start the backend**

```bash
python backend/app.py
```

**5. Start the frontend**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Current Status

- Software prototype completed.
- Dashboard and backend connected to MySQL.
- Testing currently uses simulated readings.
- ESP32 and sensor integration is yet to be done.

## Note

The current readings are simulated. Actual classroom measurements will be added during the hardware implementation phase.

## Team

Developed by Ashwin Raj & Team, as part of the 5th-semester mini project.