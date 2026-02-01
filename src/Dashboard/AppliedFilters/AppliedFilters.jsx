import React from "react";

const AppliedFilters = ({ filters, totalItems, clearAll, removeFilter }) => {
  if (!filters?.length) return null;

  return (
    <div className="flex items-center justify-between rounded-md bg-pink-100 px-4 py-1 text-sm ">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-gray-600">
          Filters applied ({filters.length}):
        </span>

        {filters?.map((filter) => (
          <span
            key={filter.key}
            className={`flex items-center gap-1 border rounded-full px-3 my-2 ${filter.bgClass}`}
            style={{ color: filter.color, borderColor: filter.color }}
          >
            <span className="font-medium">{filter.label}:</span>
            <span>{filter.value}</span>

            <button
              onClick={() => removeFilter(filter.key)}
              className="ml-1 hover:opacity-80 focus:outline-none"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <span className="text-gray-500">
          {" "}
          {filters?.reduce((sum, itm) => sum + (itm?.items ?? 0), 0)} {""}/ 250
          items
        </span>
        <button onClick={clearAll} className="text-pink-600 hover:underline">
          Clear all
        </button>
      </div>
    </div>
  );
};

export default AppliedFilters;
