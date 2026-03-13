import "./StaffTable.css";

export default function StaffTable({ data }){

  return(

    <div>

      <h1 className="title">Staff Table</h1>

      <table className="staffTable">

        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Staff ID</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>

          {data?.map((val)=>(
            <tr key={val?.id}>

              <td>{val?.name}</td>
              <td>{val?.department}</td>
              <td>{val?.staffId}</td>
              <td>{val?.email}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>

  )
}