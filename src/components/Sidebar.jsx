import React from "react";
import { Stack } from "@mui/material";
import { categories } from "../utils/constants";

const Sidebar = ({ selectedCategory, setSelectedCategory }) => (
  <Stack
    direction="row"
    sx={{
      overflow: "auto",
      height: { xs: "auto", md: "95%" },
      flexDirection: { md: "column" },
    }}
  >
    {categories.map((category) => {
      const active = category.name === selectedCategory;
      return (
        <button
          className="category-btn"
          onClick={() => setSelectedCategory(category.name)}
          aria-pressed={active}
          style={{
            background: active ? "#FC1503" : "transparent",
            color: "white",
          }}
          key={category.name}
        >
          {/* Category Icon */}
          <span style={{ color: active ? "white" : "red", marginRight: "15px" }}>
            {category.icon}
          </span>
          {/* Category Name */}
          <span style={{ opacity: active ? "1" : "0.8" }}>{category.name}</span>
        </button>
      );
    })}
  </Stack>
);

export default Sidebar;
