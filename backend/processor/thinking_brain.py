from processor.reflex_brain import classify_clothing, weather_category
from processor.trend_score import get_trend_score_from_dataset
from processor.wardrobe_loader import load_wardrobe

# fallback relationship ordered by closeness
weather_fallback = {
    "light": ["neutral", "warm"],
    "warm": ["neutral", "light"],
    "waterproof": ["warm", "neutral"]
}


def normalize_name(name):
    if not isinstance(name, str):
        return ""
    normalized = name.lower().strip()
    normalized = normalized.replace("_", " ").replace("-", " ")
    normalized = " ".join(normalized.split())
    return normalized


def thinking_brain(weather=None):

    wardrobe = load_wardrobe()

    if not wardrobe:
        return []

    weather_key = ""
    if isinstance(weather, dict):
        weather_key = weather.get("category", "").lower()
    elif isinstance(weather, str):
        weather_key = weather.lower()

    required_style = weather_category.get(weather_key, None)

    scored_items = []

    for item in wardrobe:
        clothing = item.get("type", "")
        trend = get_trend_score_from_dataset(clothing)
        item_style = classify_clothing(clothing)

        weather_score = 0.2
        if required_style:
            if item_style == required_style:
                weather_score = 1.0
            elif item_style in weather_fallback.get(required_style, []):
                weather_score = 0.6
            else:
                weather_score = 0.1
        else:
            weather_score = 0.6

        combined_score = round(0.6 * trend + 0.4 * weather_score, 3)

        scored_items.append({
            "image": item.get("image", ""),
            "image_url": f"http://127.0.0.1:5000/uploads/{item.get('image', '')}",
            "clothing": clothing,
            "type": clothing,
            "color": item.get("color", ""),
            "occasion": item.get("occasion", ""),
            "trend": round(trend, 2),
            "weather_score": weather_score,
            "combined_score": combined_score,
            "category_style": item_style
        })

    scored_items.sort(key=lambda x: x.get("combined_score", 0), reverse=True)
    return scored_items[:3]