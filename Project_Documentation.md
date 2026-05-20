# Micro-Doppler Classification System

## 1. Project Overview & Aim
The primary objective of this project is to accurately differentiate between **Birds** and **Drones** utilizing radar **Micro-Doppler** signatures. Radar returns from aerial targets generate incredibly complex and dense data arrays (in this project, 5000 continuous numerical features per reading). Because recognizing subtle kinematic differences manually is impossible, we built an automated, end-to-end full-stack pipeline that employs Machine Learning to map the Micro-Doppler feature sets to reliable, high-confidence classifications.

---

## 2. What We Have Built
We structured this project as a modern, decoupled **3-Tier Microservice Architecture**. This is standard in enterprise systems as it isolates responsibilities and enhances scalability.

1. **The Machine Learning Engine (`ml-service`):**
   - We utilized a synthetic dataset of Micro-Doppler signatures containing 200 samples and exactly 5000 features per target return.
   - We preprocessed the raw CSV data, extracted features from the binary labels, and trained a powerful **Random Forest Classifier**.
   - The Random Forest successfully isolated the structural differences between drone propellers and bird wings, achieving an exceptional **100% precision and accuracy** during train-test evaluation.
   - The trained model was localized (exported) and wrapped inside an autonomous microservice API capable of inferring new payload vectors incredibly fast.

2. **The API Gateway / Middleware (`backend`):**
   - We deployed a highly efficient routing backend. Because sending arrays containing 5000 decimal points creates large HTTP payloads, standard connections often drop them.
   - We customized an intermediary server to safely buffer up to 10MB of data, implement strict Cross-Origin (CORS) rules to protect endpoints, and neatly proxy traffic from the client-side straight directly over to the Python ML server.

3. **The Web Dashboard Demo (`frontend`):**
   - A responsive, highly polished Progressive Web Application was built to demonstrate the project visually to users.
   - We utilized high-end "Glassmorphism" UI patterns, a seamless dark aesthetic, and state-driven animations.
   - For rapid demonstration capabilities during presentations, we integrated a "Load Sample Signature" function so that the user does not manually have to import 5000 variables into a text box.

---

## 3. Technology Stack Used
We utilized best-in-class, modern development frameworks to ensure performance and viability.

### **Artificial Intelligence & Data**
* **Python 3**: For computationally intensive tensor manipulation.
* **Scikit-Learn**: Allowed us to train, deploy, and evaluate the `RandomForestClassifier`.
* **Pandas**: Used to strictly extract, slice, and coerce the raw un-headered dataset format.

### **Server infrastructure**
* **FastAPI (Python) + Uvicorn**: A blazing fast modern framework utilized solely to expose the Random Forest model over a local `POST /predict` API.
* **Node.js + Express.js**: Used as the secondary Web Server / Intermediary REST layer to parse user requests and maintain infrastructure security and scaling buffers.

### **Frontend Interface**
* **React 18 & Vite**: The client-side dashboard framework providing instant hot-reloading and granular state management.
* **Vanilla CSS Integration**: Used to build custom Glassmorphism panels securely bounding standard CSS variables and pulse animations.
* **Axios & Lucide React**: Handled asynchronous API promises (fetches) and SVG vector icon mapping based on the conditional status of the target output (Bird icon vs Drone Plane icon).

---

## 4. Work Flow Execution (How to explain the process sequentially)
If your guide asks how data travels through the system, here is the journey:

1. **The Request**: The user enters the React UI and inputs 5000 floating-point numbers indicating a radar return. They click "Classify Target".
2. **The Gateway Handshake**: React wraps the features securely in a JSON payload and `POST`s it to the Node.js Express server (`http://localhost:5000/api/classify`).
3. **The AI Inference**: Express validates the array and forwards the traffic to the Python FastAPI microservice (`http://localhost:8000/predict`). 
4. **The Evaluation**: Python transforms the JSON array into an optimized NumPy matrix and pushes it through the pre-trained `rf_model.pkl` Random Forest model.
5. **The Resolution**: The AI calculates the return `[0]` (Bird) or `[1]` (Drone), and cascades the JSON response safely all the way back up to React.
6. **The Interaction**: The dashboard catches the response, halts its loading animation, and visually pops up the correct entity accompanied by a confidence interval.

---

## 5. How to Run the Project Locally
To start the entire full-stack system, you need to open **three separate terminals**, one for each service. Navigate to the project root (`Minor_project/`) before starting.

### Step 1: Start the Python ML Service
In the first terminal, navigate to the `ml-service` directory and start the FastAPI model inference server.
```bash
cd ml-service
python -m uvicorn app:app --host 0.0.0.0 --port 8000
```
*Note: This server handles the machine learning mathematical load locally on port 8000.*

### Step 2: Start the Node.js API Gateway
In the second terminal, navigate into the `backend` folder and spark up the Express router.
```bash
cd backend
npm start
```
*Note: This starts the RESTful gateway proxy securely on port 5000.*

### Step 3: Start the UI Dashboard
In the final terminal, navigate to the `frontend` folder and run the Vite environment.
```bash
cd frontend
npm run dev
```
*Note: This will deploy the React web application interface.*

### Step 4: Access the Dashboard
Once all three systems are live, simply open up your web browser (Chrome, Edge, Safari) and navigate to:
**[http://localhost:5173/](http://localhost:5173/)**

You are now ready to test the AI!
