import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const options: ApexOptions = {
  chart: {
    type: "line",
    toolbar: { show: false },
    zoom: { enabled: false },
    fontFamily: "inherit",
  },
  dataLabels: { enabled: false },
  stroke: {
    curve: "smooth",
    width: 2.5,
    colors: ["#DB4444"],
  },
  markers: {
    size: 4,
    colors: ["#DB4444"],
    strokeColors: "#fff",
    strokeWidth: 2,
    hover: { size: 6 },
  },
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      gradientToColors: ["#DB444400"],
      opacityFrom: 0.15,
      opacityTo: 0,
      stops: [0, 100],
    },
  },
  tooltip: {
    theme: "light",
    x: { show: true },
    y: { formatter: (val: number) => `$${val.toLocaleString()}` },
    marker: { show: true },
  },
  xaxis: {
    categories: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { colors: "#94a3b8", fontSize: "11px" } },
  },
  yaxis: {
    labels: {
      style: { colors: "#94a3b8", fontSize: "11px" },
      formatter: (val: number) => `$${val / 1000}k`,
    },
  },
  grid: {
    borderColor: "#f1f5f9",
    strokeDashArray: 4,
    yaxis: { lines: { show: true } },
    xaxis: { lines: { show: false } },
  },
  annotations: {
    points: [
      {
        x: "May",
        y: 66500,
        marker: { size: 6, fillColor: "#DB4444", strokeColor: "#fff", strokeWidth: 2 },
        label: {
          text: "665 Orders",
          style: {
            background: "#1A1D23",
            color: "#fff",
            fontSize: "11px",
            padding: { top: 5, bottom: 5, left: 10, right: 10 },
          },
          offsetY: -12,
        },
      },
    ],
  },
};

const series = [
  {
    name: "Revenue",
    data: [32000, 41000, 35000, 51000, 66500, 58000, 48000, 55000, 62000, 45000, 38000, 52000],
  },
];

export default function SalesChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Sales Revenue</h3>
      <ReactApexChart options={options} series={series} type="area" height={240} />
    </div>
  );
}