import React from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const productionVsDiscardedData = [
  {
    name: "Annual Volume",
    Produced: 1.4,
    "Falling Out of Use": 5.3,
  },
];

const recyclingData = [
  { name: "Formally Recycled", value: 22.3, fill: "#00d9ff" },
  { name: "Not Formally Recycled", value: 77.7, fill: "#FF3399" },
];

const ewasteGrowthData = [
  { year: 2022, eWaste: 62 },
  { year: 2030, eWaste: 82 },
];

export const ChartSection: React.FC = () => {
  return (
    <section className="space-y-12">
      {/* Production vs Discarded */}
      <div className="bg-dark-gray border border-mid-gray rounded-lg p-6 md:p-8">
        <h3 className="text-2xl font-bold text-white mb-6">
          The Gap: Phones Made vs. Phones Discarded
        </h3>
        <p className="text-light-gray mb-6">
          Annual global volumes (billions of units)
        </p>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={productionVsDiscardedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis dataKey="name" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #404040",
                  color: "#fff",
                }}
              />
              <Legend />
              <Bar dataKey="Produced" fill="#00d9ff" radius={[8, 8, 0, 0]} />
              <Bar
                dataKey="Falling Out of Use"
                fill="#FF3399"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recycling Split */}
      <div className="bg-dark-gray border border-mid-gray rounded-lg p-6 md:p-8">
        <h3 className="text-2xl font-bold text-white mb-6">
          Global E-waste Recycling Rate
        </h3>
        <p className="text-light-gray mb-6">
          Percentage of 62 million tonnes generated in 2022
        </p>
        <div className="h-80 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={recyclingData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {recyclingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #404040",
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* E-waste Growth */}
      <div className="bg-dark-gray border border-mid-gray rounded-lg p-6 md:p-8">
        <h3 className="text-2xl font-bold text-white mb-6">
          Projected E-waste Growth
        </h3>
        <p className="text-light-gray mb-6">
          Global e-waste generation (million tonnes)
        </p>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ewasteGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis dataKey="year" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #404040",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="eWaste"
                stroke="#FF3399"
                strokeWidth={3}
                dot={{ fill: "#FF3399", r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};
