import React from 'react'
import './App.css'
import m2 from './m2.gif';
import { useState } from 'react';


const App = () => {
 const[name,setName]=useState("");
 const[age,setAge]=useState("");
 const[city,setCity]=useState("");
 const[qualification,setQualification]=useState("");
 const[course,setCourse]=useState("");
 const[file,setFile]=useState(null);
 const[showCard,setShowCard]=useState(false);
  const handleSubmit=(e)=>{
    e.preventDefault();
    setShowCard(true);
  }
  return (
    <div className='fullscreen'>
     
      <form className='card-form' onSubmit={handleSubmit}>
        
        <h1>Id card generator</h1>
        <input type="text" placeholder='name' onChange={(e)=>setName(e.target.value)} />
        <input type="text" placeholder='age'onChange={(e)=>setAge(e.target.value)}  />
        <input type="text" placeholder='city' onChange={(e)=>setCity(e.target.value)} />
        <select onChange={(e)=>setQualification(e.target.value)}>
          <option value="" disabled selected  >Choose your qualification</option>
          <option value="Matric">Matric</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Bachelors">Bachelors</option>
          <option value="Masters">Masters</option>
          </select>
          <select selected onChange={(e)=>setCourse(e.target.value)}>
          <option value="" disabled selected  >Choose your course </option>
          <option value="web development">Web Development</option>
          <option value="DataScience">App Development</option>
          <option value="AI">AI</option>
          <option value="Cloud Computing">Cloud Computing</option>
          <option value="Cyber Security">Cyber Security</option>
          <option value="Networking">Networking</option>
          <option value="Other">Other</option>

        </select>
        <input type ="file" onChange={(e)=>setFile(URL.createObjectURL(e.target.files[0]))}  />
        <button type="submit">Generate</button>
        </form>
            {showCard && (
        <div className='id-card'>
          
          <h2>ID Card</h2>
          <img src={file} alt="Uploaded" className="profile" width="100" height="100" />
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Age:</strong> {age}</p>
          <p><strong>City:</strong> {city}</p>
          <p><strong>Qualification:</strong>{qualification}</p>
          <p><strong>Course:</strong> {course}</p>
          
          </div>)}
          
        </div>
        

      
   
    
    
  )
}

export default App;
