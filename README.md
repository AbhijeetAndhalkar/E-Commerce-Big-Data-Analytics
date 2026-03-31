# 🛍️ Full-Stack E-Commerce Data Analytics Pipeline

A professional, end-to-end data engineering portfolio project implementing the **Medallion Architecture** (Bronze, Silver, Gold). This explicit microservice architecture deploys massively dimensional retail datasets rapidly by leveraging pure structural REST Python algorithms routed directly into a sleek, premium React JS / Tailwind CSS viewport!

---

## 🏗️ Project Overview & Architecture

This application acts as a hallmark of true Enterprise full-stack decoupling. The logic operates universally across two detached environments: a Fast API Data Processor and a Node JS user viewport.

1. **Bronze & Silver Layers (The Engine):** Utilizing `pandas` and vector mappings explicitly isolated within `src/pipeline.py`.
2. **Gold Layer Router (`main.py`):** The Python codebase establishes an asynchronous RESTful framework powered by `FastAPI` and `uvicorn`. The logic fetches JSON data specifically calculated by the mathematical `pipeline.py` constraints and serves it to authorized clients across CORS boundaries.
3. **The Web Application (`frontend/`):** Stripping restrictive Python UI frameworks (like Streamlit), we utilize high-performance **React Hooks** mapping asynchronous `fetch` calls dynamically onto gorgeous **Tailwind CSS** responsive grids. 

---

## 📂 Repository Structure

The enterprise "Separation of Concerns" layout explicitly splits API algorithms from static web views:

```text
E-Commerce Big Data Analytics/
│
├── data/
│   └── Online_Retail.csv       <-- The raw dataset (Bronze Layer origin)
│
├── src/
│   ├── __init__.py             
│   └── pipeline.py             <-- The OOP Data Engineering Engine (RetailPipeline class)
│
├── frontend/                   <-- The React JS & Node Application Directory
│   ├── src/App.jsx             <-- Core Dashboard mapping JSON to UI constraints
│   └── tailwind.config.js      <-- Tailwind aesthetic tokens
│
├── docs/                       <-- Internal Software Engineering Instructions
│   ├── ARCHITECTURE_OVERVIEW.md
│   └── INSTRUCTIONS.md         <-- Highly detailed Setup & Execution logic
│
├── notebooks/                  <-- Jupyter sandbox workspace (.ipynb)
├── main.py                     <-- The FastAPI Python Server mapping JSON endpoints
└── requirements.txt            <-- Standardized Python ecosystem dependency lock
```

---

## 🚀 Execution Instructions

*For complete, heavily detailed execution instructions, read the `docs/INSTRUCTIONS.md` file!*

Because this is an advanced decoupled application, it requires **two active terminal sessions** to boot properly:

1. **Terminal 1 (Backend)**: Activate your python space, trigger `pip install fastapi uvicorn pandas`, and boot the `main.py` router by utilizing `uvicorn main:app --reload`.
2. **Terminal 2 (Frontend)**: CD directly into `frontend/`. Establish the environment utilizing `npm install`, then execute the active local interface by invoking `npm run dev`. 

The system maps the decoupled `pipeline.py` computations across localhost `8000` securely into the port `5173` DOM elements!
