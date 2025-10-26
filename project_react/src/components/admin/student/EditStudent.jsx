import React, { useEffect, useState } from 'react'
import { FaUserEdit, FaUserPlus } from 'react-icons/fa';
import "../../../styles/components/editStudent.scss";
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditStudent() {
    
    const[message,setMessage]=useState('');
    const[classes,setClasses]=useState([]);
    const navigate=useNavigate();
    const[formData,setFormData]=useState({
        nom:'',
        prenom:'',
        dateNaissance:'',
        email:'',
        id_classe:''
    });
    const {id}=useParams();
    useEffect(()=>{axios.get(`http://127.0.0.1:8000/api/etudiants/${id}`).then((res)=>setFormData({
        nom:res.data.nom,
        prenom:res.data.prenom,
        dateNaissance:res.data.dateNaissance,
        email:res.data.email,
        id_classe:res.data.id_classe
    }))
    axios.get('http://127.0.0.1:8000/api/classes').then((res)=>setClasses(res.data))
    },[]);
    const handleSubmit=(e)=>{
        e.preventDefault();
    axios.put(`http://127.0.0.1:8000/api/etudiants/${id}`,formData).then((res)=>{

    setMessage(res.data.message)
   setTimeout(() => setMessage(""), 3000);
    navigate('/students')}

).catch((err)=>console.log('Erreur lors de l\'ajout'));
    }
    const handleChange=(e)=>{
       setFormData({...formData,[e.target.name]:e.target.value});
    }

  return (
    <div className="edit-student">
        {/* <div className='message'>{message}</div> */}
      <div className="form-card">
        <h2>
          <FaUserEdit /> Modifier un Étudiant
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
                    {formData.id_classe === classe.id ? " (actuelle)" : ""}
                    </option>   
                ))}
            </select>
          </div>

          <button type="submit" className="submit-btn">
            Modifier
          </button>
        </form>
      
      </div>
        
    </div>
  );
  
}
