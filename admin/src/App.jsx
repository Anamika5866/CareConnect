import React, { useContext } from 'react'
import Login from './pages/Login'
import { ToastContainer, toast } from 'react-toastify';
import { AdminContext } from './context/AdminContext';
import Sidebar from './components/Sidebar';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Admin/Dashboard';
import Allappointment from './pages/Admin/Allappointment';
import Adddoctor from './pages/Admin/Adddoctor';
import Doctorlist from './pages/Admin/Doctorlist';
import Navbar from './components/Navbar';

const App = () => {
  const {atoken}=useContext(AdminContext)
  return atoken?(
    <div>
       <ToastContainer />
       <Navbar></Navbar>
       <div className='flex items-start'>
        <Sidebar></Sidebar>
        <Routes>
          <Route path='/' element={<></>}></Route>
          <Route path='/admin-dashboard' element={<Dashboard></Dashboard>}></Route>
          <Route path='/all-appointment' element={<Allappointment></Allappointment>}></Route>
          <Route path='/add-doctor' element={<Adddoctor></Adddoctor>}></Route>
          <Route path='/doctor-list' element={<Doctorlist></Doctorlist>}></Route>
        </Routes>
        
       </div>
    </div>
   

  ):(
    <> 
       <Login></Login>
       <ToastContainer />
    </>
  )
}

export default App