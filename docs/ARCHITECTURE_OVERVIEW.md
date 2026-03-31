# 🧠 Architecture Overview: What We Built & How It Works

If you are a Recruiter, Engineering Manager, or Developer exploring this codebase, this document provides a comprehensive structural breakdown of the modernized "Microservices" methodology powering this E-Commerce analytics pipeline.

## 1. The Goal
We designed this suite to intake massive datasets (half a million rows of Retail Analytics payload), cleanse messy business data, and pipe the high-level aggregation outputs dynamically through an internal REST API framework securely into an elegant React JS viewport. 

To achieve this, we utilized **Pandas** for lightning-fast C-compiled execution and **FastAPI** to handle decoupled endpoints. Then, instead of mapping visuals onto legacy monolithic templates, we built a modern UI specifically across robust React state logic utilizing CSS Utility tokens (Tailwind).

## 2. The File Architecture
The project strictly isolates algorithmic logic from network requests, and entirely isolates both from user-facing UI configurations.

```text
E-Commerce Big Data/
├── data/
│   └── Online_Retail.csv       (Our raw CSV, kept completely isolated)
├── src/
│   └── pipeline.py             (The Engine: The Class computing the transformations)
├── frontend/
│   └── src/App.jsx             (The Viewport: React Dashboard rendering)
├── docs/                       (Repository guidelines)
├── notebooks/                  (Sandbox for testing experimental algorithms)
└── main.py                     (The API Router: Defines exact endpoints via FastAPI)
```

## 3. How the Backend Pipeline Works natively (`src/pipeline.py`)

In standard Data Engineering, there is a fundamental pipeline methodology called the **Medallion Architecture**. We built this explicitly in OOP structures via `RetailPipeline`.

*   **BRONZE: Ingestion**
    We encapsulate the raw data extraction in `__init__`. When the UI mounts it, it parses `Encoding='ISO-8859-1'`, avoiding crashes natively.
*   **SILVER: The Cleaning Factory**
    Inside `run_etl()`, messy variables are scrubbed out algorithmically: 
    - `dropna()` surgically roots out anonymous entries (Missing Customer IDs). 
    - Cancelled orders (Invoice values marked exclusively with 'C') are pruned using boolean inverted arrays (`~`).
*   **GOLD: Business Insights**
    Finally, `get_gold_stats()` groups our valid model into highly compressed Business Insights (e.g., Top Markets).

## 4. The API Routing Matrix (`main.py`)

Using `FastAPI`, the system mounts to local port `8000`. The file invokes `get_stats()` exclusively to call `RetailPipeline("data/Online_Retail.csv")`. 

The most important facet of this routing system involves handling Cross-Origin Resource Sharing (CORS). We explicitly mounted `CORSMiddleware` configuration natively—this is required anytime independent external logic sets (like Web Apps) attempt to asynchronously `fetch()` data from localized routing environments securely.

## 5. The Frontend Consumption Model (`frontend/src/App.jsx`)

The system eliminates heavy monolithic architectures. Inside `App.jsx`, React utilizes `useEffect()` hooks to inherently connect to the `/api/dashboard-stats` payload array instantiated by Python!

If the React `fetch` command discovers anomalies (e.g., the Uvicorn engine hasn't started yet), React catches the logic locally rendering explicit red DOM nodes notifying the developer dynamically. There are no UI freezes—it represents sophisticated full-stack architecture mapping Data Engine integrations securely from backend computation directly to stylized User Interfaces!
