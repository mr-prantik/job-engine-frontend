import axios from "axios";

//const API = "http://localhost:5000/api/jobs";


export const fetchJobs = async (search = "", location = "") => {
  const res = await axios.get(
    `http://localhost:5000/api/jobs?search=${search}&location=${location}`
  );
  return res.data;
};