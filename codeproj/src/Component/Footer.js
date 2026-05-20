import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        position: "fixed", // Fixes the footer at the bottom
        bottom: 0, // Aligns footer to the bottom
        left: 0,
        width: "100%", // Ensures full width
        display: "flex",
        justifyContent: "center", // Center align content
        alignItems: "center",
        color: "blue", // Text color blue
        padding: "10px",
        backgroundColor: "white", // Optional: Prevents overlap visibility issues
        // boxShadow: "0px -2px 5px rgba(0,0,0,0.1)", // Adds subtle shadow
      }}
    >
      <Typography variant="body2">© 2024 YourCompany</Typography>
      <Typography variant="body2" sx={{ ml: 0.5 }}>
        All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
