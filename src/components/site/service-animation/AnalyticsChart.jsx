import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

/**
 * Thin Chart.js wrapper matching the reference file's dark-themed bar chart style.
 * config: { labels, data, colors, indexAxis, suffix }
 */
export default function AnalyticsChart({ labels, data, colors, indexAxis = "y", suffix = "x" }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    chartRef.current = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: colors,
            borderRadius: 6,
            barThickness: indexAxis === "y" ? 44 : 56,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            ticks: {
              color: "#a0a0a0",
              callback: (v) => (indexAxis === "y" ? `${v}${suffix}` : v),
            },
            grid: { color: "rgba(255,255,255,0.06)" },
          },
          y: {
            ticks: { color: "#e0e0e0", font: { size: 12 } },
            grid: { display: false },
          },
        },
      },
    });
    return () => chartRef.current?.destroy();
  }, [labels, data, colors, indexAxis, suffix]);

  return (
    <div className="h-[240px] rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5">
      <canvas ref={canvasRef} role="img" aria-label={`Chart comparing ${labels.join(" vs. ")}`} />
    </div>
  );
}
