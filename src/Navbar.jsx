import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [anchorElUser, setAnchorElUser] = useState(null);
  const navigate = useNavigate();

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  // Improved: Handle menu clicks with navigation and logout
  const handleMenuItemClick = (option) => {
    handleCloseUserMenu();
    switch (option) {
      case "Dashboard":
        navigate("/dashboard");
        break;
      case "About Us":
        navigate("/about");
        break;
      case "Contact Us":
        navigate("/contact");
        break;
      case "Logout":
        localStorage.removeItem("user"); // clear user data
        navigate("/login");
        break;
      default:
        break;
    }
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#250c22ff" }}>
      <Toolbar>
        {/* Mobile menu icon (optional) */}
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          sx={{ mr: 2, display: { xs: "block", md: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        {/* Title */}
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: "bold", color: "#faf4f4ff" }}
        >
        The Travel Diaries - Welcome {JSON.parse(localStorage.getItem("user"))} !
        </Typography>

        {/* Desktop nav buttons */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
          <Button color="inherit" onClick={() => navigate("/dashboard")}>
            Dashboard
          </Button>
          <Button color="inherit" onClick={() => navigate("/mybooking")}>
            Bookings
          </Button>
          <Button color="inherit" onClick={() => navigate("/adminpanel")}>
            Admin Panel
          </Button>
        </Box>

        {/* User icon */}
        <IconButton
          size="large"
          edge="end"
          color="inherit"
          aria-controls={anchorElUser ? "user-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={Boolean(anchorElUser) ? "true" : undefined}
          onClick={handleOpenUserMenu}
        >
          <AccountCircle />
        </IconButton>

        {/* User menu */}
        <Menu
          id="user-menu"
          anchorEl={anchorElUser}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          keepMounted
        >
          {["Dashboard", "About Us", "Contact Us", "Logout"].map((option) => (
            <MenuItem key={option} onClick={() => handleMenuItemClick(option)}>
              {option}
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
