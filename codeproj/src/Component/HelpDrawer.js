import React, { useState } from 'react';
import {
  Drawer,
  Box,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Tooltip,
} from '@mui/material';
import { ChevronLeft } from '@mui/icons-material';

const drawerWidth = 300;

const HelpDrawer = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <>
      {/* Drawer */}
      <Drawer
        anchor="right"
        open={open}
        variant="persistent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'row',
          },
        }}
      >
        {/* Blue Vertical Banner */}
        <Box
          sx={{
            width: '40px',
            backgroundColor: '#1976d2',
            color: 'white',
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '0.85rem',
            padding: 1,
          }}
        >
          Help goes here
        </Box>

        {/* Drawer Content */}
        <Box sx={{ flexGrow: 1 }}>
          <List>
            <ListItemButton component="a" href="https://example.com/1">
              <ListItemText
                primary="Help Item 1"
                sx={{
                  '.MuiTypography-root': {
                    color: 'green',
                  },
                }}
              />
            </ListItemButton>
            <ListItemButton component="a" href="https://example.com/2">
              <ListItemText
                primary="Help Item 2"
                sx={{
                  '.MuiTypography-root': {
                    color: 'green',
                  },
                }}
              />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>

      {/* SINGLE Floating Chevron Button — always fixed at screen edge */}
      <Box
        sx={{
          position: 'fixed',
          top: '50%',
          right: 0,
          transform: 'translateY(-50%)',
          zIndex: 1301,
        }}
      >
        <Tooltip
          title="Help"
          placement="left"
          arrow
          slotProps={{
            tooltip: {
              sx: {
                backgroundColor: 'red',
                color: 'blue',
                fontWeight: 'bold',
              },
            },
            arrow: {
              sx: { color: 'red' },
            },
          }}
        >
          <IconButton
            onClick={toggleDrawer}
            sx={{
              backgroundColor: 'white',
              border: '2px solid #ccc',
              width: 40,
              height: 40,
              borderRadius: '50%',
              mr: 0.5,
              '&:hover': {
                backgroundColor: '#1976d2',
                borderColor: '#1976d2',
                svg: { color: 'white' },
              },
            }}
          >
            <ChevronLeft sx={{ color: '#333' }} />
          </IconButton>
        </Tooltip>
      </Box>
    </>
  );
};

export default HelpDrawer;
