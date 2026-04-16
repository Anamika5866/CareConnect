import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useState } from 'react'
import { useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import { useContext } from 'react'
import Relateddoc from '../components/Relateddoc'
import { toast } from 'react-toastify'
import axios from 'axios'

const Appointment = () => {
  const { docId } = useParams()
  const {doctors,currencySymbol,backendUrl,getDoctorsData,token}=useContext(AppContext)
  
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const [docInfo, setDocInfo] = useState(null)
  const [docSlots,setDocSlots]=useState([]);
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')
  const navigate=useNavigate()
 
  const fetchDocInfo =() =>{
    const docInfo = doctors.find((doc) => doc._id === docId)
    // if (doc) {
    //   // Ensure slots_booked is always at least an empty object
    //   setDocInfo({ ...doc, slots_booked: doc.slots_booked || {} })
    // }
    setDocInfo(docInfo);
  }

  const getAvailableSlots=()=>{
     setDocSlots([]);
     let today=new Date();

     for(let i=0;i<7;i++){
        let currentDate=new Date(today);
        currentDate.setDate(today.getDate()+i)

        let endTime=new Date(today);
        endTime.setDate(today.getDate()+i);
        endTime.setHours(21,0,0,0);

        if(today.getDate()==currentDate.getDate()){
          currentDate.setHours(currentDate.getHours()>10? currentDate.getHours()+1:10)
          currentDate.setMinutes(currentDate.getMinutes()>30?30:0)
        }else{
          currentDate.setHours(10);
          currentDate.setMinutes(0);
        }


        let timeSlots=[]
        while(currentDate<endTime){
          let formattedTime=currentDate.toLocaleTimeString([],{
            hour:'2-digit',
            minute:'2-digit'
          })

          const day=currentDate.getDate();
          const month=currentDate.getMonth()+1;
          const year=currentDate.getFullYear()

          const slotDate=day+"-"+month+"-"+year
          const slotTime=formattedTime
          const isSlotAvailable =docInfo?.slots_booked?.[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime)?false:true
          if(isSlotAvailable){
                timeSlots.push({
                dateTime:new Date(currentDate),
                time:formattedTime
          })
          }

          
         

          currentDate.setMinutes(currentDate.getMinutes()+30)
        }
        setDocSlots(prev=>([...prev,timeSlots]))

     }
     

  }

  const bookappointment= async ()=>{
    if(!token){
      toast.warn("Please login")
       return navigate('/login')

    }
    try{
      console.log(docSlots)
      const date=docSlots[slotIndex][0].dateTime
      let day=date.getDate();
      let month=date.getMonth()+1;
      let year=date.getFullYear();
      const slotDate=day+"-"+month+"-"+year
      const {data}=await axios.post(backendUrl+'/api/user/bookAppointment',{docId,slotDate,slotTime},{headers:{token}})
      if(data.success){
        toast.success(data.message);
        getDoctorsData()
        navigate('/myAppointment')
      }else{
        toast.error(data.message)
      }

    }catch(error){
       console.log(error)
       toast.error(error.message)
    }
  }


  useEffect(() => {
      fetchDocInfo()
  },[doctors, docId])

  useEffect(()=>{
    getAvailableSlots();
  },[docInfo])

  // useEffect(()=>{
  //   console.log(docSlots)
  // },[docSlots])

  return (
    docInfo && (
      <div>
       
        <div className='flex flex-col sm:flex-row gap-4'>
          <div>
            <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt="" />
          </div>

          <div className='flex-1 border border-[#ADADAD] rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
            <p className='flex items-center gap-2 text-3xl font-medium text-gray-700'>
              {docInfo.name} <img src={assets.verified_icon} alt="" />
            </p>
            <div className='flex items-center gap-2 mt-1 text-gray-600'>
              <p>{docInfo.degree} - {docInfo.speciality}</p>
              <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
            </div>
            <div>
              <p className='flex items-center gap-1 text-sm font-medium text-[#262626] mt-3'>
                About <img src={assets.info_icon} alt="" />
              </p>
              <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{docInfo.about}</p>
            </div>
            <p className='text-gray-600 font-medium mt-4'>
              Appointment fee: <span className='text-gray-800'>{currencySymbol} {docInfo.fees}</span>
            </p>
          </div>
        </div>
        
      <div className='sm:ml-72 sm:pl-4 mt-8 font-medium text-[#565656]'>
          <p>Booking slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
            {docSlots.length > 0 &&
              docSlots.map((item, index) => (
                <div
                  onClick={() => setSlotIndex(index)}
                  key={index}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white' : 'border border-[#DDDDDD]'
                    }`}>
                  <p>{item[0] && item[0]?.dateTime && daysOfWeek[item[0].dateTime.getDay()] }</p>
                  <p>{item[0] && item[0]?.dateTime && item[0].dateTime.getDate() }</p>
                </div>
              ))}
          </div>

           <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
            {docSlots.length > 0 &&
              docSlots[slotIndex] &&
              docSlots[slotIndex].map((item, index) => (
                <p
                  onClick={() => setSlotTime(item.time)}
                  key={index}
                  className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime
                      ? 'bg-primary text-white'
                      : 'text-[#949494] border border-[#B4B4B4]'
                    }`}
                >
                  {item.time.toLowerCase()}
                </p>
              ))}
          </div>

          <button onClick={bookappointment} className='bg-primary text-white text-sm font-light px-20 py-3 rounded-full my-6' >
            Book an appointment
          </button>
      </div>
      <Relateddoc docId={docId} speciality={docInfo.speciality}></Relateddoc>
      </div>

  )
)
}
export default Appointment

