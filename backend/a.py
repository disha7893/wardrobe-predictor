from weather.fetch_weather import fetch_weather

weather = fetch_weather("Vadodara")
print(weather)

from weather.weather_score import get_weather_scores
scores = get_weather_scores(
    weather["temperature"],
    weather["humidity"]
)

print(scores)

import json
from datetime import datetime

from weather.fetch_weather import fetch_weather
from weather.weather_score import get_weather_scores

city = "Vadodara"  

weather = fetch_weather(city)

scores = get_weather_scores(
    weather["temperature"],
    weather["humidity"]
)

weather_output = {
    "city": city,
    "temperature": weather["temperature"],
    "humidity": weather["humidity"],
    "scores": scores,
    "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
}

with open("data/weather_scores.json", "w") as f:
    json.dump(weather_output, f, indent=2)

print("Weather data saved successfully")

