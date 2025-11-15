import React, { useState } from 'react';
import { setConstraint } from "../constraints";
import { BsFillCaretDownFill } from 'react-icons/bs';
import {
  Button,
  Menu,
  MenuItem,
  Stack,
  Typography,
  IconButton,
  Drawer,
  Divider
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material';

import logo from "../assets/logo-portal.svg";

function Navbar() {
  const navigate = useNavigate();
  const token = window.localStorage.getItem("token");
  const isLoggedIn = !!token;

  const [anchorEl, setAnchorEl] = useState(null);
  const [openSidebar, setOpenSidebar] = useState(false);
  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const toggleSidebar = (open) => () => setOpenSidebar(open);

  const buttonStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'none',
    color: 'black',
    '&:hover': { color: 'primary.main', backgroundColor: 'transparent' },
    '&:focus': { color: 'primary.main', backgroundColor: 'transparent' },
  };

  const signout = () => {
    setConstraint(false);
    localStorage.clear();
    window.location.href = "/log-in";
  };

  const handleProtectedNavigation = (path) => {
    if (isLoggedIn) {
      navigate(path);
    } else {
      navigate("/log-in");
    }
  };

  return (
    <>
      {/* ✅ Top Navbar */}
      <Stack
        width="100%"
        height="80px"
        maxWidth="1440px"
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        px={{ xs: 2, sm: 5 }}
        sx={{
          backgroundColor: '#F6F8F8',
          position: 'sticky',
          top: 0,
          zIndex: 1000
        }}
      >
        {/* 🔹 Logo */}
        <Link to="/" style={{ textDecoration: "none" }}>
          <Stack maxWidth="160px">
            <img
              src={logo}
              alt="Logo"
              width="100%"
              style={{ cursor: "pointer" }}
            />
          </Stack>
        </Link>

        {/* 🔹 Desktop Menu */}
        <Stack
          direction="row"
          gap="38px"
          display={{ xs: 'none', md: 'flex' }}
          alignItems="center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Button component={Link} to="/" sx={buttonStyle} disableRipple>
              Home
            </Button>
          </motion.div>

          {/* Dropdown */}
          <Stack>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                id="basic-button"
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                sx={buttonStyle}
                endIcon={<BsFillCaretDownFill size="15px" />}
                disableRipple
              >
                Items Browser
              </Button>
            </motion.div>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{ 'aria-labelledby': 'basic-button' }}
            >
              <MenuItem
                onClick={() => {
                  handleClose();
                  handleProtectedNavigation("/LostItems");
                }}
              >
                Lost Items
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleClose();
                  handleProtectedNavigation("/FoundItems");
                }}
              >
                Found Items
              </MenuItem>
            </Menu>
          </Stack>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={() => handleProtectedNavigation("/postitem")}
              sx={buttonStyle}
              disableRipple
            >
              Post Item
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={() => handleProtectedNavigation("/mylistings")}
              sx={buttonStyle}
              disableRipple
            >
              My Listings
            </Button>
          </motion.div>
        </Stack>

        {/* 🔹 Desktop Auth Buttons */}
        <Stack direction="row" gap="20px" display={{ xs: 'none', md: 'flex' }}>
          {isLoggedIn ? (
            <Button
              variant="contained"
              onClick={signout}
              sx={{ textTransform: 'none', px: '30px' }}
              size="small"
              disableRipple
            >
              Logout
            </Button>
          ) : (
            <>
              <Button
                variant="contained"
                component={Link}
                to="/log-in"
                sx={{ textTransform: 'none', px: '30px' }}
                size="small"
                disableRipple
              >
                Login
              </Button>
              <Button
                variant="contained"
                component={Link}
                to="/sign-up"
                sx={{ textTransform: 'none', px: '30px' }}
                size="small"
                disableRipple
              >
                Sign Up
              </Button>
            </>
          )}
        </Stack>

        {/* 🔹 Hamburger Menu for Mobile */}
        <IconButton
          onClick={toggleSidebar(true)}
          sx={{ display: { xs: 'flex', md: 'none' } }}
        >
          <MenuIcon fontSize="large" />
        </IconButton>
      </Stack>

      {/* 🧭 Sidebar Drawer */}
      <Drawer anchor="right" open={openSidebar} onClose={toggleSidebar(false)}>
        <Stack width="250px" height="100%" sx={{ backgroundColor: '#F6F8F8' }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            p={2}
          >
            <Typography fontWeight="bold" fontSize="1.2rem">
              Menu
            </Typography>
            <IconButton onClick={toggleSidebar(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Divider />

          <Stack p={2} gap={2}>
            <Button
              component={Link}
              to="/"
              onClick={toggleSidebar(false)}
              sx={buttonStyle}
            >
              Home
            </Button>
            <Button
              onClick={() => {
                toggleSidebar(false)();
                handleProtectedNavigation("/LostItems");
              }}
              sx={buttonStyle}
            >
              Lost Items
            </Button>
            <Button
              onClick={() => {
                toggleSidebar(false)();
                handleProtectedNavigation("/FoundItems");
              }}
              sx={buttonStyle}
            >
              Found Items
            </Button>
            <Button
              onClick={() => {
                toggleSidebar(false)();
                handleProtectedNavigation("/postitem");
              }}
              sx={buttonStyle}
            >
              Post Item
            </Button>
            <Button
              onClick={() => {
                toggleSidebar(false)();
                handleProtectedNavigation("/mylistings");
              }}
              sx={buttonStyle}
            >
              My Listings
            </Button>

            <Divider sx={{ my: 2 }} />
            {isLoggedIn ? (
              <Button variant="contained" onClick={signout}>
                Logout
              </Button>
            ) : (
              <>
                <Button
                  variant="contained"
                  component={Link}
                  to="/log-in"
                  onClick={toggleSidebar(false)}
                >
                  Login
                </Button>
                <Button
                  variant="contained"
                  component={Link}
                  to="/sign-up"
                  onClick={toggleSidebar(false)}
                >
                  Sign Up
                </Button>
              </>
            )}
          </Stack>
        </Stack>
      </Drawer>
    </>
  );
}

export default Navbar;
