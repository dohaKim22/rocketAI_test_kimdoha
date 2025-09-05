import React from "react";

const dummyData = {
  title: "김도하님의 사주",
  date: "2004년 2월05일 02:00",
  headers: ["시", "일", "월", "년"],
  rows: [
    { label: "十星 (십성)", values: ["傷官", "比肩", "傷官", "傷官"] },
    { label: "天干 (천간)", values: ["甲", "丁", "癸", "癸"], type: "circle" },
    { label: "地支 (지지)", values: ["寅", "巳", "亥", "酉"], type: "circle" },
    { label: "十星 (십성)", values: ["比肩", "劫財", "食神", "偏財"] },
    { label: "十二運星 (십이운성)", values: ["死", "帝旺", "胎", "長生"] },
    { label: "神煞 (신살)", values: ["劫殺", "地殺", "驛馬殺", "將星殺"] },
    { label: "貴人 (귀인)", values: ["-", "天乙", "太極", "文昌"] },
  ],
};

const colorClasses = [
  "bg-black text-white",
  "bg-red-600 text-white",
  "bg-blue-600 text-white",
  "bg-green-600 text-white",
];

export default function SajuChart() {
  return (
    <div className="w-full max-w-md mx-auto border border-gray-400 rounded-lg shadow overflow-x-auto bg-[#f5f3ec]">
    {/* Header */}
    <div className="text-center py-4" style={{ backgroundColor: "#f5f3ec" }}>
    <p className="text-sm font-normal text-gray-700">김도하님의 사주</p>
    <h4 className="text-lg font-bold text-gray-900">2004년 2월05일 02:00</h4>
    </div>

      {/* Table */}
      <table
        className="w-full border-collapse text-center text-sm min-w-[320px]"
        style={{ tableLayout: "fixed" }}
      >
        <thead>
          <tr>
            <th className="border p-2" style={{ backgroundColor: "#f5f3ec" }}>구분</th>
            {dummyData.headers.map((h, idx) => (
              <th
                key={idx}
                className="border p-2"
                style={{ backgroundColor: "#f5f3ec" }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dummyData.rows.map((row, rIdx) => (
            <tr key={rIdx}>
              <td
                className="border p-2 font-medium"
                style={{ backgroundColor: "#f5f3ec" }}
              >
                {row.label}
              </td>
              {row.values.map((val, cIdx) =>
            row.type === "circle" ? (  // 천간/지지 행만
                
                <td
                key={cIdx}
                className="border p-0"
                style={{ backgroundColor: "#f5f3ec", width: "64px", height: "64px" }} // 정사각형
                >
                <div
                    className={`w-full h-full flex items-center justify-center text-lg font-bold text-center leading-none rounded-lg ${colorClasses[cIdx]}`}
                >
                    {val}
                </div>
                </td>
            ) : (
                <td
                key={cIdx}
                className="border p-2"
                style={{ backgroundColor: "#f5f3ec" }}
                >
                {val}
                </td>
            )
            )}
                        </tr>
                    ))}
                    </tbody>
                </table>
                </div>
            );
            }
