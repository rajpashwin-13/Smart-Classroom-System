
import pandas as pd
from sklearn.ensemble import IsolationForest
from database import fetch_sensor_readings


def detect_anomalies():
    readings = fetch_sensor_readings(limit=10000)

    if len(readings) < 10:
        return {
            "total_readings": len(readings),
            "anomaly_count": 0,
            "anomalies": []
        }

    df = pd.DataFrame(readings)

    features = [
        "temperature",
        "humidity",
        "light_intensity",
        "occupancy",
        "noise_level",
        "energy_consumption"
    ]

    X = df[features]

    model = IsolationForest(
        contamination=0.05,
        random_state=42
    )

    model.fit(X)

    df["prediction"] = model.predict(X)

    df["status"] = df["prediction"].map({
        1: "Normal",
        -1: "Anomaly"
    })

    anomaly_df = df[df["status"] == "Anomaly"].copy()

    anomalies = anomaly_df[
        [
            "id",
            "timestamp",
            "temperature",
            "humidity",
            "light_intensity",
            "occupancy",
            "noise_level",
            "energy_consumption",
            "status"
        ]
    ].to_dict(orient="records")

    for item in anomalies:
        if item["timestamp"]:
            item["timestamp"] = item["timestamp"].isoformat()

    return {
        "total_readings": len(df),
        "anomaly_count": len(anomalies),
        "anomalies": anomalies
    }


if __name__ == "__main__":
    result = detect_anomalies()
    print(result)

