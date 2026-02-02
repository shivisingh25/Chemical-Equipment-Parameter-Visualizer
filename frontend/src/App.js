import { useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import "./App.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function App() {
  const [summary, setSummary] = useState(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/upload-csv/",
        formData
      );
      setSummary(response.data);
    } catch (error) {
      console.error(error);
      alert("Error uploading file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Chemical Equipment Analyzer</h1>
      <p className="app-subtitle">
        Upload a CSV file to analyze chemical equipment parameters and visualize insights.
      </p>

      {/* Upload Section */}
      <section className="card">
        <h2>Upload Data</h2>
        <input type="file" onChange={handleFileUpload} />
        {fileName && <p className="file-name">Selected file: {fileName}</p>}
        {loading && <p className="loading">Processing data…</p>}
      </section>

      {/* Results */}
      {summary && (
        <>
          {/* Summary Section */}
  
          <section className="card">
            <h2 className="card-title">Summary</h2>
            <p>
              <strong>Total Rows:</strong> {summary.total_rows}
            </p>
            <h2>Average Values</h2>
            {summary.average_values &&
            Object.keys(summary.average_values).length > 0 ? (
            <ul className="average-list">
            {Object.entries(summary.average_values).map(
              ([key, value]) => (
                <li key={key}>
                  <strong>{key}:</strong> {value.toFixed(2)}
                </li>
              )
            )}
            </ul>
            ) : (
             <p>No numeric columns found for averaging.</p>
            )}
            <h2>Equipment Type Distribution</h2>
            <p className="chart-description">
              The bar chart below shows the count of each equipment type in the dataset.
            </p>

            <div className="chart-wrapper">
              <Bar
                data={{
                  labels: Object.keys(summary.equipment_type_count),
                  datasets: [
                    {
                      label: "Equipment Count",
                      data: Object.values(summary.equipment_type_count),
                      backgroundColor: "#2563eb",
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        stepSize: 1,
                      },
                    },
                  },
                }}
              />
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default App;
