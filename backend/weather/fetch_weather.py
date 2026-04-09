import requests

API_KEY = "a0df87a04287e6103d0aa7a191699b1a"
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

def fetch_weather(city="Vadodara"):

    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric"
    }

    response = requests.get(BASE_URL, params=params)

    if response.status_code != 200:
        print("Weather API error")
        return None

    data = response.json()

    temperature = data["main"]["temp"]
    humidity = data["main"]["humidity"]
    condition = data["weather"][0]["main"].lower()

    
    if "rain" in condition:
        category = "rainy"
    elif temperature >= 30:
        category = "hot"
    elif temperature <= 15:
        category = "cold"
    else:
        category = "mild"

    weather_data = {
        "temperature": temperature,
        "humidity": humidity,
        "condition": condition,
        "category": category
    }

    return weather_data


def fetch_forecast(city="Vadodara", days=5):
    # Fetch 5-day forecast from OpenWeatherMap (3h intervals)
    url = "https://api.openweathermap.org/data/2.5/forecast"
    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric"
    }

    response = requests.get(url, params=params)
    if response.status_code != 200:
        print("Forecast API error")
        return None

    data = response.json()
    list_data = data.get("list", [])

    # Group by yyyy-mm-dd and summarize min/max/condition
    day_map = {}
    for item in list_data:
        ts = item.get("dt_txt", "")
        if not ts:
            continue
        date = ts.split(" ")[0]
        temp = item.get("main", {}).get("temp")
        humidity = item.get("main", {}).get("humidity")
        condition = item.get("weather", [{}])[0].get("main", "Unknown")

        if date not in day_map:
            day_map[date] = {
                "date": date,
                "temp_min": temp,
                "temp_max": temp,
                "humidity_sum": humidity or 0,
                "humidity_count": 1 if humidity is not None else 0,
                "condition": condition,
                "count": 1,
            }
        else:
            d = day_map[date]
            if temp is not None:
                d["temp_min"] = min(d["temp_min"], temp)
                d["temp_max"] = max(d["temp_max"], temp)
            if humidity is not None:
                d["humidity_sum"] += humidity
                d["humidity_count"] += 1
            # choose the first forecast condition for the day
            d["count"] += 1

    sorted_days = sorted(day_map.values(), key=lambda x: x["date"])
    forecast = []
    for d in sorted_days[:days]:
        avg_humidity = d["humidity_sum"] // d["humidity_count"] if d["humidity_count"] > 0 else None
        forecast.append({
            "date": d["date"],
            "temp_min": d["temp_min"],
            "temp_max": d["temp_max"],
            "condition": d["condition"],
            "humidity": avg_humidity,
        })

    return forecast