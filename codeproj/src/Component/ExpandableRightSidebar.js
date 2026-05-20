import React, { useState, useRef, useEffect, useState as useReactState } from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemText,
  IconButton,
  ClickAwayListener,
} from '@mui/material';
import { ChevronRight, ChevronLeft } from '@mui/icons-material';

const ExpandableRightSidebar = () => {
  const [open, setOpen] = useState(false);
  const [contentHeight, setContentHeight] = useReactState(0);
  const contentRef = useRef(null);

  const drawerWidth = 240;

  const toggleDrawer = () => setOpen((prev) => !prev);

  // Measure height after content is rendered
  useEffect(() => {
    if (open && contentRef.current) {
      const height = contentRef.current.offsetHeight;
      setContentHeight(height);
    }
  }, [open]);

  return (
    <>
      {/* Custom Right Sidebar */}
      {open && (
        <ClickAwayListener onClickAway={toggleDrawer}>
          <Box
            sx={{
              position: 'fixed',
              top: `calc(50% - ${contentHeight / 2}px)`,
              right: 0,
              width: drawerWidth,
              backgroundColor: 'white',
              borderLeft: '1px solid #ddd',
              boxShadow: 3,
              borderRadius: '8px 0 0 8px',
              zIndex: 1300,
            }}
          >
            <Box ref={contentRef} sx={{ p: 2 }}>
              <List>
                <ListItem
                  button
                  component="a"
                  href="https://example.com/help/dashboard"
                  target="_blank"
                >
                  <ListItemText primary="Dashboard Guide" />
                </ListItem>
                <ListItem
                  button
                  component="a"
                  href="https://example.com/help/api"
                  target="_blank"
                >
                  <ListItemText primary="API Guide" />
                </ListItem>
                {/* Add more items to test dynamic height */}
              </List>
            </Box>
          </Box>
        </ClickAwayListener>
      )}

      {/* Toggle Button (Floating) */}
      <IconButton
        onClick={toggleDrawer}
        sx={{
          position: 'fixed',
          top: '50%',
          right: open ? drawerWidth : 0,
          transform: 'translateY(-50%)',
          zIndex: 1301,
          backgroundColor: 'white',
          border: '2px solid #ccc',
          width: 40,
          height: 40,
          borderRadius: '50%',
          transition: 'all 0.2s ease',
          '&:hover': {
            backgroundColor: '#1976d2',
            borderColor: '#1976d2',
            svg: {
              color: 'white',
            },
          },
        }}
      >
        {open ? (
          <ChevronRight sx={{ color: '#333', transition: 'color 0.2s' }} />
        ) : (
          <ChevronLeft sx={{ color: '#333', transition: 'color 0.2s' }} />
        )}
      </IconButton>
    </>
  );
};

export default ExpandableRightSidebar;
