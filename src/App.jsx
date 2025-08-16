import { useState } from "react"
import { ClipLoader } from "react-spinners"
import TrackForm from "../components/TrackForm/TrackForm"
import ListTracks from "../components/LsitTract/ListTrack"
const App = () => {
  const [formIsShow, setFormIsShow] = useState(false)

  const handleShowFormCLick = () => {
setFormIsShow(true)
  }

  return (
    <>    
    
     <button onClick={handleShowFormCLick}>Add Track</button>
      <h1>Track List</h1>
 
      <ListTracks/>
      {
        formIsShow
          ?
          <TrackForm setFormIsShown={setFormIsShow}/>
          :
          null
      }

    </>
  )
}

export default App
