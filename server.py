from flask import Flask, request, send_file, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return send_file("index.html")

@app.route("/script.js")
def script():
    return send_file("script.js")

@app.route("/api")
def api():
    try:
        weight = float(request.args.get("weight"))
        height = float(request.args.get("height")) / 100

        bmi = weight / (height ** 2)

        if bmi < 18.5:
            status = "Недовага"
        elif bmi < 25:
            status = "Норма"
        elif bmi < 30:
            status = "Надмірна вага"
        else:
            status = "Ожиріння"

        return jsonify({
            "bmi": round(bmi, 2),
            "status": status
        })

    except:
        return jsonify({"error": "Invalid input"}), 400

app.run()