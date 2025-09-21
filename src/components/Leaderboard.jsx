import React, { useEffect, useState } from 'react'
import { supabase } from '../api' // fixed path

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([])

  const getLeaderboard = async () => {
    const { data, error } = await supabase
      .from('leaderboard')
      .select('*')
      .order('points', { ascending: false })

    if (error) console.error(error)
    else setLeaders(data)
  }

  useEffect(() => {
    getLeaderboard()
  }, [])

  return (
    <div className='bg-white p-4 rounded shadow my-4'>
      <h2 className='font-bold text-lg mb-2'>Leaderboard</h2>
      <ul>
        {leaders.map((l, i) => (
          <li key={i} className='p-1 border-b'>
            {i + 1}. {l.name} - {l.points} pts
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Leaderboard
