import React, { useState } from "react";
import { Tabs, Tab, Box } from "@mui/material";

const CustomTabs = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      {/* Tabs Container with Full-Width Red Underline (No Gap) */}
      <Box sx={{ bgcolor: "#f5f5f5", borderBottom: "4px solid red" }}>
        <Tabs 
          value={selectedTab} 
          onChange={handleChange} 
          textColor="inherit"
          TabIndicatorProps={{ style: { display: "none" } }} // Hides default indicator
          sx={{
            "& .MuiTab-root": { 
              color: "#ffffff", 
              bgcolor: "#757575",  // Default tab color (gray)
              minWidth: "100px", 
              mx: 1,
              textTransform: "none",
              borderRadius: "12px 12px 0 0", // Rounded top corners only
              padding: "12px 16px", // Adjust padding to remove spacing
            },
            "& .Mui-selected": { 
              bgcolor: "#1e88e5", // Active tab color (blue)
              color: "#ffffff",
              borderRadius: "12px 12px 0 0", // Keep top corners rounded
            },
          }}
        >
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
          <Tab label="Tab 3" />
        </Tabs>
      </Box>
    </Box>
  );
};

export default CustomTabs;
