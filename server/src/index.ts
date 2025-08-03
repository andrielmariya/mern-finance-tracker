import express, { Express, Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import financialRecordRouter from './routes/financial-records';



const app: Express = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
const mongoURI = "mongodb+srv://andrielmariyashinil:ZgstTLvkidY6lV6w@finance-tracker.6qvsj6l.mongodb.net/financeDB";

mongoose.connect(mongoURI)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((error) => {
        console.error("❌ MongoDB connection error:", error);
        process.exit(1); // Exit the process if DB connection fails
    });

// Root route
app.get("/", (_req: Request, res: Response) => {
    res.send("Hello from Finance Tracker backend!");
});

// Financial records API routes
app.use("/financial-records", financialRecordRouter);

// 404 handler for unknown routes
app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: "Route not found" });
});

// Start server
app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
});
