import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
const GetUsers = () => {
  let [users,getUsers]=useState([])
  useEffect(() => {
    axios.get("http://localhost:4040/users")
    .then(res=>getUsers(res.data))
  })
  function deletes(id) {
    console.log(id);
    axios.delete(`http://localhost:4040/users/${id}`)
    .then(res=>console.log(res.data)
)
  }
  return (
    <>
      <h1>welcome to CRUD</h1>
      <section style={{display:"flex",justifyContent:"flex-end",marginBottom:"20px"}}>
        <Link to="/add">
          <button>Add+</button>
        </Link>
      </section>
      <table border={1}>
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>email</th>
            <th>username</th>
            <th>operations</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user,ind) => {
            return (
              <tr key={user.id}>
                <td>{ind + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.username}</td>
                <td>
                  <Link to={`/edit/${user.id}`}>
                    <button>update</button>
                  </Link>
                  <button onClick={() => deletes(`${user.id}`)}>delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default GetUsers


// http://localhost:5173/edit/1f18
