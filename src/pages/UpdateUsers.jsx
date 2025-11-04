import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const UpdateUsers = () => {
    let { id } = useParams();
    let [values,setValues]=useState({username:"",name:"",email:""})
    useEffect(() => {
        axios.get(`http://localhost:4040/users/${id}`)
            .then(res => setValues(res.data))
    }, []);
    let navigate = useNavigate();
    console.log(values);  
    let change = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    }
    function updateUser(e) {
        e.preventDefault()
        axios.put(`http://localhost:4040/users/${id}`, values)
        .then(()=>navigate("/"))
    }
  return (
    <div>
      <h1>Update user Page</h1>
      <form action="">
        <input
          type="text"
          placeholder="enter your username"
          name="username"
          value={values.username}
          onChange={change}
        />
        <input
          type="email"
          placeholder="enter your email"
          name="email"
          value={values.email}
          onChange={change}
        />
        <input
          type="text"
          placeholder="enter your name"
          name="name"
          value={values.name}
          onChange={change}
        />
        <br />
        <button id="submit" onClick={updateUser}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default UpdateUsers
