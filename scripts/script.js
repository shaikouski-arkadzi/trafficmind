import LineChart from "./LineChart.js";
import AdvancedLineChart from "./AdvancedLineChart.js";

new LineChart(
  "traffic-stat-requests",
  [10, 12, 11, 13, 14, 35, 15, 14, 13, 12, 11, 12, 11],
).draw();

new LineChart(
  "traffic-stat-data-transfer",
  [7, 10, 11, 11, 11, 11, 10, 11, 11, 11, 11, 11, 11],
).draw();

const data = [
  30000, 85000, 90000, 88000, 92000, 95000, 100000, 105000, 110000, 115000,
  118000, 120000, 235000, 75000, 73000, 71000, 70000, 69000, 70000, 71000,
  72000, 73000, 74000, 75000, 76000, 77000, 79000, 81000, 83000, 85000, 60000,
];

const data2 = [
  5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5,
  5, 5, 5, 5, 5,
];

const labels = [
  "1 PM",
  "2 PM",
  "3 PM",
  "4 PM",
  "5 PM",
  "6 PM",
  "7 PM",
  "8 PM",
  "9 PM",
  "10 PM",
  "10:30 PM",
  "10:45 PM",
  "11 PM",
  "12 AM",
  "1 AM",
  "2 AM",
  "3 AM",
  "4 AM",
  "5 AM",
  "6 AM",
  "7 AM",
  "8 AM",
  "9 AM",
  "10 AM",
  "11 AM",
  "12 PM",
  "1 PM",
  "2 PM",
  "3 PM",
  "4 PM",
  "5 PM",
];

const chart = new AdvancedLineChart(
  "common-info__chart",
  [
    { data: data, color: "#013edc" },
    { data: data2, color: "#2a78fb" },
  ],
  {
    labels,
  },
);
