import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar
      position="static"
      sx={{
        background: "linear-gradient(90deg,#1976d2,#0d47a1)",
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Salarite Virtual HR Dashboard
        </Typography>

        <Button color="inherit" component={Link} to="/">
          Employer
        </Button>

        <Button color="inherit" component={Link} to="/virtualhr">
          Virtual HR
        </Button>

        <Button color="inherit" component={Link} to="/schedule">
          Schedule
        </Button>
      </Toolbar>
    </AppBar>
  );
}
