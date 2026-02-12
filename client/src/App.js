import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { useMemo, useState } from "react";
import { getTheme } from "./theme";

import LeadForm from "./pages/LeadForm";
import LeadList from "./pages/LeadList";
import LeadDetail from "./pages/LeadDetail";
import Layout from "./components/Layout";

function App() {
  const [mode, setMode] = useState("light");
  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleMode = () =>
    setMode((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeProvider theme={theme}>
      {/* dark mode func */}
      <CssBaseline /> 
      <BrowserRouter>
        <Layout toggleMode={toggleMode}>
          <Routes>
            <Route path="/" element={<LeadForm />} />
            <Route path="/leads" element={<LeadList />} />
            <Route path="/leads/:id" element={<LeadDetail />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;