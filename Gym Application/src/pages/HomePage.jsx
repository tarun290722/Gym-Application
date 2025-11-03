import React, { useEffect, useRef, useState } from "react";
import NavBar from "../components/NavBar";
import Banner from "../assets/images/banner.png";
import ExerciseCard from "../components/ExerciseCard";
import fetchData from "../components/FetchData";
import ResultCard from "../components/ResultCard";
import { data } from "react-router-dom";
import Footer from "../components/Footer";

const HomePage = () => {
  let url = "https://www.exercisedb.dev/api/v1/exercises";
  const exerciseList = ["back", " arms", "legs", "chest", "cardio", "all"];
  const localData = JSON.parse(localStorage.getItem("ArrOfExe"));
  // console.log(localData);

  const [fetchExercises, setfetchExercises] = useState(
    localData != null ? (localData.length != 0 ? [...localData] : []) : []
  );
  const inp = useRef(null);
  async function handleClickOnExerciseCard(e) {
    let dataForLocal;
    // e.stopPropogation()
    let targetedEle;
    if (e.target.tagName == "DIV") {
      targetedEle = e.target.lastChild.textContent;
    } else if (e.target.tagName == "IMG") {
      targetedEle = e.target.nextSibling.textContent;
    } else {
      targetedEle = e.target.textContent;
    }
    let responseData = [];

    if (targetedEle != "all") {
      for (let i = 0; i < 20; i++) {
        let response = await fetchData(url);
        url = response.metadata.nextPage;
        // console.log(url);

        let data = response.data;
        responseData = [...responseData, ...data];
      }

      const matchedData = responseData.filter((ele) => {
        const input = targetedEle.toLowerCase();
        return (
          (ele.bodyParts && ele.bodyParts[0]?.toLowerCase().includes(input)) ||
          (ele.category && ele.category.toLowerCase().includes(input)) ||
          (ele.equipments &&
            ele.equipments[0]?.toLowerCase().includes(input)) ||
          (ele.targetMuscles &&
            ele.targetMuscles[0]?.toLowerCase().includes(input)) ||
          (ele.secondaryMuscles &&
            ele.secondaryMuscles.some((m) =>
              m.toLowerCase().includes(input)
            )) ||
          (ele.name && ele.name.toLowerCase().includes(input))
        );
      });

      setfetchExercises([...matchedData]);
      dataForLocal = matchedData;
    } else {
      for (let i = 0; i < 50; i++) {
        let response = await fetchData(url);
        url = response.metadata.nextPage;
        // console.log(url);

        let data = response.data;
        responseData = [...responseData, ...data];
      }
      dataForLocal = responseData;
      setfetchExercises([...responseData]);
    }
    // dataForLocal = dataForLocal.map((ele) => {
    //   return JSON.stringify(ele);
    // });
    localStorage.setItem("ArrOfExe", JSON.stringify(dataForLocal));
    // console.log(ans);
  }
  async function handleSubmit(e) {
    let dataForLocal = null;
    e.preventDefault();
    let responseData = [];
    if (inp.current.value.trim() != "") {
      for (let i = 0; i < 10; i++) {
        let response = await fetchData(url);
        url = response.metadata.nextPage;
        // console.log(url);

        let data = response.data;
        responseData = [...responseData, ...data];
      }

      const matchedData = responseData.filter((ele) => {
        const input = inp.current.value.toLowerCase();
        return (
          (ele.bodyParts && ele.bodyParts[0]?.toLowerCase().includes(input)) ||
          (ele.category && ele.category.toLowerCase().includes(input)) ||
          (ele.equipments &&
            ele.equipments[0]?.toLowerCase().includes(input)) ||
          (ele.targetMuscles &&
            ele.targetMuscles[0]?.toLowerCase().includes(input)) ||
          (ele.secondaryMuscles &&
            ele.secondaryMuscles.some((m) =>
              m.toLowerCase().includes(input)
            )) ||
          (ele.name && ele.name.toLowerCase().includes(input))
        );
      });

      setfetchExercises([...matchedData]);
      dataForLocal = matchedData;
      localStorage.setItem("ArrOfExe", JSON.stringify(dataForLocal));
    }
  }
  const handleClick = () => {
    const element = document.getElementById("exercises");
    element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <NavBar />
      <section className="hero">
        <div className="hero-text">
          <h4>Fitness Club</h4>
          <h1>
            Sweat, Smile
            <br />
            And Repeat
          </h1>
          <p>Check out the most effective exercises personalized to you</p>
          <button onClick={handleClick}>Explore Exercises</button>
        </div>

        <div className="hero-img">
          <img src={Banner} alt="Fitness Model" />
        </div>
      </section>

      <section className="exercises-section" id="exercises">
        <h2>Awesome Exercises You Should Know</h2>

        <form className="search-bar" onSubmit={(e) => handleSubmit(e)}>
          <input type="text" placeholder="Search Exercises" ref={inp} />
          <button>Search</button>
        </form>

        <div className="exercise-list">
          {exerciseList.map((ele, idx) => {
            return (
              <ExerciseCard
                ele={ele}
                key={idx}
                onClick={(e) => {
                  handleClickOnExerciseCard(e);
                }}
              ></ExerciseCard>
            );
          })}
        </div>
      </section>
      {fetchExercises.length != 0 ? (
        <section className="results-section">
          <h2>Search Results</h2>

          <div className="results-grid">
            {fetchExercises.map((ele, idx) => {
              return <ResultCard ele={ele} key={idx}></ResultCard>;
            })}
          </div>
        </section>
      ) : null}
      <Footer />
    </>
  );
};

export default HomePage;
