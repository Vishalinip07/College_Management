// import Card from './components/Card';
// import List from './components/List';
// import Table from './components/Table';
// import Form from './components/Form';
// import logo from './assets/react.svg';
// import logo1 from './assets/image1.jpg';
// import AWSCard from './components/AWSCard'; 
// import AWSSection from './components/AWSSection';
// import './App.css';
import StudentTable from './components/StudentTable';
import StudentGrid from './components/StudentGrid';
import {useState} from "react";
import data from './components/data/studentdetails.json'
export default function App(){ 
  // let isVerified=false;
  // let house="blue";
  // let display="table";
  // let [counter, setCounter]=useState(10);
  // function handleClick(){
  //   setCounter(counter+1)
  // }
  // function handleClick1(){
  //   setCounter(counter-1)
  // }
  const[view,setView]=useState('grid')
  return(
    <div>
      {/* <img src={logo} alt="react logo"/>
      <img src={logo1} alt="image 1"/>
      <Card/> */}
      {/* <List/> */}
      {/* <Table/> */}
      {/* <Form/> */}
      {/* <AWSCard/> */}
      {/* <AWSSection/> */}
      {/* <StudentTable/>
      <StudentGrid/> */}
      {/* {isVerified?<div>Verified</div>:null}
      <div className={house==="green"?'bg-green':'bg-blue'}>
      </div>
      {display==="grid"?<StudentGrid/>:<StudentTable/>} */}
      {/* {counter} */}
      {/* <button onClick={handleClick}>+</button>
      <button onClick={handleClick1}>-</button> */}

      <button onClick={()=>{setView("grid")}}>grid</button>
      <button onClick={()=>{setView("table")}}>table</button>
      {view ==="grid" && <StudentGrid data={data}/>}
      {view==="table"&&<StudentTable data={data}/>}
    </div>
  );
}





// import { useState } from "react";
// import StudentRegForm from './components/StudentRegForm'
// export default function App() {

//     const [name, setName] = useState("");
//     const [course, setCourse] = useState("");
//     const [rollno, setRollno] = useState("");
//     const [duration, setDuration] = useState("");
//     const [regno, setRegno] = useState("");
//     const handleNameChange=(e)=>{
//         setSearch(e.target.value)
//     }

//     return (
//         <>
//             <form>
//                 <input
//                     type="text"
//                     placeholder="First Name"
//                     onChange={(e) => {
//                         setName(e.target.value);
//                     }}
//                 />

//                 <br/><br/>

//                 <input
//                     type="text"
//                     placeholder="Course"
//                     onChange={(e) => {
//                         setCourse(e.target.value);
//                     }}
//                 />

//                 <br/><br/>

//                 <input
//                     type="text"
//                     placeholder="Roll No"
//                     onChange={(e) => {
//                         setRollno(e.target.value);
//                     }}
//                 />

//                 <br/><br/>

//                 <input
//                     type="text"
//                     placeholder="Duration"
//                     onChange={(e) => {
//                         setDuration(e.target.value);
//                     }}
//                 />

//                 <br/><br/>

//                 <input
//                     type="text"
//                     placeholder="Register No"
//                     onChange={(e) => {
//                         setRegno(e.target.value);
//                     }}
//                 />

//                 <br/><br/>

//                 <input type="submit" />
//             </form>

//             <div>
//                 <h3>Student Details</h3>
//                 Name: {name} <br/>
//                 Course: {course} <br/>
//                 Roll No: {rollno} <br/>
//                 Duration: {duration} <br/>
//                 Register No: {regno}
//             </div>
//         </>
//     );
// }



// import { useState } from "react";
// import StudentGrid from "./components/StudentGrid";
// import StudentTable from "./components/StudentTable";
// import "./App.css";
// function App() {

//   const [view, setView] = useState("grid");

//   return (
//     <div>

//       <h1>Student Details</h1>

//       <button onClick={() => setView("grid")}>Grid</button>
//       <button onClick={() => setView("table")}>Table</button>

//       {view === "grid" && <StudentGrid />}
//       {view === "table" && <StudentTable />}

//     </div>
//   );
// }

// export default App;

// import HomePage from "./components/Pages/Home";
// import Contact from "./components/Pages/Contact";
// import AboutPage from "./components/Pages/About";
// import Nav from "./components/Pages/Nav";

// import "./App.css";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// function App() {
// return (

// <BrowserRouter>

// <Nav />

// <Routes>
// <Route path="/" element={<HomePage />} />
// <Route path="/contact" element={<Contact />} />
// <Route path="/about" element={<AboutPage />} />
// </Routes>

// </BrowserRouter>

// );
// }

// export default App;






// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { useState } from "react";

// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import StudentForm from "./components/StudentForm";
// import Marks from "./components/Marks";
// import Attendance from "./components/Attendance";
// import Display from "./components/Display";

// function App(){

//   const [students, setStudents] = useState([]);

//   return(
//     <Router>

//       <Navbar/>

//       <Routes>

//         <Route path="/" element={<Home/>}/>

//         <Route 
//           path="/studentform" 
//           element={<StudentForm students={students} setStudents={setStudents}/>}
//         />

//         <Route 
//           path="/marks" 
//           element={<Marks students={students} setStudents={setStudents}/>}
//         />

//         <Route 
//           path="/attendance" 
//           element={<Attendance students={students} setStudents={setStudents}/>}
//         />

//         <Route 
//           path="/display" 
//           element={<Display students={students}/>}
//         />

//       </Routes>

//     </Router>
//   )
// }

// export default App;