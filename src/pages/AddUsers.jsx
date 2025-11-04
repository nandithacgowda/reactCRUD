import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const AddUsers = () => {
  let [values, setValues] = useState({ name: "", username: "", email: "" });
  let change = (e) => {
    setValues({ ...values,[e.target.name]: e.target.value})
  }
  let navigate = useNavigate();
  console.log(values);
  function sendUser(e) {
    e.preventDefault();
    axios.post("http://localhost:4040/users", values)
    .then(()=>navigate("/"))
  }
  return (
    <div>
      <h1>welcome to AddUser Page</h1>
      <form action="">
        <input type="text" placeholder="enter your username" name="username" onChange={change}/>
        <input type="email" placeholder="enter your email" name="email" onChange={change}/>
        <input type="text" placeholder="enter your name" name="name" onChange={change}/>
        <br />
        <button id="submit" onClick={sendUser}>Submit</button>
      </form>
    </div>
  );
};

export default AddUsers;
