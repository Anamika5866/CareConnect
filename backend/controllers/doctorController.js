import doctorModel from "../models/doctorModel.js";


const changeAvailability= async (req,res)=>{
    try{
        const {docid}=req.body;
        const doc=await doctorModel.findById(docid)
        await doctorModel.findByIdAndUpdate(docid,{available:!doc.available})
        res.json({success:true,message:'Availability changed'})

    }catch(error){
        console.log(error)
        res.json({ success: false, message: error.message })
    }
    

}

const DoctorList=async (req,res)=>{
    try{
       const doctors=await doctorModel.find({}).select(['-password','-email'])
       res.json({success:true,doctors})
    }catch(error){
       console.log(error)
       res.json({ success: false, message: error.message })
    }
}
export {changeAvailability,DoctorList}