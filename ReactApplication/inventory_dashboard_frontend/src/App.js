/*import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please upload a CSV file first.");

    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict-demand/", formData);
      setForecast(response.data.forecast);
      setAlerts(response.data.alerts);
    } catch (error) {
      alert("Error uploading file: " + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>Inventory AI</h2>
        <ul>
        <li>Upload CSV</li>
        <li>
          <button
            onClick={() => {
              const section = document.getElementById("forecast");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Forecast
          </button>
        </li>
        <li>Live Alerts</li>
      </ul>
      </aside>

      <main className="main-content">
        <div className="upload-section">
          <h1>Demand Prediction Dashboard</h1>
          <input type="file" onChange={handleFileChange} accept=".csv" />
          <button onClick={handleUpload} disabled={loading}>
            {loading ? "Uploading..." : "Upload and Predict"}
          </button>
        </div>

        {forecast.length > 0 && (
          <div className="results" id="forecast">
            <h2>Forecast</h2>
            <table>
              <thead>
                <tr>
                  <th>Store Location</th>
                  <th>Units Sold</th>
                  <th>Predicted Units Sold</th>
                </tr>
              </thead>
              <tbody>
                {forecast.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Store_Location}</td>
                    <td>{item.Units_Sold}</td>
                    <td>{item.Predicted_Units_Sold.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {alerts.length > 0 && (
          <div className="results">
            <h2>Live Alerts</h2>
            <table>
              <thead>
                <tr>
                  <th>Store Location</th>
                  <th>Product ID</th>
                  <th>Stock On Hand</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Store_Location}</td>
                    <td>{item.Product_ID}</td>
                    <td>{item.Stock_On_Hand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please upload a CSV file first.");

    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict-demand/", formData);
      setForecast(response.data.forecast);
      setAlerts(response.data.alerts);
    } catch (error) {
      alert("Error uploading file: " + error.message);
    }
    setLoading(false);
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>Inventory AI</h2>
        <ul>
          <li>Upload CSV</li>
          <li>
            <button onClick={() => scrollToSection("forecast")}>View Forecast</button>
          </li>
          <li>
            <button onClick={() => scrollToSection("alerts")}>Live Alerts</button>
          </li>
        </ul>
      </aside>

      <main className="main-content">
        <div className="upload-section">
          <h1>Demand Prediction Dashboard</h1>
          <input type="file" onChange={handleFileChange} accept=".csv" />
          <button onClick={handleUpload} disabled={loading}>
            {loading ? "Uploading..." : "Upload and Predict"}
          </button>
        </div>

        {forecast.length > 0 && (
          <div className="results" id="forecast">
            <h2>Forecast</h2>
            <table>
              <thead>
                <tr>
                  <th>Store Location</th>
                  <th>Product ID</th>
                  <th>Units Sold</th>
                  <th>Predicted Units Sold</th>
                  <th>Stock On Hand</th>
                  <th>Suggested Restock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {forecast.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Store_Location}</td>
                    <td>{item.Product_ID}</td>
                    <td>{item.Units_Sold}</td>
                    <td>{item.Predicted_Demand?.toFixed(2) ?? 'N/A'}</td>
                    <td>{item.Stock_On_Hand ?? 'N/A'}</td>
                    <td>{item.Suggested_Restock ?? 'N/A'}</td>
                    <td>
                    <button
                      onClick={() =>
                        alert(`Auto-order recommended: ${item.Suggested_Restock} units of Product ${item.Product_ID} for ${item.Store_Location}`)
                      }
                    >
                      Replenish
                    </button>
                  </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {alerts.length > 0 && (
          <div className="results" id="alerts">
            <h2>Live Alerts</h2>
            <table>
              <thead>
                <tr>
                  <th>Store Location</th>
                  <th>Product ID</th>
                  <th>Stock On Hand</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Store_Location}</td>
                    <td>{item.Product_ID}</td>
                    <td>{item.Stock_On_Hand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from "recharts";

function App() {
  const [file, setFile] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentView, setCurrentView] = useState("home");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please upload a CSV file first.");

    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict-demand/", formData);
      setForecast(response.data.forecast);
      setAlerts(response.data.alerts);
      setTransfers(response.data.transfers || []);
      setCurrentView("forecast");
    } catch (error) {
      alert("Error uploading file: " + error.message);
    }
    setLoading(false);
  };

  const scrollToSection = (view) => {
    setCurrentView(view);
    setTimeout(() => {
      const section = document.getElementById(view);
      section?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="dashboard-container" style={{ display: "flex", fontFamily: "Arial, sans-serif" }}>
      <aside className="sidebar" style={{ backgroundColor: "#2c3e50", color: "white", padding: "20px", width: "200px", height: "100vh" }}>
        <h2 style={{ color: "#00d1b2" }}>Chain Mind</h2>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          <li><button onClick={() => setCurrentView("home")} style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}>Home</button></li>
          <li><button onClick={() => setCurrentView("upload")} style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}>Upload CSV</button></li>
          <li><button onClick={() => scrollToSection("forecast")} style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}>View Forecast</button></li>
          <li><button onClick={() => scrollToSection("alerts")} style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}>Live Alerts</button></li>
          <li><button onClick={() => scrollToSection("transfers")} style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}>Suggested Transfers</button></li>
        </ul>
      </aside>

      <main className="main-content" style={{ padding: "30px", width: "100%", backgroundColor: "#f4f6f8" }}>
        {currentView === "home" && (
          <div className="home-section" style={{ textAlign: "center" }}>
            <h1 style={{ color: "#2c3e50" }}>Welcome to Chain Mind</h1>
            <p style={{ fontSize: "18px", marginTop: "20px", color: "#555" }}>
              Chain Mind is your intelligent dashboard for AI-powered demand forecasting, inventory optimization, and real-time supply chain alerts. It empowers retailers and MSMEs with insights to make resilient, data-driven decisions.
            </p>
            <p style={{ fontSize: "16px", marginTop: "10px", color: "#777" }}>
              Built with FastAPI, React, and Machine Learning — it simplifies stock management, reduces losses, and keeps your business ahead of demand.
            </p>
          </div>
        )}

        {currentView === "upload" && (
          <div className="upload-section">
            <h1>Upload Sales CSV</h1>
            <input type="file" onChange={handleFileChange} accept=".csv" />
            <button onClick={handleUpload} disabled={loading}>
              {loading ? "Uploading..." : "Upload and Predict"}
            </button>
          </div>
        )}

        {forecast.length > 0 && (
          <>
            <div className="results" id="forecast">
              <h2>Forecast Overview</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={forecast} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <XAxis dataKey="Store_Location" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Predicted_Demand" fill="#3182ce" name="Predicted Demand" />
                  <Bar dataKey="Suggested_Restock" fill="#38a169" name="Suggested Restock" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="results">
              <h2>Demand Trend (Line Chart)</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={forecast} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="Product_ID" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="Predicted_Demand" stroke="#8884d8" name="Predicted Demand" />
                  <Line type="monotone" dataKey="Suggested_Restock" stroke="#82ca9d" name="Suggested Restock" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="results">
              <h2>Detailed Forecast</h2>
              <table>
                <thead>
                  <tr>
                    <th>Store Location</th>
                    <th>Product ID</th>
                    <th>Units Sold</th>
                    <th>Predicted Demand</th>
                    <th>Stock On Hand</th>
                    <th>Suggested Restock</th>
                  </tr>
                </thead>
                <tbody>
                  {forecast.map((item, index) => (
                    <tr key={index}>
                      <td>{item.Store_Location}</td>
                      <td>{item.Product_ID}</td>
                      <td>{item.Units_Sold}</td>
                      <td>{item.Predicted_Demand?.toFixed(2) ?? "N/A"}</td>
                      <td>{item.Stock_On_Hand ?? "N/A"}</td>
                      <td>{item.Suggested_Restock ?? "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {alerts.length > 0 && (
          <div className="results" id="alerts">
            <h2>Live Alerts</h2>
            <table>
              <thead>
                <tr>
                  <th>Store Location</th>
                  <th>Product ID</th>
                  <th>Stock On Hand</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Store_Location}</td>
                    <td>{item.Product_ID}</td>
                    <td>{item.Stock_On_Hand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {transfers.length > 0 && (
          <div className="results" id="transfers">
            <h2>Suggested Transfers</h2>
            <table>
              <thead>
                <tr>
                  <th>Product ID</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Transfer Quantity</th>
                </tr>
              </thead>
              <tbody>
                {transfers.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Product_ID}</td>
                    <td>{item.From}</td>
                    <td>{item.To}</td>
                    <td>{item.Transfer_Quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;*/

import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function App() {
  const [file, setFile] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentView, setCurrentView] = useState("home");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please upload a CSV file first.");

    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict-demand/", formData);
      setForecast(response.data.forecast);
      setAlerts(response.data.alerts);
      setTransfers(response.data.transfers || []);
      setCurrentView("forecast");
    } catch (error) {
      alert("Error uploading file: " + error.message);
    }
    setLoading(false);
  };

  const scrollToSection = (view) => {
    setCurrentView(view);
    setTimeout(() => {
      const section = document.getElementById(view);
      section?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="dashboard-container" style={{ display: "flex", fontFamily: "Arial, sans-serif" }}>
      <aside
        className="sidebar"
        style={{ backgroundColor: "#2c3e50", color: "white", padding: "20px", width: "200px", height: "100vh" }}
      >
        <h2 style={{ color: "#00d1b2" }}>Chain Mind</h2>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          <li>
            <button
              onClick={() => setCurrentView("home")}
              style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentView("upload")}
              style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}
            >
              Upload CSV
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("forecast")}
              style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}
            >
              View Forecast
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("alerts")}
              style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}
            >
              Live Alerts
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("transfers")}
              style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginBottom: "10px" }}
            >
              Suggested Transfers
            </button>
          </li>
        </ul>
      </aside>

      <main className="main-content" style={{ padding: "30px", width: "100%", backgroundColor: "#f4f6f8" }}>
        {currentView === "home" && (
          <div className="home-section" style={{ textAlign: "center" }}>
            <h1 style={{ color: "#2c3e50" }}>Welcome to Chain Mind</h1>
            <p style={{ fontSize: "18px", marginTop: "20px", color: "#555" }}>
              Chain Mind is your intelligent dashboard for AI-powered demand forecasting, inventory optimization, and
              real-time supply chain alerts.
            </p>
            <p style={{ fontSize: "16px", marginTop: "10px", color: "#777" }}>
              Built with FastAPI, React, and Machine Learning — it simplifies stock management, reduces losses, and
              keeps your business ahead of demand.
            </p>
          </div>
        )}

        {currentView === "upload" && (
          <div className="upload-section">
            <h1>Upload Sales CSV</h1>
            <input type="file" onChange={handleFileChange} accept=".csv" />
            <button onClick={handleUpload} disabled={loading}>
              {loading ? "Uploading..." : "Upload and Predict"}
            </button>
          </div>
        )}

        {forecast.length > 0 && (
          <>
            {/* Forecast Overview Graph Removed */}

            <div className="results">
              <h2>Demand Trend (Line Chart)</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={forecast} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="Product_ID" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="Predicted_Demand" stroke="#8884d8" name="Predicted Demand" />
                  <Line type="monotone" dataKey="Suggested_Restock" stroke="#82ca9d" name="Suggested Restock" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="results" id="forecast">
              <h2>Detailed Forecast</h2>
              <table>
                <thead>
                  <tr>
                    <th>Store Location</th>
                    <th>Product ID</th>
                    <th>Units Sold</th>
                    <th>Predicted Demand</th>
                    <th>Stock On Hand</th>
                    <th>Suggested Restock</th>
                  </tr>
                </thead>
                <tbody>
                  {forecast.map((item, index) => (
                    <tr key={index}>
                      <td>{item.Store_Location}</td>
                      <td>{item.Product_ID}</td>
                      <td>{item.Units_Sold}</td>
                      <td>{item.Predicted_Demand?.toFixed(2) ?? "N/A"}</td>
                      <td>{item.Stock_On_Hand ?? "N/A"}</td>
                      <td>{item.Suggested_Restock ?? "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {alerts.length > 0 && (
          <div className="results" id="alerts">
            <h2>Live Alerts</h2>
            <table>
              <thead>
                <tr>
                  <th>Store Location</th>
                  <th>Product ID</th>
                  <th>Stock On Hand</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Store_Location}</td>
                    <td>{item.Product_ID}</td>
                    <td>{item.Stock_On_Hand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {transfers.length > 0 && (
          <div className="results" id="transfers">
            <h2>Suggested Transfers</h2>
            <table>
              <thead>
                <tr>
                  <th>Product ID</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Transfer Quantity</th>
                </tr>
              </thead>
              <tbody>
                {transfers.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Product_ID}</td>
                    <td>{item.From}</td>
                    <td>{item.To}</td>
                    <td>{item.Transfer_Quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;




