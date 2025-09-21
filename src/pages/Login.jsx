import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../api' // fixed path

const Login = () => {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('student')
  const navigate = useNavigate()

  const handleLogin = async () => {
    if (!email) return alert('Enter your email')

    try {
      const { error } = await supabase.auth.signInWithOtp({ email })

      if (error) {
        console.error(error)
        alert('Login failed')
      } else {
        alert('Check your email for the login link!')
        navigate(`/${role}`)
      }
    } catch (err) {
      console.error(err)
      alert('Login failed')
    }
  }

  return (
    <div className='h-screen flex justify-center items-center bg-green-100'>
      <div className='bg-white p-8 rounded shadow w-96'>
        <h2 className='text-2xl font-bold mb-4'>EcoLearn Login</h2>
        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={e => setEmail(e.target.value)}
          className='border p-2 w-full mb-2 rounded'
        />
        <select
          className='border p-2 w-full mb-2 rounded'
          value={role}
          onChange={e => setRole(e.target.value)}
        >
          <option value='student'>Student</option>
          <option value='teacher'>Teacher</option>
          <option value='admin'>Admin</option>
        </select>
        <button
          onClick={handleLogin}
          className='bg-green-500 text-white p-2 w-full rounded'
        >
          Login
        </button>
      </div>
    </div>
  )
}

export default Login
