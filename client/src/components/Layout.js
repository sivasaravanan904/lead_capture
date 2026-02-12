import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export default function Layout({ children, toggleMode }) {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Lead Automation Dashboard
          </Typography>
          <IconButton color="inherit" onClick={toggleMode}>
            <DarkModeIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {children}
    </>
  );
}