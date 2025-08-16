import {useState} from 'react'
import { create } from '../../lib/api'


const TrackForm=({setFormIsShow})=>{
const [isSubmitting,setIsSubmitting]=useState(false)
const[formData,setFormData]=useState({
    title:'',
    artist:''
})

const handlechange=(event)=>{
    const currentFormData={...formData}
    const inputName=event.target.name
    const inputValue=event.target.value
    currentFormData[inputName]=inputValue
    setFormData(currentFormData)
}
const handleSubmit=async(event)=>{
    event.preventDefault()
    if(isSubmitting)
        return setIsSubmitting(true)
        const response=await create(formData)
        window.location.reload("/")
    if(response.status ===200){
        setFormIsShow(false)

    }
    setFormData(false)
}
return(
    <div>
        <h2>Add New Track</h2>
        <form onSubmit={handleSubmit} >
            <label htmlFor="title">Title:</label>
            <input name='title' id='title' onChange={handlechange} value={formData.title} />
            <label htmlFor="artist">Artist:</label>
            <input name='artist' id='artist' onChange={handlechange} value={formData.artist}></input>
            <button type='submit'>submit</button>
        </form>
    </div>
)

}

export default TrackForm