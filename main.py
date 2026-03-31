from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.pipeline import RetailPipeline

app = FastAPI(title="Retail Intelligence API")

# --- CORS: Allow the Vite dev server to fetch data ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Bootstrap the pipeline engine once at startup ---
pipeline = RetailPipeline("data/Online_Retail.csv")

@app.get("/api/dashboard")
def get_dashboard():
    """
    Runs the Bronze → Silver → Gold ETL pipeline and returns
    a JSON payload shaped exactly for the React frontend.
    """
    # Silver Layer: cleansed DataFrame
    clean_df = pipeline.run_etl()

    # Gold Layer: top 10 countries by revenue
    top_countries = pipeline.get_gold_stats(clean_df)

    # --- Metrics ---
    total_revenue   = round(float(clean_df["TotalSales"].sum()), 2)
    total_orders    = int(clean_df["InvoiceNo"].nunique())
    avg_order_value = round(total_revenue / total_orders, 2) if total_orders else 0.0

    # --- Chart data: list of {Country, Revenue} dicts ---
    chart_data = [
        {"Country": country, "Revenue": round(float(revenue), 2)}
        for country, revenue in top_countries.items()
    ]

    return {
        "metrics": {
            "totalRevenue":   total_revenue,
            "totalCustomers": total_orders,        # labelled "Orders" in UI
            "avgOrderValue":  avg_order_value,
        },
        "chartData": chart_data,
    }
