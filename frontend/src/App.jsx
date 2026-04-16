import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/home'
import Doctors from './pages/Doctors'
import About from './pages/About'
import Contact from './pages/Contact'
import MyProfile from './pages/MyProfile'
import MyAppointment from './pages/MyAppointment'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Footer from './components/Footer'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
     <ToastContainer></ToastContainer>
     <Navbar></Navbar>
     <Routes>
      <Route path="/" element={<Home></Home>} />
      <Route path="/doctors" element={<Doctors></Doctors>} />
      <Route path="/doctors/:speciality" element={<Doctors></Doctors>} />
      <Route path="/login" element={<Login></Login>} /> 
      <Route path="/about" element={<About></About>} />   
      <Route path="/contact" element={<Contact></Contact>} /> 
      <Route path="/myProfile" element={<MyProfile></MyProfile>} />
      <Route path="/myAppointment" element={<MyAppointment></MyAppointment>} />
      <Route path="/appointment/:docId" element={<Appointment></Appointment>} />
     </Routes>
     <Footer></Footer>
    </div>
  )
}
export default App 
