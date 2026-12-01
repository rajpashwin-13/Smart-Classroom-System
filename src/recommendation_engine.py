
def generate_recommendations(reading):
    recommendations = []

    temperature = reading.get("temperature", 0)
    humidity = reading.get("humidity", 0)
    light = reading.get("light_intensity", 0)
    occupancy = reading.get("occupancy", 0)
    noise = reading.get("noise_level", 0)

    # Temperature recommendations
    if temperature > 30:
        recommendations.append({
            "category": "Temperature",
            "priority": "High",
            "message": "Classroom temperature is high. Improve ventilation or adjust cooling."
        })

    elif temperature < 20:
        recommendations.append({
            "category": "Temperature",
            "priority": "Medium",
            "message": "Classroom temperature is low. Review the cooling settings."
        })

    # Humidity recommendations
    if humidity > 70:
        recommendations.append({
            "category": "Humidity",
            "priority": "Medium",
            "message": "Humidity is high. Consider improving air circulation."
        })

    elif humidity < 30:
        recommendations.append({
            "category": "Humidity",
            "priority": "Low",
            "message": "Humidity is low. Monitor classroom air conditions."
        })

    # Lighting recommendations
    if light < 200 and occupancy:
        recommendations.append({
            "category": "Lighting",
            "priority": "Medium",
            "message": "Classroom light level is low while occupied. Check available lighting."
        })

    elif light > 800 and occupancy:
        recommendations.append({
            "category": "Lighting",
            "priority": "Low",
            "message": "Light level is high. Consider reducing artificial lighting if daylight is sufficient."
        })

    # Occupancy recommendations
    if not occupancy:
        recommendations.append({
            "category": "Energy",
            "priority": "Medium",
            "message": "No occupancy detected. Check whether classroom lights and cooling can be switched off."
        })

    # Noise recommendations
    if noise > 70:
        recommendations.append({
            "category": "Noise",
            "priority": "Low",
            "message": "Noise level is high. Check the classroom environment."
        })

    if not recommendations:
        recommendations.append({
            "category": "System",
            "priority": "Low",
            "message": "Classroom conditions are within the configured thresholds. Continue monitoring."
        })

    return recommendations
if __name__ == "__main__":
    test_reading = {
        "temperature": 32,
        "humidity": 75,
        "light_intensity": 150,
        "occupancy": 1,
        "noise_level": 45
    }

    result = generate_recommendations(test_reading)

    for recommendation in result:
        print(recommendation)