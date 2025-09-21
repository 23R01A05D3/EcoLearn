import React, { useState } from 'react'
import { supabase } from '../api' // fixed path

const TaskUpload = () => {
  const [file, setFile] = useState(null)

  const handleUpload = async () => {
    if (!file) return alert('Select a file first')

    const { data, error } = await supabase.storage
      .from('tasks')
      .upload(`uploads/${file.name}`, file, { upsert: true })

    if (error) {
      console.error(error)
      alert('Upload failed')
    } else {
      alert('Uploaded successfully')
      console.log('File info:', data)
    }
  }

  return (
    <div className='my-4'>
      <input type='file' onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload} className='bg-green-500 text-white p-2 rounded ml-2'>
        Upload Task
      </button>
    </div>
  )
}

export default TaskUpload
