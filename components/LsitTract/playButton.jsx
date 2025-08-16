import axios from "axios";
import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";

const PlayTrack = ({ id }) => {
  const [track, trackSet] = useState()

  const getPlay = async (id) => {
    try {
      const url = `${import.meta.env.VITE_BACKEND_URL}/track/${id}`
      const response = await axios.get(url)
      trackSet(response.data)
    } catch (err) {
      return err
    }
  };

  useEffect(() => {
    if (id) {
      getPlay(id)
    }
  }, [id])

  return (
    <div>
      <ol>
        {track ? (
          <>
            <p><strong>{track.title}</strong></p>
            <p>{track.artist}</p>
          
          </>
        ) : (
          <ClipLoader color="#FF00FF" />
        )}
      </ol>  
    </div>
  );
};

export default PlayTrack
