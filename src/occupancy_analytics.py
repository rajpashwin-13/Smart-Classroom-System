
from database import fetch_sensor_readings


def calculate_occupancy_analytics():
    readings = fetch_sensor_readings(limit=100)

    if not readings:
        return {
            "total_readings": 0,
            "occupied_readings": 0,
            "unoccupied_readings": 0,
            "occupancy_percentage": 0,
            "history": []
        }

    occupied_count = sum(
        1 for reading in readings
        if reading.get("occupancy")
    )

    total_count = len(readings)
    unoccupied_count = total_count - occupied_count

    history = []

    for reading in reversed(readings):
        timestamp = reading.get("timestamp")

        history.append({
            "id": reading["id"],
            "time": timestamp.strftime("%H:%M:%S") if timestamp else "--",
            "occupancy": 1 if reading.get("occupancy") else 0,
            "status": "Occupied" if reading.get("occupancy") else "Unoccupied"
        })

    return {
        "total_readings": total_count,
        "occupied_readings": occupied_count,
        "unoccupied_readings": unoccupied_count,
        "occupancy_percentage": round(
            (occupied_count / total_count) * 100, 2
        ),
        "history": history
    }


if __name__ == "__main__":
    result = calculate_occupancy_analytics()
    print(result)
