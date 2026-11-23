import { useEffect, useState } from "react";
import { fetchFromAPI } from "../utils/fetchFromAPI";

// Fetches data and handles loading / error / cancel (no stale or crashing state).
export const useFetch = (endpoint, params) => {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const paramsKey = JSON.stringify(params || {});

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetchFromAPI(endpoint, JSON.parse(paramsKey), { signal: controller.signal })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error?.code === "ERR_CANCELED" || error?.name === "CanceledError")
          return; // request was replaced by a newer one
        setState({ data: null, loading: false, error });
      });

    return () => controller.abort();
  }, [endpoint, paramsKey]);

  return state;
};
