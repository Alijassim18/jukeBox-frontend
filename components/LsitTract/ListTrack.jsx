import axios from "axios";
import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import PlayTrack from "./playButton";
import TrackDeleteButton from "./DeleteButton";
import EditForm from "./EditButton";

const ListTracks = () => {
  const [tracks, setTracks] = useState([]);
  const [editTrackId, setEditTrackId] = useState()
  const [playTrackId, setPlayTrackId] = useState()

  const getAllTracks = async () => {
    const url = `${import.meta.env.VITE_BACKEND_URL}/track/`
    const response = await axios.get(url);
    setTracks(response.data);
  };

  useEffect(() => {
    getAllTracks();
  }, []);

  return (
    <div>
      <ol>
        {tracks.length ? (
          tracks.map((track) => (
            <li key={track._id}>
              <p>{`${track.title} by ${track.artist}`}</p>
              <button onClick={() => setPlayTrackId(track._id)}>Play</button>
              <button onClick={() => {setEditTrackId(track._id)}}>Edit</button>
              {editTrackId === track._id && (
                <EditForm id={track._id} setFormIsShow={setEditTrackId} />
              )}

              {playTrackId === track._id && <PlayTrack id={track._id} />}

              <TrackDeleteButton trackId={track._id} getAllTrack={getAllTracks} />
            </li>
          ))
        ) : (
          <ClipLoader color="red" />
        )}
      </ol>
    </div>
  );
};

export default ListTracks
