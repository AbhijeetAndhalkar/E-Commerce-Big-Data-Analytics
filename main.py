import os
import shutil
from fastapi import FastAPI, UploadFile, File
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

@app.get("/")
def read_root():
    return {
        "status": "online",
        "message": "Retail Intelligence API is running! 🚀",
        "next_steps": "Please open http://localhost:5173 in your browser to view the React Frontend UI."
    }

# --- Bootstrap the pipeline engine once at startup ---
pipeline = RetailPipeline("data/Online_Retail.csv")

@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):
    """Accepts a CSV upload, saves it, and updates the pipeline engine."""
    os.makedirs("data", exist_ok=True)
    file_location = f"data/{file.filename}"
    
    # Save the physical file
    with open(file_location, "wb+") as file_object:
        shutil.copyfileobj(file.file, file_object)
        
    # Update the global pipeline parser to read from the new file
    global pipeline
    pipeline = RetailPipeline(file_location)
    
    return {"info": f"Dataset swapped to {file.filename} successfully."}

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
