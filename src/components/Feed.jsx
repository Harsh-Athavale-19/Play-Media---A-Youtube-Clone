import React, { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Sidebar, Videos } from "./";
import { useFetch } from "../hooks/useFetch";

const Feed = () => {
  const [selectedCategory, setSelectedCategory] = useState("New");
  const { data, loading, error } = useFetch("search", {
    part: "snippet",
    q: selectedCategory,
  });

  return (
    <Stack sx={{ flexDirection: { xs: "column", md: "row" } }}>
      <Box
        sx={{
          height: { xs: "auto", md: "92vh" },
          borderRight: "1px solid #3d3d3d",
          px: { xs: 0, md: 2 },
        }}
      >
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <Typography
          className="copyright"
          variant="body2"
          sx={{ mt: 1.5, color: "#fff" }}
        >
          Copyright {new Date().getFullYear()} Harsh Athavale
        </Typography>
      </Box>

      <Box p={2} sx={{ overflowY: { md: "auto" }, height: { md: "90vh" }, flex: 2, minWidth: 0 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={2}
          sx={{ color: "white" }}
        >
          {selectedCategory} <span style={{ color: "#F31503" }}>Videos</span>
        </Typography>
        <Videos videos={data?.items} loading={loading} error={error} />
      </Box>
    </Stack>
  );
};

export default Feed;
