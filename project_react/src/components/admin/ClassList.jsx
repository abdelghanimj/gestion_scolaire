import React, { useEffect, useState } from "react";
import "../../styles/components/classe.scss";
import axios from "axios";
import { FaEdit, FaTrash, FaUsers } from "react-icons/fa";

export default function ClassList() {
const[classes,setClasses]=useState([]);

useEffect(()=>{
  axios.get('http://127.0.0.1:8000/api/classes').then((res)=>setClasses(res.data));
},[]);


  return (
    <div className="class-list">
      <h2>Liste des Classes</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Classe</th>
            <th>Nombre d'étudiants</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((cls) => (
            <tr key={cls.id}>
              <td>{cls.id}</td>
              <td>{cls.nom}</td>
              <td>
                <FaUsers className="icon" /> {cls.etudiants_count}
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
