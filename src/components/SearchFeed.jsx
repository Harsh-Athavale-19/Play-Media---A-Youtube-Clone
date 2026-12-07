import React from "react";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import { Videos } from "./";
import { useFetch } from "../hooks/useFetch";

const SearchFeed = () => {
  const { searchTerm } = useParams();
  const { data, loading, error } = useFetch("search", {
    part: "snippet",
    q: searchTerm,
  });

  return (
    <Box p={2} sx={{ overflowY: { md: "auto" }, height: { md: "90vh" }, flex: 2, minWidth: 0 }}>
      <Typography variant="h4" fontWeight="bold" mb={2} sx={{ color: "white", wordBreak: "break-word", fontSize: { xs: "1.5rem", sm: "2.125rem" } }}>
        {`Search Results for: `}
        <span style={{ color: "#F31503" }}>{searchTerm}</span> Videos
      </Typography>
      <Videos videos={data?.items} loading={loading} error={error} />
    </Box>
  );
};

export default SearchFeed;
