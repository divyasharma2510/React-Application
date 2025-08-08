from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from demand_forecasting import predict_demand_logic
import io

app = FastAPI()

# CORS (if React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/predict-demand/")
async def predict_demand(file: UploadFile = File(...)):
    try:
        if not file.filename.endswith('.csv'):
            raise HTTPException(status_code=400, detail="Only CSV files are accepted")

        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))

        forecast_results = predict_demand_logic(df)

        return forecast_results

    except Exception as e:
        return {"error": str(e)}
