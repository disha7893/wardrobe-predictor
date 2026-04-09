import pandas as pd
trend_df=pd.read_csv("data/fashion_trend_summary.csv")
print(trend_df.head())
weather_category = {
    "hot": "light",
    "cold": "warm",
    "rainy": "waterproof"
}

category_keywords = {

    "light": [
        "t-shirt", "tank", "tank top", "top", "crop top",
        "shirt", "casual shirt", "polo shirt",
        "dress", "summer dress", "mini dress",
        "cordset", "co-ord", "kurta", "kurti",
        "shorts", "denim shorts", "cargo shorts",
        "skirt", "mini skirt",
        "blouse", "camisole"
    ],

    "warm": [
        "sweater", "hoodie", "jacket", "coat",
        "blazer", "cardigan", "pullover",
        "overcoat", "puffer jacket",
        "denim jacket", "leather jacket",
        "tracksuit", "sweatshirt",
        "thermal", "thermal wear"
    ],

    "waterproof": [
        "raincoat", "windbreaker",
        "waterproof jacket",
        "rain jacket",
        "boots", "rain boots",
        "gumboots"
    ],

    "bottomwear": [
        "jeans", "denim jeans", "skinny jeans",
        "pants", "formal pants",
        "trousers", "cargo pants",
        "track pants", "joggers",
        "leggings", "chinos"
    ],

    "footwear": [
        "shoes", "sneakers", "running shoes",
        "boots", "sandals", "flip flops",
        "heels", "loafers", "flats",
        "sports shoes"
    ]
}

def classify_clothing(clothing):

    clothing = clothing.lower()

    for category, keywords in category_keywords.items():

        for word in keywords:
            if word in clothing:
                return category

    return "neutral"

def reflex_recommendation(weather):

    weather = weather.lower()

    if weather not in weather_category:
        return []

    required_category = weather_category[weather]

    candidates = []

    for clothing in trend_df["Clothing_type"]:

        category = classify_clothing(clothing)

        if category == required_category:
            candidates.append(clothing)

    return candidates

if __name__ == "__main__":
    print(reflex_recommendation("hot"))

# if __name__ == "__main__":
#     print(reflex_recommendation("hot"))