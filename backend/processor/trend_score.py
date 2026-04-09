def normalize(value, max_value=100):
    return round(value / max_value, 2)

def growth_rate(current, previous):
    if previous == 0:
        return 0
    return round((current - previous) / previous, 2)
def trend_score(growth):
    if growth > 0.20:
        return 1.0
    elif growth > 0.10:
        return 0.7
    else:
        return 0.4

import pandas as pd


trend_df = pd.read_csv("data/fashion_trend_summary.csv")

def get_trend_score_from_dataset(clothing_type):
    
    clothing_type = clothing_type.lower()

    row = trend_df[trend_df["Clothing_type"].str.lower() == clothing_type.lower()]

    if not row.empty:
        return float(row["trend_score"].values[0])

    return 0.5

