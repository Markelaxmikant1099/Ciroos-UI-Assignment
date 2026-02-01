import React from "react";

const DashboardHeader = () => {
  return (
    <div className="w-full mb-2 bg-white">
      <div className="flex items-start gap-3 px-6 py-4">
        {/* Icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-500 text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3v18h18M7 13v5m4-9v9m4-6v6"
            />
          </svg>
        </div>

        {/* Text */}
        <div>
          <h1 className="text-sm font-semibold text-purple-600 text-left">
            Interactive Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Click chart segments or bars to filter the data table. Multiple
            selections within the same chart use OR logic; selections across
            different charts use AND logic.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
