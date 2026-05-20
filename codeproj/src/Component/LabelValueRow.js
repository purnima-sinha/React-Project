import React from "react";
import { Box, Typography } from "@mui/material";

const LabelValueRow = ({ data }) => {
  return (
    <Box sx={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
      {data.map((item, index) => (
        <Box key={index} sx={{ display: "flex", flexDirection: "column" }}>
          {/* Label */}
          <Typography sx={{ color: "red", fontWeight: "bold", fontSize: "14px" }}>
            {item.label}
          </Typography>
          {/* Value */}
          <Typography sx={{ fontSize: "16px" }}>{item.value}</Typography>
        </Box>
      ))}
    </Box>
  );
};

export default LabelValueRow;