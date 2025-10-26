import React, { useEffect, useState } from "react";
import "../../styles/components/teacher.scss";
import axios from "axios";
import { FaEdit, FaTrash, FaChalkboardTeacher } from "react-icons/fa";

export default function TeacherList() {
const[teachers,setTeachers]=useState([]);
useEffect(()=>{
  axios.get('http://127.0.0.1:8000/api/teachers').then((res)=>setTeachers(res.data));
},[]);

  return (
    <div className="teacher-list">
      <h2>Liste des Enseignants</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Email</th>
            <th>Matière</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((teacher) => (
            <tr key={teacher.id}>
              <td>{teacher.id}</td>
              <td>{teacher.nom} {teacher.prenom}</td>
              <td>{teacher.email}</td>
              <td>
                <FaChalkboardTeacher className="icon" /> {teacher.matiere}
              </td>
              <td>
                <button className="edit"><FaEdit /></button>
                <button className="delete"><FaTrash /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
