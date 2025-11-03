import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import fetchData from "../components/FetchData";
import { useParams } from "react-router-dom";
import DetailedData from "../components/DetailedData";
import Footer from "../components/Footer";
const ExerciseDetails = () => {
  let [ans, setAns] = useState(null);
  let { id } = useParams();
  id = id
    .split("")
    .filter((ele) => {
      return ele != ":";
    })
    .join("");
  console.log(id);

  async function getDataOfId() {
    let answer = await fetchData(
      `https://v1.exercisedb.dev/api/v1/exercises/${id}`
    );
    // console.log(ans.data);
    answer = answer.data;
    setAns(answer);
  }
  useEffect(() => {
    getDataOfId();
  }, []);
  console.log(ans);
  return (
    <div className="exercise-details">
      <NavBar />
      <DetailedData exercise={ans} key={id}></DetailedData>
      <Footer/>
    </div>
  );
};

export default ExerciseDetails;
