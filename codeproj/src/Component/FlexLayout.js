import React from 'react';
import { Box, Link, Typography } from '@mui/material';

export default function FlexLayout() {
  return (
    <Box
      display="flex"
      height="100vh"
      bgcolor="yellow"
      padding={2}
    >
      {/* Vertically Centered Vertical Text Box */}
      <Box
        flex={1}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Typography
          variant="h6"
          sx={{
            writingMode: 'vertical-rl',
            // textOrientation: 'upright',
          }}
        >
          Vertical Text
        </Typography>
      </Box>

      {/* Top-aligned Help Links Box */}
      <Box flex={1} display="flex" flexDirection="column" justifyContent="flex-start" padding={2}>
        <Link href="#" underline="hover" color="inherit">
          Help Link 1
        </Link>
        <Link href="#" underline="hover" color="inherit" mt={1}>
          Help Link 2
        </Link>
      </Box>
    </Box>
  );
}
