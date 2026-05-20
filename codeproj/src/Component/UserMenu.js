// UserMenu.jsx
import React, { useState } from 'react';
import {
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Tooltip,
  Box,
} from '@mui/material';

const UserMenu = ({ onLogout, onHelp }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  return (
    <Box>
      <Tooltip title="Open settings">
        <IconButton onClick={handleOpenMenu} size="small" sx={{ p: 0 }}>
          <Avatar sx={{ bgcolor: '#1976d2' }}>U</Avatar>
          {/* You can replace with <Avatar src="/user.png" /> for an image */}
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            mt: 1,
            borderRadius: 2,
            minWidth: 140,
          },
        }}
      >
        <MenuItem onClick={() => { onHelp?.(); handleCloseMenu(); }}>
          Help
        </MenuItem>
        <MenuItem onClick={() => { onLogout?.(); handleCloseMenu(); }}>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default UserMenu;
