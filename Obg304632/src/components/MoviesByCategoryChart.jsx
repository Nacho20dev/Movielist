import React from "react";
import { useSelector } from "react-redux";
import { Bar } from "react-chartjs-2";
import { selectMoviesChartData } from "../features/moviesSlice";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const MoviesByCategoryChart = () => {
  const dataFiltrada = useSelector(selectMoviesChartData);

  const data = {
    labels: dataFiltrada.map((d) => d.nombre),
    datasets: [
      {
        label: "Películas",
        data: dataFiltrada.map((d) => d.cantidad),
        backgroundColor: "#E50914",
        hoverBackgroundColor: "#b20710",
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#181818",
        titleColor: "#E50914",
        bodyColor: "#ffffff",
        borderColor: "#333333",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: "#ffffff",
          font: { weight: "bold", size: 10 },
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: {
        beginAtZero: true,
        grid: { color: "rgba(255, 255, 255, 0.1)" },
        ticks: { color: "#ffffff", stepSize: 1 },
      },
    },
  };

  return (
    <div style={{ height: "300px", width: "100%", padding: "0 10px" }}>
      {dataFiltrada.length > 0 ? (
        <Bar data={data} options={options} />
      ) : (
        <div
          className="text-center text-muted p-5 border border-secondary rounded"
          style={{ backgroundColor: "#181818" }}
        >
          <p>Sin datos para mostrar.</p>
        </div>
      )}
    </div>
  );
};

export default MoviesByCategoryChart;
