
'''import pandas as pd
from io import StringIO

def predict_demand_logic(df: pd.DataFrame):
    # Ensure 'Date' is parsed correctly
    try:
        df['Date'] = pd.to_datetime(df['Date'], dayfirst=True )
    except Exception as e:
        return {"error": str(e)}

    # Basic dummy forecasting logic
    forecast = df.groupby('Store_Location')['Units_Sold'].sum().reset_index()
    forecast['Predicted_Units_Sold'] = forecast['Units_Sold'] * 1.1  # +10% as dummy logic

    # Simulate alert for low stock items
    low_stock_alerts = df[df['Stock_On_Hand'] < 10][['Store_Location', 'Product_ID', 'Stock_On_Hand']]

    return {
        "forecast": forecast.to_dict(orient="records"),
        "alerts": low_stock_alerts.to_dict(orient="records")
    }'''

import pandas as pd

def predict_demand_logic(df: pd.DataFrame):
    # Step 1: Convert Date
    df['Date'] = pd.to_datetime(df['Date'], dayfirst=True)

    # Step 2: Simple forecast logic (you can replace this with a model)
    forecast = df.groupby(['Product_ID', 'Store_Location'])['Units_Sold'].sum().reset_index()
    forecast['Predicted_Demand'] = forecast['Units_Sold'] * 1.1  # increase by 10%

    # Step 3: Merge with current stock
    stock_info = df[['Product_ID', 'Store_Location', 'Stock_On_Hand']].drop_duplicates()
    merged = pd.merge(forecast, stock_info, on=['Product_ID', 'Store_Location'], how='left')

    # Step 4: Calculate Suggested Restock
    merged['Suggested_Restock'] = (merged['Predicted_Demand'] - merged['Stock_On_Hand']).apply(lambda x: max(x, 0)).round()

    # Step 5: Live alerts
    alerts = merged[merged['Stock_On_Hand'] < 10][['Store_Location', 'Product_ID', 'Stock_On_Hand']]

    return {
        "forecast": merged.to_dict(orient='records'),
        "alerts": alerts.to_dict(orient='records')
    }
