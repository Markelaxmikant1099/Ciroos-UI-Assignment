import React, { useState } from "react";

const DataTable = () => {
  const data = [
    {
      id: "ITEM-0001",
      title: "Fix chart",
      category: "B",
      status: "New",
      date: "Sep 30, 2025",
      amount: "$79,722",
    },
    {
      id: "ITEM-0003",
      title: "Analyze dashboard",
      category: "B",
      status: "Completed",
      date: "Sep 27, 2025",
      amount: "$22,425",
    },
    {
      id: "ITEM-0005",
      title: "Design API",
      category: "B",
      status: "New",
      date: "Sep 15, 2025",
      amount: "$33,283",
    },
    {
      id: "ITEM-0008",
      title: "Analyze component",
      category: "B",
      status: "New",
      date: "Sep 15, 2025",
      amount: "$1,274",
    },
  ];

  /* 🔍 Search state */
  const [search, setSearch] = useState("");

  /* 🔍 Filter by ID or Title */
  const filteredData = data.filter(
    (item) =>
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="w-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-100">
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-4 w-1 rounded bg-purple-500" />
          <h2 className="text-sm font-semibold text-gray-800">Data Items</h2>
        </div>
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or ID..."
            className="w-64 rounded-lg border border-gray-200 bg-gray-50 px-9 py-2 text-sm text-gray-700 placeholder-gray-400
                       focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100"
          />
          <svg
            className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
            />
          </svg>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 ">
              {["ID", "Title", "Category", "Status", "Date", "Amount"]?.map(
                (col) => (
                  <th key={col} className="px-6 py-3 text-left font-medium ">
                    <div className="flex items-center gap-1">
                      {col}
                      <span className="text-gray-400">⇅</span>
                    </div>
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id} className="transition hover:bg-gray-50/60">
                  <td className="px-6 py-4 text-xs font-medium text-gray-500">
                    {item.id}
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-900">
                    {item.title}
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-xs font-semibold text-amber-700">
                      {item.category}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium
                        ${
                          item.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-gray-500">{item.date}</td>

                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {item.amount}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-10 text-center text-sm text-gray-500"
                >
                  No results found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
