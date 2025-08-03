"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const financial_record_1 = __importDefault(require("../scheme/financial-record"));
const router = express_1.default.Router();
// ✅ GET all records by userId
router.get("/getAllByUserID/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const records = await financial_record_1.default.find({ userId });
        if (!records.length) {
            return res.status(404).send("No records found for the user.");
        }
        res.status(200).json(records);
    }
    catch (err) {
        console.error("Error fetching records:", err);
        res.status(500).send("Internal server error.");
    }
});
// ✅ POST: Add a new record
router.post("/", async (req, res) => {
    try {
        const newRecord = new financial_record_1.default(req.body);
        const savedRecord = await newRecord.save();
        res.status(201).json(savedRecord);
    }
    catch (err) {
        console.error("Error creating record:", err);
        res.status(500).send("Failed to create record.");
    }
});
// ✅ PUT: Update a record by ID
router.put("/:id", async (req, res) => {
    try {
        const updatedRecord = await financial_record_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedRecord)
            return res.status(404).send("Record not found.");
        res.status(200).json(updatedRecord);
    }
    catch (err) {
        console.error("Error updating record:", err);
        res.status(500).send("Failed to update record.");
    }
});
router.delete("/:id", async (req, res) => {
    try {
        const deletedRecord = await financial_record_1.default.findByIdAndDelete(req.params.id);
        if (!deletedRecord)
            return res.status(404).send("Record not found.");
        res.status(200).json(deletedRecord);
    }
    catch (err) {
        console.error("Error deleting record:", err);
        res.status(500).send("Failed to delete record.");
    }
});
exports.default = router;
