# 🚀 Execution & Setup Instructions

Follow these steps explicitly to clone this Full-Stack portfolio project onto any machine and boot up the interactive REST API and web viewport simultaneously.

---

## ⚡ Quick Start: Copy/Paste Commands

Because this is an advanced decoupled application, you must run both the Python API (Backend) and the Javascript Viewport (Frontend) concurrently in **two separate terminal tabs** in VS Code.

### **Terminal Tab 1: Boot The Python Backend Engine**
Open a new terminal at the root directory (`E-Commerce Big Data Analytics`) and **copy/paste this exact block**:

```powershell
.\spark_env\Scripts\activate
pip install fastapi uvicorn pandas
uvicorn main:app --reload
```
*(Leave this terminal running! Uvicorn will bind securely to `http://localhost:8000`)*

### **Terminal Tab 2: Boot The React User Interface**
Open a **second, brand new terminal tab** at the root directory and **copy/paste this exact block**:

```powershell
cd frontend
npm install
npm run dev
```
*(A web browser will pop open connected to `http://localhost:5173`. The React logic will immediately fetch the big data from Terminal 1 and render the 500k+ rows instantly!)*

---

## 📂 Project Structure: What & Why
This project uses an industry-standard "Separation of Concerns" decoupled architecture. Here is where everything lives and exactly why:

*   **`data/`**: The massive `Online_Retail.csv` dataset lives strictly here. 
    *   *Why?* Raw databases should never clutter scripts. Keeping data isolated prevents accidental overwrites or repository syncing errors.
*   **`src/`**: The core execution engine logic lives here (`pipeline.py`).
    *   *Why?* `pipeline.py` contains the Object-Oriented `RetailPipeline` class that translates the raw data into JSON models. 
*   **`main.py`**: The Python REST API Router (Backend).
    *   *Why?* Powered by **FastAPI** and **Uvicorn**, this file establishes endpoints (`/api/dashboard`). It imports our `src/pipeline.py` processing algorithms dynamically and sends the aggregated metrics cleanly over HTTP.
*   **`frontend/`**: The React & Tailwind CSS web module.
    *   *Why?* We completely replaced synchronous dashboards with a highly reactive Node-based Single Page Application (SPA). `App.jsx` handles custom fetching mechanisms, routing, and complex CSS rendering logic without burdening the data engine.
*   **`notebooks/`**: Houses your raw `.ipynb` sandbox logic.
*   **`docs/`**: Holds our internal software documentation.

---

## 🛠 Troubleshooting & Common Gotchas

**1. "ENOENT: no such file or directory, open package.json"**
*   **Cause**: You likely ran `npm run dev` in the project root directory.
*   **Fix**: Be sure to navigate into the frontend directory first by running `cd frontend` before executing `npm install` or `npm run dev`.

**2. I see a `{"detail": "Not Found"}` error in the browser!**
*   **Cause**: You opened the `http://localhost:8000` URL that belongs to the Python backend. The backend just serves data to the frontend; it doesn't serve the visual dashboard, unless you hit the root `/` to see the welcome message or `/docs` to see the API swagger.
*   **Fix**: Always visit `http://localhost:5173` in your browser to interact with the visual React dashboard.
