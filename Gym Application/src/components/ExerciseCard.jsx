import React from 'react'

const ExerciseCard = ({ele,onClick}) => {
  return (
    <div className="exercise-card" onClick={onClick}>
      <img src="https://cdn-icons-png.flaticon.com/512/2964/2964514.png" alt="exercise"/>
      <h3>{ele}</h3>
    </div>
  )
}

export default ExerciseCard
