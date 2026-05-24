import { useEffect, useState } from "react";
import toast from "react-hot-toast";

// custom hook to fetch data from a provided URL inside a container called baseURL in App.jsx
export const useFetch = (url) => {
  // state to store the fetched data from the database
  const [data, setData] = useState(null);

  //   loading state
  const [loading, setLoading] = useState(true);

  // Error state
  const [error, setError] = useState(null);

  //   useEffect hook to perform side effects (data fetching in this case)

  useEffect(() => {
    {
      const getData = async () => {
        // Async function to fetch data
        const response = await fetch(url); // fetch data from the provided baseURL in App.jsx
        const jData = await response.json(); // parse(convert) response JSON data an keep inside jData
        setData(jData.tasks ? jData.tasks : jData.task);
        setLoading(false);

        console.log(jData);
  //        if (test.status === 200) {
  //   toast.success("Task fethced succesfully");
  //   return;
  // } else {
  //   toast.error("Error fetching tasks");
  // }
      };

      setTimeout(async () => {
        try {
          await getData();
        } catch (error) {
          console.log(error);
          setError("Oops something went wrong");
          setLoading(false);
        }
      }, 3000);
    }
  }, []);

  return { data, setData, loading, error };
}; // Return an object containing data to the UseFetch
