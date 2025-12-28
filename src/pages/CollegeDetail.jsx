import { useParams } from "react-router-dom";
import { useState } from "react";
import collegesData from "../data/collegesData";
import "./CollegeDetail.css";

export default function CollegeDetail() {
  const { id } = useParams();
  const college = collegesData[id];

  const [activeTab, setActiveTab] = useState("overview");

  if (!college) return <h2>College Not Found</h2>;

  return (
    <div className="college-detail-container">

      {/* Header */}
      <div className="header-section">
        <img src={college.logo} alt="College Logo" className="college-logo" />
        <div>
          <h1 className="college-name">{college.name}</h1>
          <p className="college-location">{college.location}</p>
        </div>
      </div>

      {/* Tab Buttons */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>

        <button
          className={`tab ${activeTab === "exams" ? "active" : ""}`}
          onClick={() => setActiveTab("exams")}
        >
          Accepted Exams
        </button>

        <button
          className={`tab ${activeTab === "placements" ? "active" : ""}`}
          onClick={() => setActiveTab("placements")}
        >
          Placement Data
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === "overview" && (
          <>
            <h2>Overview</h2>
            <p>{college.overview}</p>

            <h2>Facilities</h2>
            <ul>
              {college.facilities.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </>
        )}

        {activeTab === "exams" && (
          <>
            <h2>Accepted Exams</h2>
            <ul>
              {college.acceptedExams.map((exam, i) => (
                <li key={i}>{exam}</li>
              ))}
            </ul>
          </>
        )}

        {activeTab === "placements" && (
          <>
            <h2>Placement Data (Average CTC)</h2>

            <div className="chart">
              {college.placementData.map((p, i) => (
                <div key={i} className="bar">
                  <div className="fill" style={{ height: `${p.avg * 10}px` }}></div>
                  <span>{p.branch}</span>
                  <span>{p.avg} LPA</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
