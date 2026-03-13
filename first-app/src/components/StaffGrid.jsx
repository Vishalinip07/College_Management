import "./StaffGrid.css";

export default function StaffGrid({ data }) {

  return (
    <div className="page">

      <h1 className="title">Staff Portal</h1>

      <div className="gridContainer">

        {data?.map((val)=>(
          <div key={val?.id} className="staffCard">

            <h3>{val?.name}</h3>

            <p><b>Department:</b> {val?.department}</p>
            <p><b>Staff ID:</b> {val?.staffId}</p>
            <p><b>Email:</b> {val?.email}</p>

          </div>
        ))}

      </div>

    </div>
  )
}