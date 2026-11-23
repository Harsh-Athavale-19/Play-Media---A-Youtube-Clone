import axios from "axios";

const BASE_URL = "https://youtube-v31.p.rapidapi.com";

// Simple in-memory cache: same request twice = no extra API quota used.
const cache = new Map();

export const fetchFromAPI = async (endpoint, params = {}, { signal } = {}) => {
  const key = `${endpoint}?${new URLSearchParams(params)}`;
  if (cache.has(key)) return cache.get(key);

  const { data } = await axios.get(`${BASE_URL}/${endpoint}`, {
    signal,
    // axios encodes params properly (special chars like "C++" or "#" are safe)
    params: { maxResults: "50", regionCode: "IN", ...params },
    headers: {
      "X-RapidAPI-Key": process.env.REACT_APP_RAPID_API_KEY,
      "X-RapidAPI-Host": "youtube-v31.p.rapidapi.com",
    },
  });

  cache.set(key, data);
  return data;
};

export const getErrorMessage = (error) => {
  const status = error?.response?.status;
  if (status === 429) return "API limit reached. Please try again later.";
  if (status === 401 || status === 403)
    return "API key is invalid or does not have access.";
  if (!error?.response) return "Network error. Please check your connection.";
  return "Something went wrong while loading data.";
};

// YouTube API returns titles with HTML entities (&amp; &#39; ...) - decode them.
export const decodeHtml = (text = "") => {
  const el = document.createElement("textarea");
  el.innerHTML = text;
  return el.value;
};

export const truncate = (text = "", max = 60) =>
  text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
