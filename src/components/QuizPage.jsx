import React, { useState, useEffect } from 'react'
import { supabase } from '../api'
import QuestionCard from './QuestionCard' // new component

const QuizPage = () => {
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

  if (!questions.length) return <div>Loading...</div>
  if (currentIndex >= questions.length) return <div>Your score: {score}/{questions.length}</div>

  return (
    <QuestionCard
      question={questions[currentIndex].question}
      options={questions[currentIndex].options} // array
      onAnswer={handleAnswer}
    />
  )
}

export default QuizPage
