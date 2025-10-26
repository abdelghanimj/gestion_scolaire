import React, { useEffect, useState } from "react";
import "../styles/dashboard.scss";
import { FaUserGraduate, FaChalkboardTeacher, FaBook, FaClipboardList } from "react-icons/fa";
import axios from "axios";

export default function Dashboard() {
  const[etudiantCount,setEtudiantCount]=useState();
   const[TeacherCount,setTeacherCount]=useState();
  const[ClassesCount,setClassesCount]=useState();
  const[NoteCount,setNoteCount]=useState();


  useEffect(()=>{
    axios.get('http://127.0.0.1:8000/api/EtudiantCount').then((res)=>setEtudiantCount(res.data))
    axios.get('http://127.0.0.1:8000/api/TeacherCount').then((res)=>setTeacherCount(res.data))
    axios.get('http://127.0.0.1:8000/api/ClassesCount').then((res)=>setClassesCount(res.data))
    axios.get('http://127.0.0.1:8000/api/NoteCount').then((res)=>setNoteCount(res.data))
  },[])
  return (
    <div className="dashboard">
        <img src="/logo.png" alt="Logo" width={60} />
      <h1>Gestion Scolaire</h1>
      <div className="cards">
        <div className="card students">
          <FaUserGraduate className="icon" />
          <h2>{etudiantCount} Étudiants</h2>
        </div>
        <div className="card teachers">
          <FaChalkboardTeacher className="icon" />
          <h2>{TeacherCount} Enseignants</h2>
        </div>
        <div className="card classes">
          <FaBook className="icon" />
          <h2>{ClassesCount} Classes</h2>
        </div>
        <div className="card grades">
          <FaClipboardList className="icon" />
          <h2>{NoteCount} Notes</h2>
        </div>
      </div>
    </div>
  );
}
