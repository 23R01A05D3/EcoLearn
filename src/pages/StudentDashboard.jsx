import React, { useState, useEffect } from 'react'
import NavBar from '../components/Navbar' // fixed import
import QuizPage from '../components/QuizPage' // updated QuizPage
import TaskUpload from '../components/TaskUpload'
import Leaderboard from '../components/Leaderboard' // fixed import
import { supabase } from '../api' // fixed path

const StudentDashboard = () => {
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)

  const getQuestions = async () => {
    const { data, error } = await supabase.from('quizzes').select('*')
    if (error) console.log(error)
    else setQuestions(data)
  }

  useEffect(() => {
    getQuestions()
  }, [])

  const handleAnswer = (selected) => {
    if (selected === questions[currentIndex].correct_answer) {
      setScore(score + 1)
    }
    setCurrentIndex(currentIndex + 1)
  }

  if (!questions.length) return <div>Loading quiz...</div>
  if (currentIndex >= questions.length) return <div>Your score: {score}/{questions.length}</div>

  return (
    <div>
      <NavBar role='student' />
      <div className='p-4'>
        <h1 className='text-2xl font-bold mb-4'>Student Dashboard</h1>
        <QuizPage
          question={questions[currentIndex]?.question}
          options={questions[currentIndex]?.options || []}
          onAnswer={handleAnswer}
        />
        <TaskUpload />
        <Leaderboard />
      </div>
    </div>
  )
}

export default StudentDashboard
