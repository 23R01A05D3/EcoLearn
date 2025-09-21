import React from 'react'

const QuestionCard = ({ question, options, onAnswer }) => {
  return (
    <div className='bg-white p-4 rounded shadow my-4'>
      <h2 className='font-bold mb-2'>{question}</h2>
      <div className='flex flex-col'>
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onAnswer(opt)}
            className='border p-2 rounded mb-2 hover:bg-green-100'
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

export default QuestionCard
