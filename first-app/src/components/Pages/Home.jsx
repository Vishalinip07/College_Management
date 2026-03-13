import { Link } from "react-router-dom";

export default function Home(){

    return(

        <div style={{textAlign:"center",marginTop:"100px"}}>

            <h1>Student Portal Dashboard</h1>

            <div style={{display:"flex",gap:"30px",justifyContent:"center",marginTop:"40px"}}>

                <Link to="/studentform">Student Form</Link>

                <Link to="/marks">Marks</Link>

                <Link to="/attendance">Attendance</Link>

                <Link to="/display">Display</Link>

            </div>

        </div>

    )

}