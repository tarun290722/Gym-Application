// const API_KEY = import.meta.env.VITE_APP_RAPID_API_KEY;

// const options = {
//   method: "GET",
//   headers: {
//     "x-rapidapi-key":"2911c516cemsh0301de8639bee1dp1be5f0jsn74e2ead108dd",
//     "x-rapidapi-host": "exercisedb.p.rapidapi.com",
//   },
// };
export default async function fetchData(url) {
  try {
    const response = await fetch(url);
    const result = await response.json();
    // console.log(result);
    return result;
  } catch (error) {
    console.error(error);
  }
}
