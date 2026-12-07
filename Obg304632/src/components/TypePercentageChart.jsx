import React from "react";
import { useSelector } from "react-redux";
import { Pie } from "react-chartjs-2";
import { selectAgeStats } from "../features/moviesSlice";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const TypePercentageChart = () => {
  const totalPelis = useSelector((state) => state.movies.peliculas.length);
  const { countMayores12, countResto } = useSelector(selectAgeStats);

  const data = {
    labels: ["Mayores de 12", "Resto Público"],
    datasets: [
      {
        data: [countMayores12, countResto],
        backgroundColor: ["#E50914", "#333333"],
        borderColor: "#141414",
        borderWidth: 3,
        hoverOffset: 15,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: { color: "#ffffff", padding: 20 },
      },
      tooltip: {
        backgroundColor: "#181818",
        titleColor: "#E50914",
        bodyColor: "#ffffff",
        callbacks: {
          label: (context) => {
            const val = context.raw;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const perc = total > 0 ? ((val / total) * 100).toFixed(1) : 0;
            return ` ${context.label}: ${perc}% (${val})`;
          },
        },
      },
    },
  };

  return (
    <div
      style={{
        height: "280px",
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {totalPelis > 0 ? (
        <Pie data={data} options={options} />
      ) : (
        <div className="h-100 d-flex flex-column align-items-center justify-content-center text-muted">
          <p className="small">Esperando datos...</p>
        </div>
      )}
    </div>
  );
};

export default TypePercentageChart;
