
from database import fetch_sensor_readings


def generate_alerts():
    readings = fetch_sensor_readings(limit=1)

    if not readings:
        return {
            "alert_count": 0,
            "alerts": []
        }

    reading = readings[0]
    alerts = []

    temperature = reading.get("temperature")
    humidity = reading.get("humidity")
    light = reading.get("light_intensity")
    noise = reading.get("noise_level")
    occupancy = reading.get("occupancy")

    timestamp = reading.get("timestamp")
    reading_id = reading.get("id")

    def add_alert(category, priority, message):
        alerts.append({
            "category": category,
            "priority": priority,
            "message": message,
            "timestamp": (
                timestamp.isoformat()
                if timestamp and hasattr(timestamp, "isoformat")
                else str(timestamp) if timestamp else None
            ),
            "reading_id": reading_id
        })

    if temperature is not None and temperature > 30:
        add_alert(
            "Temperature",
            "High",
            "Classroom temperature is above 30°C. Check ventilation or cooling."
        )

    if humidity is not None and humidity > 70:
        add_alert(
            "Humidity",
            "Medium",
            "Humidity is high. Check classroom ventilation."
        )

    if noise is not None and noise > 70:
        add_alert(
            "Noise",
            "Medium",
            "Noise level is unusually high. Check the classroom environment."
        )

    if occupancy and light is not None and light < 200:
        add_alert(
            "Lighting",
            "Medium",
            "Light level is low while occupancy is detected."
        )

    if occupancy and light is not None and light > 800:
        add_alert(
            "Lighting",
            "Low",
            "Light level is unusually high while occupancy is detected."
        )

    return {
        "alert_count": len(alerts),
        "alerts": alerts
    }


if __name__ == "__main__":
    print(generate_alerts())
