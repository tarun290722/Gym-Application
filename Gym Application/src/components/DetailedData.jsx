import React from "react";

function DetailedData({exercise}) {
   if (!exercise) return null;

  const {
    name,
    gifUrl,
    targetMuscles,
    bodyParts,
    equipments,
    secondaryMuscles,
    instructions,
  } = exercise;

  return (
    <section className="exercise-detail">
      <div className="detail-container">
        <div className="detail-img">
          <img src={gifUrl} alt={name} loading="lazy" />
        </div>

        <div className="detail-info">
          <h2>{name}</h2>

          <div className="tags">
            {bodyParts?.map((part, i) => (
              <span key={i} className="tag">
                🦾 {part}
              </span>
            ))}
            {targetMuscles?.map((target, i) => (
              <span key={i} className="tag">
                🎯 {target}
              </span>
            ))}
            {equipments?.map((eq, i) => (
              <span key={i} className="tag">
                🏋️‍♂️ {eq}
              </span>
            ))}
          </div>

          <div className="secondary">
            <h4>Secondary Muscles:</h4>
            <p>{secondaryMuscles?.join(", ") || "None"}</p>
          </div>

          <div className="instructions">
            <h4>Instructions:</h4>
            <ol>
              {instructions?.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          
        </div>
      </div>
    </section>
  );
}

export default DetailedData;
