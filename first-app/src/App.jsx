import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import StudentGrid from "./components/StudentGrid";
import StudentTable from "./components/StudentTable";

import StaffGrid from "./components/StaffGrid";
import StaffTable from "./components/StaffTable";

export default function App() {

  const [section, setSection] = useState("dashboard");

  const [studentView, setStudentView] = useState("grid");
  const [staffView, setStaffView] = useState("grid");

  const [students, setStudents] = useState([]);
  const [staff, setStaff] = useState([]);

  const [searchStudent, setSearchStudent] = useState("");
  const [searchStaff, setSearchStaff] = useState("");

  const [filteredStudents, setFilteredStudents] = useState([]);
  const [filteredStaff, setFilteredStaff] = useState([]);

  // FETCH STUDENTS
  useEffect(() => {
    fetch("http://localhost:8080/api/student")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setFilteredStudents(data);
      });
  }, []);

  // FETCH STAFF
  useEffect(() => {
    fetch("http://localhost:8080/api/staff")
      .then((res) => res.json())
      .then((data) => {
        setStaff(data);
        setFilteredStaff(data);
      });
  }, []);

  // STUDENT SEARCH
  const handleStudentSearch = (e) => {

    const value = e.target.value;
    setSearchStudent(value);

    setFilteredStudents(
      students.filter((val) =>
        val.name.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  // STAFF SEARCH
  const handleStaffSearch = (e) => {

    const value = e.target.value;
    setSearchStaff(value);

    setFilteredStaff(
      staff.filter((val) =>
        val.name.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  return (

    <div>

      <Navbar setSection={setSection} />

      <div style={{ display: "flex" }}>

        <Sidebar setSection={setSection} />

        <div style={{ marginLeft: "240px", padding: "30px", width: "100%" }}>

          {/* DASHBOARD */}

          {section === "dashboard" && (

            <div>

              <h1 className="pageTitle">Dashboard</h1>

              <div className="dashboardContainer">

                <div className="dashCard">
                  <h2>{students.length}</h2>
                  <p>Total Students</p>
                </div>

                <div className="dashCard">
                  <h2>{staff.length}</h2>
                  <p>Total Staff</p>
                </div>

                <div className="dashCard">
                  <h2>95%</h2>
                  <p>Attendance</p>
                </div>

              </div>

            </div>

          )}

          {/* STUDENT MODULE */}

          {section === "students" && (

            <div>

              <h1>Students</h1>

              <div className="controlBar">

                <input
                  className="searchInput"
                  type="text"
                  placeholder="Search student..."
                  value={searchStudent}
                  onChange={handleStudentSearch}
                />

                <div className="viewButtons">

                  <button
                    className={`viewBtn ${studentView === "grid" ? "activeBtn" : ""}`}
                    onClick={() => setStudentView("grid")}
                  >
                    Grid
                  </button>

                  <button
                    className={`viewBtn ${studentView === "table" ? "activeBtn" : ""}`}
                    onClick={() => setStudentView("table")}
                  >
                    Table
                  </button>

                </div>

              </div>

              {studentView === "grid" && (
                <StudentGrid data={filteredStudents} />
              )}

              {studentView === "table" && (
                <StudentTable data={filteredStudents} />
              )}

            </div>

          )}

          {/* STAFF MODULE */}

          {section === "staff" && (

            <div>

              <h1>Staff</h1>

              <div className="controlBar">

                <input
                  className="searchInput"
                  type="text"
                  placeholder="Search staff..."
                  value={searchStaff}
                  onChange={handleStaffSearch}
                />

                <div className="viewButtons">

                  <button
                    className={`viewBtn ${staffView === "grid" ? "activeBtn" : ""}`}
                    onClick={() => setStaffView("grid")}
                  >
                    Grid
                  </button>

                  <button
                    className={`viewBtn ${staffView === "table" ? "activeBtn" : ""}`}
                    onClick={() => setStaffView("table")}
                  >
                    Table
                  </button>

                </div>

              </div>

              {staffView === "grid" && (
                <StaffGrid data={filteredStaff} />
              )}

              {staffView === "table" && (
                <StaffTable data={filteredStaff} />
              )}

            </div>

          )}

          {/* ATTENDANCE */}

          {section === "attendance" && (

            <div>

              <h1 className="pageTitle">Attendance</h1>

              <div className="dashboardContainer">

                <div className="dashCard">
                  <h2>95%</h2>
                  <p>Overall Attendance</p>
                </div>

                <div className="dashCard">
                  <h2>88%</h2>
                  <p>CSBS Department</p>
                </div>

                <div className="dashCard">
                  <h2>92%</h2>
                  <p>Today's Attendance</p>
                </div>

              </div>

            </div>

          )}


          

        </div>

      </div>

    </div>

  );

}