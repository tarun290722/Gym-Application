import React from "react";
import GYM from "../assets/icons/gym.png";
import { Link } from "react-router-dom";
const ResultCard = ({ ele }) => {
  // console.log(ele);

  return (
    <div className="result-card">
      <img
        src={ele.gifUrl || GYM} // ✅ fallback if gifUrl missing
        alt={ele.name}
      />
      <h3>{ele.name}</h3>
      <p>Build strength with controlled proper lifts.</p>
      
        <Link to={`/exercise/:${ele.exerciseId}` }className="btn-a">Start Exercise</Link>
      
    </div>
  );
};

export default ResultCard;
