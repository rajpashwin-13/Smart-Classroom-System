
import random
import time

from src.database import insert_sensor_reading


def generate_classroom_reading():
    # Simulate whether the classroom is occupied
    occupancy = random.choices(
        [0, 1],
        weights=[30, 70]
    )[0]

    if occupancy:
        temperature = round(random.uniform(26, 32), 1)
        humidity = round(random.uniform(50, 75), 1)
        light_intensity = round(random.uniform(300, 700), 1)
        noise_level = round(random.uniform(35, 75), 1)
        energy_consumption = round(random.uniform(0.3, 0.8), 3)

    else:
        temperature = round(random.uniform(24, 30), 1)
        humidity = round(random.uniform(45, 70), 1)
        light_intensity = round(random.uniform(50, 300), 1)
        noise_level = round(random.uniform(5, 25), 1)
        energy_consumption = round(random.uniform(0.05, 0.3), 3)

    # Occasionally generate unusual energy readings
    # for later anomaly-detection testing.
    if random.random() < 0.05:
        energy_consumption = round(
            random.uniform(1.2, 2.0), 3
        )

    return {
        "temperature": temperature,
        "humidity": humidity,
        "light_intensity": light_intensity,
        "occupancy": occupancy,
        "noise_level": noise_level,
        "energy_consumption": energy_consumption
    }


def generate_dataset(number_of_readings=100):

    print("Starting simulated classroom data generation...\n")

    for i in range(number_of_readings):

        reading = generate_classroom_reading()

        insert_sensor_reading(
            temperature=reading["temperature"],
            humidity=reading["humidity"],
            light_intensity=reading["light_intensity"],
            occupancy=reading["occupancy"],
            noise_level=reading["noise_level"],
            energy_consumption=reading["energy_consumption"],
            data_source="simulated"
        )

        print(f"Reading {i + 1}: {reading}")

        time.sleep(0.2)

    print("\nDataset generation completed!")
    print(f"Total readings generated: {number_of_readings}")


if __name__ == "__main__":
    generate_dataset(100)
