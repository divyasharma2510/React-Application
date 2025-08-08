import pandas as pd
import numpy as np
from datetime import timedelta

def predict_demand_logic(df: pd.DataFrame):
    # --- 1. Clean & preprocess
    df['Date'] = pd.to_datetime(df['Date'])
    df = df.sort_values(by='Date')

    # --- 2. Aggregate daily demand
    daily_sales = df.groupby('Date')['Units_Sold'].sum().reset_index()

    # --- 3. Simple model: 7-day moving average for next 7 days
    daily_sales['Forecast'] = daily_sales['Units_Sold'].rolling(window=7).mean()
    last_date = daily_sales['Date'].max()

    forecast_dates = [last_date + timedelta(days=i) for i in range(1, 8)]
    forecast_values = [round(daily_sales['Forecast'].iloc[-1])] * 7

    forecast = [
        {"date": d.strftime("%Y-%m-%d"), "predicted_units": u}
        for d, u in zip(forecast_dates, forecast_values)
    ]

    # --- 4. Alerts per store & product
    alerts = []
    grouped = df.groupby(['Store_Location', 'Product_ID']).last().reset_index()
    for _, row in grouped.iterrows():
        if row['Stock_On_Hand'] < row['Units_Sold'] * 3:
            alerts.append(
                f"⚠️ Store {row['Store_Location']} may run out of Product {row['Product_ID']} in 3 days!"
            )

    return {
        "forecast": forecast,
        "alerts": alerts,
    }
