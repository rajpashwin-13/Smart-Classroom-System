
def calculate_parameter_score(value, ideal_min, ideal_max):
    """
    Calculate a score between 0 and 100.
    100 means the value is within the selected ideal range.
    """

    if ideal_min <= value <= ideal_max:
        return 100

    if value < ideal_min:
        distance = ideal_min - value
        penalty = distance / max(ideal_min, 1) * 100
    else:
        distance = value - ideal_max
        penalty = distance / max(ideal_max, 1) * 100

    return max(0, round(100 - penalty, 2))


def calculate_comfort_score(
    temperature,
    humidity,
    light_intensity,
    noise_level
):
    temperature_score = calculate_parameter_score(
        temperature, 22, 26
    )

    humidity_score = calculate_parameter_score(
        humidity, 40, 60
    )

    light_score = calculate_parameter_score(
        light_intensity, 300, 500
    )

    noise_score = max(
        0,
        min(100, 100 - noise_level)
    )

    # Weighted comfort score
    overall_score = (
        temperature_score * 0.35 +
        humidity_score * 0.25 +
        light_score * 0.20 +
        noise_score * 0.20
    )

    overall_score = round(overall_score, 2)

    if overall_score >= 80:
        status = "Comfortable"
    elif overall_score >= 60:
        status = "Moderate"
    else:
        status = "Uncomfortable"

    return {
        "temperature_score": round(temperature_score, 2),
        "humidity_score": round(humidity_score, 2),
        "light_score": round(light_score, 2),
        "noise_score": round(noise_score, 2),
        "overall_score": overall_score,
        "status": status
    }


# Test the comfort score calculation
if __name__ == "__main__":

    result = calculate_comfort_score(
        temperature=28.5,
        humidity=65,
        light_intensity=450,
        noise_level=42
    )

    print("\nCLASSROOM COMFORT ANALYSIS")
    print("-------------------------")

    for parameter, score in result.items():
        print(f"{parameter}: {score}")
