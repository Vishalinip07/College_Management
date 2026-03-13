import "./Sidebar.css";

export default function Sidebar({ setSection }) {

  return (

    <div className="sidebar">

      <h2 className="logo">Student and Staff Management</h2>

      <ul>

        <li onClick={() => setSection("dashboard")}>Dashboard</li>

        <li onClick={() => setSection("students")}>Students</li>

        <li onClick={() => setSection("staff")}>Staff</li>

        <li onClick={() => setSection("attendance")}>Attendance</li>

        

      </ul>

    </div>

  );

}