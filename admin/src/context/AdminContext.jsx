import { createContext } from "react";
import { useState } from "react";
export const AdminContext=createContext();
import { toast } from "react-toastify";
import axios from "axios";

const AdminContextProvider=({children})=>{
    const [atoken,setatoken]=useState(localStorage.getItem('atoken')?localStorage.getItem('atoken'):'')
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [doctors, setDoctors] = useState([])

    const getAllDoctors = async () => {

        try{
            const { data } = await axios.get(backendUrl + '/api/admin/allDoctors', { headers: { atoken } })
            if (data.success) {
                setDoctors(data.doctors)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }

    }
    const changeAvailable=async (docid)=>{
        try{
            const {data}=await axios.post(backendUrl+'/api/admin/changeAvailability',{docid},{headers:atoken})
            if(data.success){
                toast.success(data.message)
                getAllDoctors()
            }else{
                toast.error(error.message)
            }
        }catch(error){
            toast.error(error.message)

        }

    }


    const value={
        atoken,setatoken,backendUrl,getAllDoctors,doctors,changeAvailable
    }

    return(
        <AdminContext.Provider value={value}>
            {children}
        </AdminContext.Provider>
    )
}
export default AdminContextProvider