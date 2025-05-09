from flask import Flask, request, jsonify
import threading

import sys, os
# Add the repo root to sys.path so `common` and `scraping` modules are importable:
here = os.path.dirname(__file__)
repo_root = os.path.abspath(os.path.join(here, '..'))
sys.path.insert(0, repo_root)

from scraping.youtube.youtube_custom_scraper import scrape_video, scrape_channel


app = Flask(__name__)
API_KEY = os.getenv("API_KEY")           # (See **API Key Auth** below)
last_job_status = None
last_job_result = None

def run_scrape(config):
    global last_job_status, last_job_result
    last_job_status = "running"
    try:
        # --- Insert actual scraping logic here ---
        last_job_result = {"data": "..."} 
        last_job_status = "completed"
    except Exception as e:
        last_job_status = "failed"
        last_job_result = {"error": str(e)}

@app.route("/scrape", methods=["POST"])
def scrape():
    if request.headers.get("X-API-KEY") != API_KEY:
        return jsonify({"error": "Unauthorized"}), 401
    config = request.get_json()
    threading.Thread(target=run_scrape, args=(config,), daemon=True).start()
    return jsonify({"status": "started"}), 202

@app.route("/scrape/status", methods=["GET"])
def status():
    if request.headers.get("X-API-KEY") != API_KEY:
        return jsonify({"error": "Unauthorized"}), 401
    return jsonify({"status": last_job_status})

@app.route("/scrape/result", methods=["GET"])
def result():
    if request.headers.get("X-API-KEY") != API_KEY:
        return jsonify({"error": "Unauthorized"}), 401
    return jsonify({"result": last_job_result})


# if __name__ == '__main__':
    # app.secret_key = 'your_secret_key'
    # app.run(debug=True)
    # app.run(host='0.0.0.0', port=5000) #, debug=True)
