import pandas as pd

def load_wardrobe():

    import os

    if not os.path.exists("clothing_data.csv"):
        return []

    try:
        df = pd.read_csv("clothing_data.csv", encoding="utf-8", on_bad_lines="skip")
    except UnicodeDecodeError:
        df = pd.read_csv("clothing_data.csv", encoding="cp1252", on_bad_lines="skip")
    except Exception as e:
        print(f"Warning: wardrobe load failed, falling back to manual parse: {e}")
        df = pd.read_csv("clothing_data.csv", encoding="cp1252", engine="python", on_bad_lines="skip")

    wardrobe = []

    for _, row in df.iterrows():

        wardrobe.append({
            "image": row["image"],
            "type": row["item_type"],
            "color": row["color"],
            "occasion": row["occasion"]
        })

    return wardrobe