import React, { useState } from "react";
import "./home.css";
import {
  Stack,
  Typography,
  Button,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
import mainLogo from "../img/button.jpg";
import { motion } from "framer-motion";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const isLoggedIn = JSON.parse(window.localStorage.getItem("user"));

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    window.location.href = `/LostItems?query=${encodeURIComponent(searchQuery)}`;
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleButtonClickLost = () => {
    window.location.href = isLoggedIn ? "/lostItems" : "/log-in";
  };

  const handleButtonClickFound = () => {
    window.location.href = isLoggedIn ? "/foundItems" : "/log-in";
  };

  return (
    <Stack className="home-container">
      {/* HERO SECTION */}
      <Stack className="hero-section">

        {/* CONTENT LEFT SIDE */}
        <Stack className="hero-content full-width-content">
          <Typography className="hero-title">
            Lost something? <br /> Let’s help you <br /> find it.
          </Typography>

          <Typography className="hero-subtitle">
            We know how hard it is to lose your item, that's why we want to help you get it back.
          </Typography>

          {/* SEARCH BAR */}
          <motion.div
            className="search-wrapper"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <TextField
              variant="outlined"
              placeholder="Search for lost items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-field"
              fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleSearch}>
                      <SearchIcon color="primary" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </motion.div>
        </Stack>

         {false && (
        <Stack className="hero-image-container">
         <img
         src="https://cdn.pixabay.com/photo/2017/06/28/21/06/laptop-2452176_1280.png"
         alt="Campus Lost and Found illustration"
         className="hero-image"
         />
         </Stack>
)}


      </Stack> */

      {/* ABOUT SECTION */}
      <Stack className="about-section">
        <Stack className="about-content">
          <Typography className="about-title">About Us</Typography>

          <Typography className="about-text">
            The Campus Lost & Found Portal is a secure and organized platform that helps 
            students and staff report, search, and recover lost belongings within the campus.
            Our mission is to make finding and returning items simple, efficient, and reliable.
          </Typography>

          {/* BUTTONS */}
          <Stack className="button-row" direction="row" spacing={3}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button onClick={handleButtonClickLost} className="action-btn">
                <img src={mainLogo} alt="Lost item button" className="button-image" />
                Lost Item
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button onClick={handleButtonClickFound} className="action-btn">
                <img src={mainLogo} alt="Found item button" className="button-image" />
                Found Item
              </Button>
            </motion.div>
          </Stack>
        </Stack>

        <Stack className="about-image" />
      </Stack>
    </Stack>
  );
};

export default Home;
