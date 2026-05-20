import React from 'react';
import { Typography, Box } from '@mui/material';

const SubHeader = () => {
    return (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-start', // Left align the header
            width: '100%', // Ensure the Box takes the full width
            borderBottom: '2px solid blue', // Only bottom border
            paddingBottom: '5px', // Small space below the text to make the border more prominent
          }}
        >
          <Typography
            variant="h6" // Use a smaller header variant
            sx={{
              color: 'red',
              padding: '5px', // Smaller padding to make the header area smaller
              height: '30px', // Smaller height for the header
              lineHeight: '30px', // Vertically center the text
              margin: '0', // Remove any default margin
            }}
          >
            Here you go
          </Typography>
        </Box>
      );
};

export default SubHeader;