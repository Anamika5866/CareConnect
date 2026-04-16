import { createContext, useEffect, useState } from "react";
// import { doctors } from "../assets/assets";
import axios from 'axios'
import {toast} from 'react-toastify'

export const AppContext=createContext();

const AppContextProvider=({children})=>{

    const currencySymbol='$'
    const backendUrl=import.meta.env.VITE_BACKENED_URL
    const [doctors,setDoctors]=useState([])
    const [token,setToken]=useState(localStorage.getItem('token')?localStorage.getItem('token'):'')
    const [userData, setUserData] = useState(false)
  

    const getDoctorsData = async () =>{
        try{
            const { data } = await axios.get(backendUrl + '/api/doctor/list')
            if (data.success) {
                setDoctors(data.doctors)
            } else {
                toast.error(data.message)
            }
        }catch(error){
            console.log(error)
            toast.error(error.message)
        }
    }

    const loadUserProfileData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/getProfile', { headers: { token } })
            if (data.success) {
                // const safeUserData = {
                //     ...data.userData,
                //     address: data.userData.address || { line1: '', line2: '' },
                //     gender: data.userData.gender || '',
                //     dob: data.userData.dob || ''
                // }
                setUserData(data.userData)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }


    useEffect(()=>{
        getDoctorsData()
    },[])
      
    useEffect(() => {
        if (token) {
            loadUserProfileData()
        }
    }, [token])

    const value={doctors,currencySymbol,token,setToken,backendUrl,userData,setUserData,loadUserProfileData,getDoctorsData}

    return(
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}
export default AppContextProvider