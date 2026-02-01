import React, { useState } from "react";
import CommonCard from "../CommonCard/CommonCard";
import BarChartCard from "./BarChartCard/BarChartCard";
import DashboardHeader from "./DashboardHeader";
import DataTable from "./DataTable/DataTable";
import AppliedFilters from "./AppliedFilters/AppliedFilters";

const Dashboard = () => {
  const [filters, setFilters] = useState([]);

  const handleFilters = (data) => setFilters(data);
  const clearAll = () => setFilters([]);
  const removeFilter = (key) =>
    setFilters((prev) => prev.filter((f) => f.key !== key));

  return (
    <div className="min-h-screen bg-slate-50 overflow-visible">
      <DashboardHeader />

      {filters.length > 0 && (
        <AppliedFilters
          filters={filters}
          totalItems={250}
          removeFilter={removeFilter}
          clearAll={clearAll}
        />
      )}

      {/* GRID */}
      <div className="grid w-full grid-cols-1 gap-6 mt-2 lg:grid-cols-3 overflow-visible">
        <div className="relative overflow-visible">
          <CommonCard
            title="Status Distribution"
            filterKey="Status"
            data={[
              { label: "New", value: 57, color: "#8b5cf6" },
              { label: "In Progress", value: 64, color: "#3b82f6" },
              { label: "Completed", value: 68, color: "#10b981" },
              { label: "Blocked", value: 61, color: "#ef4444" },
            ]}
            HandleFilters={handleFilters}
          />
        </div>

        <div className="relative overflow-visible">
          <CommonCard
            title="Category Distribution"
            filterKey="Category"
            data={[
              { label: "A", value: 62, color: "#ec4899" },
              { label: "B", value: 58, color: "#f59e0b" },
              { label: "C", value: 57, color: "#06b6d4" },
              { label: "D", value: 73, color: "#8b5cf6" },
            ]}
            HandleFilters={handleFilters}
          />
        </div>

        <div className="relative overflow-visible">
          <BarChartCard title="Items by Day" />
        </div>
      </div>

      <DataTable />
    </div>
  );
};

export default Dashboard;
