import "./StudentGrid.css";

export default function StudentGrid({ data }) {
  return (
    <div className="page">
      <h1 className="title">Student Portal</h1>

      <div className="gridContainer">
        {data?.map((val) => (
          <div key={val?.id} className="studentCard">

            <h3>{val?.name}</h3>

            <p><b>Course:</b> {val?.course}</p>
            <p><b>Roll No:</b> {val?.rollNo}</p>
            <p><b>Duration:</b> {val?.duration}</p>
            <p><b>Reg No:</b> {val?.regNo}</p>

          </div>
        ))}
      </div>
    </div>
  );
}