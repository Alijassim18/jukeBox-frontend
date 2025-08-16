import axios from "axios";

const baseUrl=import.meta.env.VITE_BACKEND_URL

const create =async(data)=>{
    try{
    const url=`${baseUrl}/track/new`
    const response=await axios.post(url,data)
    return response}
    catch(err){
        return err
    }
}

const deleteTrack=async(id)=>{
    try{
const url=`${baseUrl}/track/${id}`
const response= await axios.delete(url)
return response
    }
    catch(err){
        return err
        }
}

const updateTrack=async(id,data)=>{
    try{
        const url=`${baseUrl}/track/${id}`
        const response=await axios.put(url,data)
        return response

    }catch(err){
        return err
    }
}

export{
    create,
    deleteTrack,updateTrack
}

