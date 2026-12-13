from flask import Flask, jsonify, request
from flask_cors import CORS

import sys
import os

# Allow importing existing project modules from src/
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_PATH = os.path.join(PROJECT_ROOT, "src")
sys.path.insert(0, SRC_PATH)

from database import fetch_sensor_readings, insert_sensor_reading
from comfort_score import calculate_comfort_score
from anomaly_detection import detect_anomalies
from recommendation_engine import generate_recommendations
from occupancy_analytics import calculate_occupancy_analytics
from environmental_analytics import calculate_environmental_analytics
from alert_engine import generate_alerts


app = Flask(__name__)
CORS(app)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Smart Classroom API is running",
        "status": "success"
    })


@app.route("/api/readings", methods=["GET"])
def get_readings():
    try:
        readings = fetch_sensor_readings(limit=100)

        for reading in readings:
            if reading.get("timestamp"):
                reading["timestamp"] = reading["timestamp"].isoformat()

            if reading.get("occupancy") is not None:
                reading["occupancy"] = int(reading["occupancy"])

        return jsonify({
            "status": "success",
            "count": len(readings),
            "data": readings,
            "message": (
                "No sensor readings available."
                if not readings
                else "Sensor readings retrieved successfully."
            )
        }), 200

    except Exception as e:
        app.logger.exception("Failed to retrieve sensor readings")

        return jsonify({
            "status": "error",
            "message": "Unable to retrieve sensor readings. Please try again."
        }), 500




@app.route("/api/comfort", methods=["GET"])
def get_comfort():
    try:
        readings = fetch_sensor_readings(limit=1)

        if not readings:
            return jsonify({
                "status": "success",
                "data": None,
                "message": "No sensor readings available."
            }), 200

        reading = readings[0]

        required_fields = [
            "temperature",
            "humidity",
            "light_intensity",
            "noise_level"
        ]

        for field in required_fields:
            if reading.get(field) is None:
                return jsonify({
                    "status": "error",
                    "message": f"Missing sensor value: {field}"
                }), 422

        score = calculate_comfort_score(
            temperature=reading["temperature"],
            humidity=reading["humidity"],
            light_intensity=reading["light_intensity"],
            noise_level=reading["noise_level"]
        )

        return jsonify({
            "status": "success",
            "data": score,
            "message": "Comfort score calculated successfully."
        }), 200

    except Exception:
        app.logger.exception("Failed to calculate comfort score")

        return jsonify({
            "status": "error",
            "message": "Unable to calculate comfort score."
        }), 500




@app.route("/api/comfort-history", methods=["GET"])
def get_comfort_history():
    try:
        readings = fetch_sensor_readings(limit=100)

        history = []

        for reading in reversed(readings):
            required_fields = [
                "temperature",
                "humidity",
                "light_intensity",
                "noise_level"
            ]

            if any(reading.get(field) is None for field in required_fields):
                continue

            score = calculate_comfort_score(
                temperature=reading["temperature"],
                humidity=reading["humidity"],
                light_intensity=reading["light_intensity"],
                noise_level=reading["noise_level"]
            )

            timestamp = reading.get("timestamp")

            history.append({
                "id": reading["id"],
                "time": (
                    timestamp.strftime("%H:%M")
                    if timestamp else "--"
                ),
                "score": score["overall_score"],
                "status": score["status"]
            })

        return jsonify({
            "status": "success",
            "count": len(history),
            "data": history,
            "message": "Comfort history retrieved successfully."
        }), 200

    except Exception:
        app.logger.exception("Failed to retrieve comfort history")

        return jsonify({
            "status": "error",
            "message": "Unable to retrieve comfort history."
        }), 500


@app.route("/api/anomalies", methods=["GET"])
def get_anomalies():
    try:
        result = detect_anomalies()

        return jsonify({
            "status": "success",
            "data": result,
            "message": "Anomaly analysis completed successfully."
        }), 200

    except Exception:
        app.logger.exception("Anomaly detection failed")

        return jsonify({
            "status": "error",
            "message": "Unable to perform anomaly detection."
        }), 500



@app.route("/api/energy", methods=["GET"])
def get_energy():
    try:
        readings = fetch_sensor_readings(limit=100)

        energy_data = []

        for reading in reversed(readings):
            timestamp = reading.get("timestamp")
            energy_value = reading.get("energy_consumption")

            if energy_value is None:
                energy_value = 0

            energy_value = float(energy_value)

            if energy_value < 0:
                continue

            energy_data.append({
                "id": reading["id"],
                "time": (
                    timestamp.strftime("%H:%M:%S")
                    if timestamp else "--"
                ),
                "energy": energy_value,
                "source": reading.get("data_source", "simulated")
            })

        total_energy = sum(
            item["energy"] for item in energy_data
        )

        return jsonify({
            "status": "success",
            "total_readings": len(energy_data),
            "total_energy": round(total_energy, 3),
            "average_energy": round(
                total_energy / len(energy_data), 3
            ) if energy_data else 0,
            "data": energy_data,
            "message": "Energy analytics retrieved successfully."
        }), 200

    except Exception:
        app.logger.exception("Failed to retrieve energy analytics")

        return jsonify({
            "status": "error",
            "message": "Unable to retrieve energy analytics."
        }), 500



@app.route("/api/recommendations", methods=["GET"])
def get_recommendations():
    try:
        readings = fetch_sensor_readings(limit=1)

        if not readings:
            return jsonify({
                "status": "success",
                "count": 0,
                "data": [],
                "message": "No sensor readings available for recommendations."
            }), 200

        latest_reading = readings[0]

        recommendations = generate_recommendations(latest_reading)

        return jsonify({
            "status": "success",
            "count": len(recommendations),
            "data": recommendations,
            "message": "Recommendations generated successfully."
        }), 200

    except Exception:
        app.logger.exception("Failed to generate recommendations")

        return jsonify({
            "status": "error",
            "message": "Unable to generate recommendations."
        }), 500



@app.route("/api/occupancy", methods=["GET"])
def get_occupancy():
    try:
        analytics = calculate_occupancy_analytics()

        return jsonify({
            "status": "success",
            "data": analytics,
            "message": "Occupancy analytics retrieved successfully."
        }), 200

    except Exception:
        app.logger.exception("Failed to retrieve occupancy analytics")

        return jsonify({
            "status": "error",
            "message": "Unable to retrieve occupancy analytics."
        }), 500

  

@app.route("/api/environmental-analytics", methods=["GET"])
def get_environmental_analytics():
    try:
        analytics = calculate_environmental_analytics()

        return jsonify({
            "status": "success",
            "data": analytics,
            "message": "Environmental analytics retrieved successfully."
        }), 200

    except Exception:
        app.logger.exception(
            "Failed to retrieve environmental analytics"
        )

        return jsonify({
            "status": "error",
            "message": "Unable to retrieve environmental analytics."
        }), 500




@app.route("/api/alerts", methods=["GET"])
def get_alerts():
    try:
        alert_data = generate_alerts()

        return jsonify({
            "status": "success",
            "data": alert_data,
            "message": "Alerts retrieved successfully."
        }), 200

    except Exception:
        app.logger.exception("Failed to retrieve alerts")

        return jsonify({
            "status": "error",
            "message": "Unable to retrieve alerts."
        }), 500


from flask import request

@app.route("/api/sensor-data", methods=["POST"])
def receive_sensor_data():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "status": "error",
                "message": "No JSON data received."
            }), 400

        insert_sensor_reading(
            temperature=float(data["temperature"]),
            humidity=float(data["humidity"]),
            light_intensity=float(data.get("light_intensity", 0)),
            occupancy=int(data["occupancy"]),
            noise_level=float(data["noise_level"]),
            energy_consumption=float(data.get("energy_consumption", 0)),
            data_source="real"
        )

        return jsonify({
            "status": "success",
            "message": "ESP32 sensor data saved successfully."
        }), 201

    except (KeyError, TypeError, ValueError) as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except Exception:
        app.logger.exception("Failed to save ESP32 sensor data")

        return jsonify({
            "status": "error",
            "message": "Unable to save sensor data."
        }), 500
    
if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
