import React, { useState } from 'react'

function FormHandling1() {

  const [username,setUsername]= useState("Sahil");
 const [formData,setFormData] =useState({
    name:'Sahil',email:'',age:''
  })

  const changeValue=(e)=>{
   const {name,value}=e.target;
   setFormData({...formData,[name]:value})
  }

  const submit=(e)=>{
    e.preventDefault();
    console.log(formData)
  }

  return (
    <div>
      <form action="">
        <h1>{username}</h1>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </form>

      <hr />

      <form action="" onSubmit={submit}>
        <label htmlFor="">Enter name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={(e) => changeValue(e)}
        />
        <br />

        <label htmlFor="">Enter email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={(e) => changeValue(e)}
        />
        <br />

        <label htmlFor="">Enter age</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={(e) => changeValue(e)}
        />
        <br />

        <input type="submit" />
      </form>
    </div>
  );
}

export default FormHandling1