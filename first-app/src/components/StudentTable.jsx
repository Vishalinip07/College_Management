import "./StudentTable.css";

export default function StudentTable({ data }) {

  return(
    <div>

      <h1 className="title">Student Table</h1>

      <table className="styledTable">

        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Roll No</th>
            <th>Duration</th>
            <th>Reg No</th>
          </tr>
        </thead>

        <tbody>

          {data?.map((val)=>(
            <tr key={val?.id}>

              <td>{val?.name}</td>
              <td>{val?.course}</td>
              <td>{val?.rollNo}</td>
              <td>{val?.duration}</td>
              <td>{val?.regNo}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}