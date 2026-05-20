import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
const PORT = process.env.PORT || 5000;
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://127.0.0.1:8000/predict';

app.use(cors());

app.use(express.json({ limit: '10mb' }));

app.post('/api/classify', async (req, res) => {
    try {
        const { features } = req.body;
        
        if (!features || !Array.isArray(features)) {
            return res.status(400).json({ error: "Invalid features array provided." });
        }

        // Forward request to Python FastAPI ML service
        const response = await axios.post(ML_SERVICE_URL, {
            features: features
        });

        res.json(response.data);
    } catch (error) {
        console.error("Error communicating with ML service:", error.message);
        res.status(500).json({ error: "An error occurred during classification." });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
