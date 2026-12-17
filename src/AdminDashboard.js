import React from "react";
import "./AdminDashboard.css";
import { AppBar, Toolbar, Typography, Card, CardContent } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";

function AdminDashboard() {
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <a href="#"><DashboardIcon /> Dashboard</a>
        <a href="#"><PeopleIcon /> Users</a>
        <a href="#"><SettingsIcon /> Settings</a>
      </div>

      
      <div className="content-area">
        
        
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6">Admin Dashboard</Typography>
          </Toolbar>
        </AppBar>

        
        <div className="card-grid">
          <Card>
            <CardContent>
              <Typography variant="h5">Total Users</Typography>
              <Typography variant="h4">120</Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h5">Active Sessions</Typography>
              <Typography variant="h4">45</Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h5">New Orders</Typography>
              <Typography variant="h4">32</Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h5">Revenue</Typography>
              <Typography variant="h4">$12,500</Typography>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
