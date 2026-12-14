
import mysql.connector
import os
from dotenv import load_dotenv

load_dotenv()

# 1. Connect to MySQL

def get_connection():
    try:
        return mysql.connector.connect(
            host=os.getenv("DB_HOST"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD"),
            database=os.getenv("DB_NAME"),
            connection_timeout=5
        )

    except mysql.connector.Error as error:
        print(f"Database connection failed: {error}")
        raise



# 2. Insert sensor readings

import math


def insert_sensor_reading(
    temperature,
    humidity,
    light_intensity,
    occupancy,
    noise_level,
    energy_consumption,
    data_source="simulated"
):
    # Validate numeric sensor values
    sensor_values = {
        "temperature": temperature,
        "humidity": humidity,
        "light_intensity": light_intensity,
        "noise_level": noise_level,
        "energy_consumption": energy_consumption
    }

    for name, value in sensor_values.items():
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise ValueError(f"{name} must be a valid number.")

        if not math.isfinite(value):
            raise ValueError(f"{name} must be a finite number.")

    # Validate sensor ranges
    if not -50 <= temperature <= 100:
        raise ValueError("Temperature must be between -50 and 100°C.")

    if not 0 <= humidity <= 100:
        raise ValueError("Humidity must be between 0 and 100%.")

    if light_intensity < 0:
        raise ValueError("Light intensity cannot be negative.")

    if noise_level < 0:
        raise ValueError("Noise level cannot be negative.")

    if energy_consumption < 0:
        raise ValueError("Energy consumption cannot be negative.")

    # Validate occupancy
    if occupancy not in (0, 1, True, False):
        raise ValueError("Occupancy must be either 0 or 1.")

    # Validate data source
    if data_source not in ("simulated", "real"):
        raise ValueError("Data source must be simulated or real.")

    connection = get_connection()
    cursor = None

    try:
        cursor = connection.cursor()

        query = """
            INSERT INTO sensor_readings
            (temperature, humidity, light_intensity,
             occupancy, noise_level, energy_consumption,
             data_source)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """

        values = (
            temperature,
            humidity,
            light_intensity,
            int(occupancy),
            noise_level,
            energy_consumption,
            data_source
        )

        cursor.execute(query, values)
        connection.commit()

        print("Sensor reading inserted successfully!")

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor is not None:
            cursor.close()

        connection.close()



# 3. Retrieve recent sensor readings
def fetch_sensor_readings(limit=10, data_source="real"):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
        SELECT *
        FROM sensor_readings
        WHERE data_source = %s
        ORDER BY timestamp DESC, id DESC
        LIMIT %s
    """

    try:
        cursor.execute(query, (data_source, limit))
        return cursor.fetchall()

    finally:
        cursor.close()
        connection.close()


# 4. Test database operations
if __name__ == "__main__":

    insert_sensor_reading(
        temperature=28.5,
        humidity=65.0,
        light_intensity=450,
        occupancy=True,
        noise_level=42,
        energy_consumption=0.0,
        data_source="simulated"
    )

    readings = fetch_sensor_readings()

    for reading in readings:
        print(reading)

