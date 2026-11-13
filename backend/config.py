import os
from dotenv import load_dotenv

load_dotenv()

WATSONX_API_KEY = os.getenv("WATSONX_API_KEY", "")
WATSONX_PROJECT_ID = os.getenv("WATSONX_PROJECT_ID", "")
WATSONX_URL = os.getenv("WATSONX_URL", "https://us-south.ml.cloud.ibm.com")

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
MONGODB_DB = os.getenv("MONGODB_DB", "startup_blueprint")

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")

# Model available on eu-gb SartupBlueprint project
# (IBM Granite models require US-South; using Llama 3.3 70B available here)
GRANITE_MODEL = "meta-llama/llama-3-3-70b-instruct"
