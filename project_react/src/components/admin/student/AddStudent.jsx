import React, { useEffect, useState } from 'react'
import { FaUserPlus } from 'react-icons/fa';
import "../../../styles/components/addStudent.scss";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddStudent() {
    const[classes,setClasses]=useState([]);
    const[message,setMessage]=useState('');
    const navigate=useNavigate();
    const[formData,setFormData]=useState({
        nom:'',
        prenom:'',
        dateNaissance:'',
        email:'',
        id_classe:''
    });
    useEffect(()=>{axios.get('http://127.0.0.1:8000/api/classes').then((res)=>setClasses(res.data))
    },[]);
    const handleSubmit=(e)=>{
        e.preventDefault();
    axios.post('http://127.0.0.1:8000/api/etudiants',formData).then((res)=>{

    setMessage(res.data.message)
   setTimeout(() => setMessage(""), 3000);
    navigate('/students')}

).catch((err)=>console.log('Erreur lors de l\'ajout'));
    }
    const handleChange=(e)=>{
       setFormData({...formData,[e.target.name]:e.target.value});
    }
    const today = new Date();
const maxDate = new Date(
  today.getFullYear() - 18,
  today.getMonth(),
  today.getDate()
)
  .toISOString()
  .split("T")[0]; // format YYYY-MM-DD

  return (
    <div className="add-student">
        {/* <div className='message'>{message}</div> */}
      <div className="form-card">
        <h2>
          <FaUserPlus /> Ajouter un Étudiant
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom :</label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              placeholder="Entrez le nom"
              required
            />
          </div>

          <div className="form-group">
            <label>Prénom :</label>
            <input
              type="text"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              placeholder="Entrez le prénom"
              required
            />
          </div>

          <div className="form-group">
            <label>Date de naissance :</label>
            <input
              type="date"
              name="dateNaissance"
              min={maxDate}
              value={formData.dateNaissance}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email :</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="exemple@gmail.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Classe :</label>
            <select
              name="id_classe"
              value={formData.id_classe}
              onChange={handleChange}
              required
            >
              <option value="">-- Sélectionnez une classe --</option>
              {classes.map((classe) => (
                <option key={classe.id} value={classe.id}>
                  {classe.nom}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="submit-btn">
            Ajouter
          </button>
        </form>
       {console.log(formData)}
      </div>
    </div>
  );
  
}
