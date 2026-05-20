import React, { useState, useEffect, useRef } from 'react';
import { Drawer, Box, List, ListItem, ListItemText, IconButton } from '@mui/material';
import { ChevronRight, ChevronLeft } from '@mui/icons-material';

const ExpandableRightSidebarnew = () => {
  const [open, setOpen] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef(null);

  const drawerWidth = 240;

  const toggleDrawer = () => setOpen((prev) => !prev);

  useEffect(() => {
    if (open && contentRef.current) {
      const height = contentRef.current.offsetHeight;
      setContentHeight(height);
    }
  }, [open]);

  return (
    <>
      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer}
        variant="temporary"
        hideBackdrop
        ModalProps={{
          keepMounted: true,
        }}
        PaperProps={{
          sx: {
            width: drawerWidth,
            height: 'auto', // allow auto height
            position: 'fixed',
            top: `calc(50% - ${contentHeight / 2}px)`,
            right: 0,
            transform: 'none', // disable transform to avoid layout conflicts
            borderLeft: '1px solid #ddd',
            boxShadow: 3,
            borderRadius: '8px 0 0 8px',
            overflow: 'visible',
            display: 'flex',
            flexDirection: 'column',
            padding: 2,
          },
        }}
      >
        <Box ref={contentRef}>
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
            {/* Add more items here to test dynamic height */}
          </List>
        </Box>
      </Drawer>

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
          <ChevronRight sx={{ color: '#333' }} />
        ) : (
          <ChevronLeft sx={{ color: '#333' }} />
        )}
      </IconButton>
    </>
  );
};

export default ExpandableRightSidebarnew;
