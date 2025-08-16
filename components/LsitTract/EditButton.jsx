import { useState } from "react"
import { updateTrack } from "../../lib/api"

const EditForm = ({ id }) => {
  const [formData, setFormData] = useState({
    title: "",
    artist: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
      const currentFormData = { ...formData }
        const inputName = event.target.name
        const inputValue = event.target.value
        currentFormData[inputName] = inputValue
        console.log(inputValue)
        setFormData(currentFormData)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)

    const response = await updateTrack(id, formData)
        window.location.reload("/")
    console.log(response)

    if (response.status === 201) {
        setFormData(false)
    }

    setIsSubmitting(false)
  }

  return (
    <div>
      <h2>Edit Track</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title:</label>
        <input
          id="title"
          name="title"
          onChange={handleChange}
          value={formData.title}
        />

        <label htmlFor="artist">Artist:</label>
        <input
          id="artist"
          name="artist"
          onChange={handleChange}
          value={formData.artist}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  )
}

export default EditForm
