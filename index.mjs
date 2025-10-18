import http from "http";
import { ChartJSNodeCanvas } from "chartjs-node-canvas";
import ChartDataLabels from "chartjs-plugin-datalabels";

//Nama : Lalu Oji Darmaji
//Nim  : SI20230022

const width = 400;
const height = 200;

const chartJSNodeCanvas = new ChartJSNodeCanvas({
  width,
  height,
  backgroundColour: "white",
  devicePixelRatio: 2,
  plugins: {
    modern: [ChartDataLabels],
  },
});

async function buatChart(title, label, data, warna, type = "bar") {
  const configuration = {
    type,
    data: {
      labels: ["Iqbal", "Pandu", "Ikhwan", "Wawan"],
      datasets: [
        {
          label,
          data,
          backgroundColor: warna,
          borderColor: warna,
          borderWidth: type === "line" ? 3 : 1,
          fill: type === "line" ? false : true,
          tension: type === "line" ? 0.4 : 0, // garis melengkung halus untuk line chart
        },
      ],
    },
    options: {
      responsive: false,
      plugins: {
        title: {
          display: true,
          text: title,
          font: { size: 16 },
        },
        datalabels: {
          color: type === "line" ? "black" : "black",
          anchor: "center",
          align: type === "bar" ? "end" : "center",
          font: { weight: "bold", size: 12 },
          formatter: (value) => value,
        },
        legend: {
          display: true,
          position: "bottom",
        },
      },
      scales:
        type === "bar" || type === "line"
          ? {
              y: {
                beginAtZero: true,
              },
            }
          : {},
    },
    plugins: [ChartDataLabels],
  };

  return chartJSNodeCanvas.renderToDataURL(configuration); // hasil base64 PNG
}

const server = http.createServer(async (req, res) => {

  const chart1 = await buatChart(
    "Grafik Nilai UTS",
    "Nilai UTS",
    [80, 70, 90, 75],
    ["red", "blue", "green", "yellow"],
    "bar"
  );

  const chart2 = await buatChart(
    "Grafik Nilai UAS",
    "Nilai UAS",
    [85, 75, 95, 70],
    ["#7b1fa2", "#ff9800", "#00bcd4", "#e91e63"],
    "pie"
  );

  const chart3 = await buatChart(
    "Grafik Kehadiran (%)",
    "Kehadiran",
    [95, 90, 100, 85],
    ["#007bff"],
    "line"
  );

  const chart4 = await buatChart(
    "Grafik Tugas Harian",
    "Nilai Tugas",
    [78, 88, 92, 85],
    ["#ff5722", "#03a9f4", "#8bc34a", "#9c27b0"],
    "doughnut"
  );

  const html = `
    <html>
      <head>
        <title>Empat Jenis Grafik Chart.js</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            text-align: center;
            background: #f8f9fa;
          }
          h1 { margin-top: 20px; }
          .charts {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            justify-items: center;
            margin: 20px;
          }
          img {
            border: 1px solid #ccc;
            background: white;
            padding: 10px;
            border-radius: 10px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          }
        </style>
      </head>
      <body>
        <h1>Visualisasi Nilai Mahasiswa</h1>
        <div class="charts">
          <img src="${chart1}" alt="Grafik UTS" width="400" height="200">
          <img src="${chart2}" alt="Grafik UAS (Pie)" width="400" height="200">
          <img src="${chart3}" alt="Grafik Kehadiran (Line)" width="400" height="200">
          <img src="${chart4}" alt="Grafik Tugas Harian (Doughnut)" width="400" height="200">
        </div>
      </body>
    </html>
  `;


  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(html);
});

server.listen(8000, () => {
  console.log("Server berjalan di http://localhost:8000");
});