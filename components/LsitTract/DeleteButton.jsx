import { deleteTrack } from "../../lib/api";


const TrackDeleteButton=({trackId,getAllTrack})=>{
const handdleDelete=async()=>{
    try{
    await deleteTrack(trackId)
    getAllTrack()
    window.location.reload()
}catch(err){
    return err
}
}
return(
    <button onClick={handdleDelete}>Delete</button>
)
}
export default TrackDeleteButton