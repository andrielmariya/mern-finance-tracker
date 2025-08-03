import express, { Request, Response } from "express";
import FinancialRecordModel from "../scheme/financial-record";

const router = express.Router();

// ✅ GET all records by userId
router.get("/getAllByUserID/:userId", async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const records = await FinancialRecordModel.find({ userId });

        if (!records.length) {
            return res.status(404).send("No records found for the user.");
        }

        res.status(200).json(records);
    } catch (err) {
        console.error("Error fetching records:", err);
        res.status(500).send("Internal server error.");
    }
});

// ✅ POST: Add a new record
router.post("/", async (req: Request, res: Response) => {
    try {
        const newRecord = new FinancialRecordModel(req.body);
        const savedRecord = await newRecord.save();
        res.status(201).json(savedRecord);
    } catch (err) {
        console.error("Error creating record:", err);
        res.status(500).send("Failed to create record.");
    }
});

// ✅ PUT: Update a record by ID
router.put("/:id", async (req: Request, res: Response) => {
    try {
        const updatedRecord = await FinancialRecordModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedRecord) return res.status(404).send("Record not found.");
        res.status(200).json(updatedRecord);
    } catch (err) {
        console.error("Error updating record:", err);
        res.status(500).send("Failed to update record.");
    }
});


router.delete("/:id", async (req: Request, res: Response) => {
    try {
        const deletedRecord = await FinancialRecordModel.findByIdAndDelete(req.params.id);

        if (!deletedRecord) return res.status(404).send("Record not found.");
        res.status(200).json(deletedRecord);
    } catch (err) {
        console.error("Error deleting record:", err);
        res.status(500).send("Failed to delete record.");
    }
});

export default router;