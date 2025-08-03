import React from "react";
import { FinancialRecordForm } from "./financial-record-form";
import { FinancialRecordList } from "./financial-record-list";

export const DashboardPage = () => {
    return (
        <div className="dashboard-container min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
                    Finance Tracker
                </h1>
                <FinancialRecordForm />
                <FinancialRecordList />
            </div>
        </div>
    );
};
