import React, { useState, useEffect } from 'react'
import NavBar from '../components/Navbar'
import { supabase } from '../api' // fixed path

const TeacherDashboard = () => {
  const [tasks, setTasks] = useState([])
  const [students, setStudents] = useState([])

  const getTasks = async () => {
    const { data, error } = await supabase.storage.from('tasks').list('uploads')
    if (error) console.log(error)
    else setTasks(data)
  }

  const getStudents = async () => {
    const { data, error } = await supabase.from('leaderboard').select('*').order('points', { ascending: false })
    if (error) console.log(error)
    else setStudents(data)
  }

  useEffect(() => {
    getTasks()
    getStudents()
  }, [])

  return (
    <div>
      <NavBar role='teacher' />
      <div className='p-4'>
        <h1 className='text-2xl font-bold mb-4'>Teacher Dashboard</h1>

        <h2 className='font-semibold mt-4 mb-2'>Uploaded Tasks</h2>
        <ul className='border p-2 rounded'>
          {tasks.map((t, i) => (
            <li key={i}>{t.name}</li>
          ))}
        </ul>

        <h2 className='font-semibold mt-4 mb-2'>Student Progress</h2>
        <ul className='border p-2 rounded'>
          {students.map((s, i) => (
            <li key={i}>{i + 1}. {s.name} - {s.points} pts</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default TeacherDashboard
