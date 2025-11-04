import React from 'react'
import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import Error from './pages/Error';
import GetUsers from './pages/GetUsers';
import "./index.css"
import AddUsers from './pages/AddUsers';
import UpdateUsers from './pages/UpdateUsers';
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GetUsers />} />
          <Route path="/add" element={<AddUsers />} />
          <Route path="/edit/:id" element={<UpdateUsers />} />
          <Route path="*" element={<Navigate to="/pagenotfound" />} />
          <Route path="/pagenotfound" element={<Error />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
