import React from 'react';
import { Box, Button } from '@mui/material';

export default function PageLayout() {
  return (
    <Box display="flex" height="100vh">
      {/* Sidebar */}
      <Box
        flex="0 0 25%"
        display="flex"
        flexDirection="column"
        justifyContent="space-between"
        p={2}
        sx={{ backgroundColor: '#f5f5f5' }}
      >
        {/* Top-left icon */}
        <Box>
          <img
            src="/icon.png" // <-- Replace with your icon path
            alt="Icon"
            style={{ width: '40px', height: '40px' }}
          />
        </Box>

        {/* Centered content */}
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          flexGrow={1}
        >
          <img
            src="/center-image.png" // <-- Replace with your image path
            alt="Center"
            style={{ width: '100px', height: '100px', marginBottom: '1rem' }}
          />
          <Button variant="contained">Click Me</Button>
        </Box>
      </Box>

      {/* Main content */}
      <Box flex="1" p={2}>
        {/* Your main content goes here */}
        <h1>Main Content Area</h1>
      </Box>
    </Box>
  );
}
