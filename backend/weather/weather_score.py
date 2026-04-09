def get_weather_scores(temperature, humidity):

    
    if temperature > 30:
        temp_type = "hot"
    elif temperature >= 20:
        temp_type = "moderate"
    else:
        temp_type = "cold"

    
    if humidity > 70:
        humid_type = "high"
    elif humidity >= 40:
        humid_type = "medium"
    else:
        humid_type = "low"

    temp_scores = {
        "hot": {
            "hoodie": 0.2, "jacket": 0.1, "t-shirt": 0.9,
            "kurti": 0.8, "jeans": 0.6
        },
        "moderate": {
            "hoodie": 0.5, "jacket": 0.4, "t-shirt": 0.8,
            "kurti": 0.7, "jeans": 0.7
        },
        "cold": {
            "hoodie": 0.9, "jacket": 0.9, "t-shirt": 0.3,
            "kurti": 0.5, "jeans": 0.6
        }
    }

    humidity_scores = {
        "high": {
            "hoodie": 0.2, "jacket": 0.1, "t-shirt": 0.9,
            "kurti": 0.85, "jeans": 0.6
        },
        "medium": {
            "hoodie": 0.5, "jacket": 0.4, "t-shirt": 0.8,
            "kurti": 0.75, "jeans": 0.7
        },
        "low": {
            "hoodie": 0.8, "jacket": 0.8, "t-shirt": 0.6,
            "kurti": 0.6, "jeans": 0.7
        }
    }

    final_scores = {}

    for item in temp_scores[temp_type]:
        final_scores[item] = round(
            0.6 * temp_scores[temp_type][item] +
            0.4 * humidity_scores[humid_type][item],
            2
        )

    return final_scores
