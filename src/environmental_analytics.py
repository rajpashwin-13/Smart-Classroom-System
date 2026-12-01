
from database import fetch_sensor_readings


def calculate_environmental_analytics():
    readings = fetch_sensor_readings(limit=100)

    if not readings:
        return {
            "total_readings": 0,
            "averages": {},
            "history": []
        }

    metrics = [
        "temperature",
        "humidity",
        "light_intensity",
        "noise_level"
    ]

    averages = {}

    for metric in metrics:
        values = [
            float(reading[metric])
            for reading in readings
            if reading.get(metric) is not None
        ]

        averages[metric] = round(
            sum(values) / len(values), 2
        ) if values else 0

    history = []

    for reading in reversed(readings):
        timestamp = reading.get("timestamp")

        history.append({
            "id": reading["id"],
            "time": timestamp.strftime("%H:%M:%S") if timestamp else "--",
            "temperature": reading["temperature"],
            "humidity": reading["humidity"],
            "light_intensity": reading["light_intensity"],
            "noise_level": reading["noise_level"]
        })

    return {
        "total_readings": len(readings),
        "averages": averages,
        "history": history
    }


if __name__ == "__main__":
    result = calculate_environmental_analytics()
    print(result)
