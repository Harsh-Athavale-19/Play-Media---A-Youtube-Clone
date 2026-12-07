import React from "react";
import { Box, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { logo } from "./../utils/constants";
import SearchBar from "./SearchBar";

const Navbar = () => {
  return (
    <Stack
      direction="row"
      alignItems="center"
      sx={{
        p: { xs: 1.5, sm: 2 },
        gap: { xs: 1.5, sm: 2 },
        position: "sticky",
        background: "#000",
        top: 0,
        zIndex: 100,
        justifyContent: "space-between",
      }}
    >
      <Link to="/" style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
        <Box
          component="img"
          src={logo}
          alt="logo"
          sx={{ height: { xs: 32, sm: 45 }, width: "auto" }}
        />
      </Link>
      <SearchBar />
    </Stack>
  );
};

export default Navbar;
