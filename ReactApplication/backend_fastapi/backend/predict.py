
import pandas as pd

def predict_demand_logic(df: pd.DataFrame):
    try:
        df['Date'] = pd.to_datetime(df['Date'], dayfirst=True)
    except Exception as e:
        return {"error": str(e)}

    # Dummy logic: Add predicted_demand column
    df['Predicted_Demand'] = df['Units_Sold'].rolling(window=3, min_periods=1).mean().shift(1).fillna(0).astype(int)
    summary = df[['Date', 'Product_ID', 'Units_Sold', 'Predicted_Demand']].tail(10)
    return summary.to_dict(orient='records')
