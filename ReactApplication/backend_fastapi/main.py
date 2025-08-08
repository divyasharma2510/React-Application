
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from predict import predict_demand_logic
from io import StringIO

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/predict-demand/")
async def predict_demand(file: UploadFile = File(...)):
    content = await file.read()
    try:
        df = pd.read_csv(StringIO(content.decode("utf-8")))
        if df.empty or df.columns.size == 0:
            return {"error": "Uploaded CSV is empty or has no columns."}
        result = predict_demand_logic(df)
        return result
    except Exception as e:
        return {"error": str(e)}