import React, { useState } from 'react';
import { Button, Menu, MenuItem, Box, Typography, Divider } from '@mui/material';

const NotificationsButton = ({
  totalCount = 0,
  requestCount = 0,
  approvalCount = 0,
  onRequestClick,
  onApprovalClick,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget); // anchor to the button itself
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const MenuBadge = ({ count }) => (
    <Box
      sx={{
        minWidth: 18,
        height: 18,
        borderRadius: '50%',
        bgcolor: 'red',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        fontWeight: 'bold',
        ml: '5px',
        userSelect: 'none',
      }}
    >
      {count}
    </Box>
  );

  return (
    <>
      <Button
        onClick={handleClick}
        sx={{
          position: 'relative',
          textTransform: 'none',
          fontWeight: 500,
          color: 'red',
          textDecoration: 'underline',
          background: 'none',
          boxShadow: 'none',
          pr: 3.5,
          pl: 0, // no left padding so text starts at left edge
          '&:hover': {
            background: 'none',
            textDecoration: 'underline',
          },
          cursor: 'pointer',
          minWidth: 'auto',
        }}
      >
        Notifications
        {totalCount > 0 && (
          <Box
            component="span"
            sx={{
              position: 'absolute',
              top: 4,
              right: 10,
              bgcolor: 'red',
              color: 'white',
              borderRadius: '50%',
              width: 18,
              height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              fontWeight: 'bold',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            {totalCount}
          </Box>
        )}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        // PaperProps={{
        //   sx: {
        //     border: '1px solid red',
        //     mt: '4px',    // small vertical gap below button
        //     ml: '-8px',   // shift menu left to align with text start
        //     minWidth: 'auto',
        //     padding: 0,
        //   },
        // }}

        slotProps={{
          paper: {
            sx: {
              border: '1px solid red',
              mt: '4px',
              ml: '-8px',
              minWidth: 'auto',
              padding: 0,
            },
          },
        }}
      >
        <MenuItem
          onClick={() => {
            handleClose();
            onRequestClick && onRequestClick();
          }}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            px: 1,
            pr: 2,
            py: 0,
            width: 'fit-content',
            minWidth: 'unset',
            fontSize: '13px',
            fontWeight: 400,
          }}
        >
          <Typography sx={{ fontSize: '13px', fontWeight: 400 }}>
            My Request
          </Typography>
          {requestCount > 0 && <MenuBadge count={requestCount} />}
        </MenuItem>

        <Divider sx={{ borderColor: 'red', m: 0 }} />

        <MenuItem
          onClick={() => {
            handleClose();
            onApprovalClick && onApprovalClick();
          }}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            px: 1,
            pr: 2,
            py: 0,
            width: 'fit-content',
            minWidth: 'unset',
            fontSize: '13px',
            fontWeight: 400,
          }}
        >
          <Typography sx={{ fontSize: '13px', fontWeight: 400 }}>
            My Approval
          </Typography>
          {approvalCount > 0 && <MenuBadge count={approvalCount} />}
        </MenuItem>
      </Menu>
    </>
  );
};

export default NotificationsButton;
