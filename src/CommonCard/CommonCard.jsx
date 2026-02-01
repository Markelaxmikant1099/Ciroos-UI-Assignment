import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

/* ---------- Custom Tooltip ---------- */
const CustomTooltip = ({ active, payload, total }) => {
  if (active && payload && payload.length) {
    const { label, value } = payload[0].payload;

    return (
      <div className="rounded-lg bg-white px-3 py-2 text-sm shadow-lg">
        <p className="font-medium">{label}</p>
        <p className="text-gray-500">
          {value} ({((value / total) * 100).toFixed(1)}%)
        </p>
      </div>
    );
  }
  return null;
};

const CommonCard = ({ title, data, filterKey, HandleFilters }) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  const handleSliceClick = (item) => {
    if (!HandleFilters) return;

    HandleFilters((prev = []) => {
      const newItem = {
        key: filterKey,
        label: filterKey,
        value: item.label,
        color: item.color,
        items: item.value,
      };

      const index = prev.findIndex((f) => f.key === filterKey);
      if (index !== -1) {
        const updated = [...prev];
        updated[index] = newItem;
        return updated;
      }
      return [...prev, newItem];
    });
  };

  return (
    <div className="relative z-10 w-[360px] rounded-xl bg-white p-5 shadow-md transition-all duration-200 hover:z-[10000] hover:shadow-xl hover:scale-[1.02]">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <span className="h-4 w-1 rounded bg-purple-500" />
        <h2 className="font-semibold text-gray-800">{title}</h2>
      </div>

      {/* Chart */}
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={2}
              stroke="none"
              onClick={handleSliceClick}
              className="cursor-pointer"
            >
              {data.map((item, index) => (
                <Cell key={index} fill={item.color} />
              ))}
            </Pie>

            <Tooltip
              content={<CustomTooltip total={total} />}
              wrapperStyle={{ zIndex: 10000 }}
              cursor={{ fill: "transparent" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Divider */}
      <div className="my-4 h-px bg-gray-200" />

      {/* Legend */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        {data.map((item) => (
          <div
            key={item.label}
            onClick={() => handleSliceClick(item)}
            className="flex cursor-pointer items-center gap-2 rounded p-1 hover:bg-gray-50"
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <div>
              <p className="font-medium text-gray-700">{item.label}</p>
              <p className="text-gray-500">
                {item.value} ({((item.value / total) * 100).toFixed(1)}%)
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommonCard;
