from flask import Flask, request, redirect, jsonify
import os
import csv
from processor.thinking_brain import thinking_brain
from flask_cors import CORS


os.makedirs("uploads", exist_ok=True)
app = Flask(__name__)
@app.route('/upload', methods=['POST'])
def upload():

    image = request.files.get('clothing') or request.files.get('image')
    if image is None:
        return jsonify({"error": "No clothing image file provided"}), 400

    item_type = request.form.get('item_type')
    color = request.form.get('color')
    occasion = request.form.get('occasion')

    if not all([item_type, color, occasion]):
        return jsonify({"error": "Missing item_type, color, or occasion"}), 400

    filename = os.path.basename(image.filename)
    save_path = os.path.join("uploads", filename)
    image.save(save_path)

    row = [image.filename, item_type, color, occasion]

    with open("clothing_data.csv", "a", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(row)

    from flask import jsonify

    return jsonify({"message": "Upload successful"})

CORS(app)

from weather.fetch_weather import fetch_weather
from flask import render_template
@app.route('/recommend')
def recommend():

    weather_data = fetch_weather()
    if weather_data is None:
        weather_data = {
            "temperature": None,
            "humidity": None,
            "condition": "unknown",
            "category": "hot"
        }

    recommendations = thinking_brain(weather_data.get("category", "hot"))

    return jsonify({
        "weather": weather_data,
        "recommendations": recommendations
    })


@app.route('/forecast')
def forecast():
    from weather.fetch_weather import fetch_forecast

    forecast_data = fetch_forecast()
    if forecast_data is None:
        return jsonify({"error": "Unable to get forecast"}), 503

    return jsonify({"forecast": forecast_data})

@app.route('/wardrobe', methods=['GET'])
def get_wardrobe():
    from processor.wardrobe_loader import load_wardrobe

    wardrobe = load_wardrobe()
    for item in wardrobe:
        item["image_url"] = f"http://127.0.0.1:5000/uploads/{item['image']}"

    return jsonify(wardrobe)

@app.route('/wardrobe', methods=['DELETE'])
def delete_wardrobe_item():
    import os
    import csv

    image_name = request.args.get('image_name')
    if not image_name:
        return jsonify({"error": "Missing image_name"}), 400

    # delete from CSV
    if not os.path.exists("clothing_data.csv"):
        return jsonify({"error": "Data file not found"}), 404

    surviving = []
    deleted = False
    encoding = "utf-8"

    try:
        with open("clothing_data.csv", newline="", encoding=encoding) as f:
            reader = csv.reader(f)
            for row in reader:
                if len(row) >= 1 and row[0] == image_name:
                    deleted = True
                else:
                    surviving.append(row)
    except UnicodeDecodeError:
        encoding = "cp1252"
        with open("clothing_data.csv", newline="", encoding=encoding) as f:
            reader = csv.reader(f)
            for row in reader:
                if len(row) >= 1 and row[0] == image_name:
                    deleted = True
                else:
                    surviving.append(row)

    if not deleted:
        return jsonify({"error": "Item not found"}), 404

    with open("clothing_data.csv", "w", newline="", encoding=encoding) as f:
        writer = csv.writer(f)
        writer.writerows(surviving)

    # remove file from uploads
    upload_path = os.path.join("uploads", image_name)
    if os.path.exists(upload_path):
        try:
            os.remove(upload_path)
        except Exception as e:
            print(f"Error removing file {upload_path}: {e}")

    return jsonify({"message": "Item deleted"})

from flask import send_from_directory
@app.route('/uploads/<filename>' )
def uploaded_file(filename):
    return send_from_directory("uploads", filename)


if __name__ == "__main__":
    app.run(debug=True)