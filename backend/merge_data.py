import json
import pandas as pd

with open("data/pinterest_trends.json") as f:
    trends = json.load(f)

with open("data/weather_scores.json") as f:
    weather = json.load(f)["scores"]

with open("data/user_preferences.json") as f:
    preferences = json.load(f)


categories = set(trends) | set(weather) | set(preferences)

rows = []

for cat in categories:
    rows.append({
        "Category": cat,
        "Trend_Score": trends.get(cat, 0),
        "Weather_Score": weather.get(cat, 0),
        "Preference_Score": preferences.get(cat, 0)
    })

df = pd.DataFrame(rows)


df.to_excel("data/final_feature_table_phase1.xlsx", index=False)
df.to_csv("data/final_feature_table_phase1.csv", index=False)

print("table created successfully")
