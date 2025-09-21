import React, { useEffect, useState } from 'react'
import NavBar from '../components/Navbar'
import { supabase } from '../api' // fixed path

const AdminDashboard = () => {
  const [leaders, setLeaders] = useState([])
  const [tasks, setTasks] = useState([])

  const getLeaderboard = async () => {
    const { data, error } = await supabase.from('leaderboard').select('*').order('points', { ascending: false })
    if (error) console.log(error)
    else setLeaders(data)
  }

  const getTasks = async () => {
    const { data, error } = await supabase.storage.from('tasks').list('uploads')
    if (error) console.log(error)
    else setTasks(data)
  }

  useEffect(() => {
    getLeaderboard()
    getTasks()
  }, [])

  return (
    <div>
      <NavBar role='admin' />
      <div className='p-4'>
        <h1 className='text-2xl font-bold mb-4'>Admin Dashboard</h1>

        <h2 className='font-semibold mt-4 mb-2'>Leaderboard</h2>
        <ul className='border p-2 rounded'>
          {leaders.map((l, i) => (
            <li key={i}>{i + 1}. {l.name} - {l.points} pts</li>
          ))}
        </ul>

        <h2 className='font-semibold mt-4 mb-2'>Uploaded Tasks</h2>
        <ul className='border p-2 rounded'>
          {tasks.map((t, i) => (
            <li key={i}>{t.name}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default AdminDashboard
