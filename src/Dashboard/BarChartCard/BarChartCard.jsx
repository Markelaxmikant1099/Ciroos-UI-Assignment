import React, { useMemo, useState } from "react";
import DATA from "./BarChartCardData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const FILTERS = {
  "7d": 7,
  "30d": 30,
  All: null,
};

const BarChartCard = () => {
  const [activeFilter, setActiveFilter] = useState("30d");

  const filteredData = useMemo(() => {
    const limit = FILTERS?.[activeFilter];
    return limit ? DATA?.slice(-limit) : DATA;
  }, [activeFilter]);

  return (
    <div className="relative z-10 w-[360px] rounded-xl bg-white p-5 shadow-md transition-all duration-200 hover:z-[10000] hover:shadow-xl hover:scale-[1.02]">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded bg-blue-500" />
          <h2 className="font-semibold text-gray-800">Items by Day</h2>
        </div>

        <div className="flex gap-2 text-xs">
          {Object.keys(FILTERS).map((key) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`rounded px-2 py-1 transition ${
                activeFilter === key
                  ? "bg-pink-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={filteredData}>
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />

            <Tooltip
              wrapperStyle={{ zIndex: 10000 }}
              cursor={{ fill: "transparent" }}
            />

            <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="url(#gradient)" />

            <defs>
              <linearGradient id="gradient" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarChartCard;
