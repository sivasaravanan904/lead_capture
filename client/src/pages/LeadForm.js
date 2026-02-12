import { useState } from "react";
import axios from "axios";
import {
  TextField, Button, Typography, MenuItem, Stack, Paper
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function LeadForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    company: "", message: "", source: "Website"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/leads", form);
    navigate("/leads"); 
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 600, mx: "auto" }}>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Create Lead</Typography>
        <Button onClick={() => navigate("/leads")}>Dashboard</Button>
      </Stack>

      <form onSubmit={handleSubmit}>
        <TextField label="Name" required fullWidth margin="normal"
          onChange={e => setForm({ ...form, name: e.target.value })} />

        <TextField label="Email" required fullWidth margin="normal"
          onChange={e => setForm({ ...form, email: e.target.value })} />

        <TextField label="Phone" fullWidth margin="normal"
          onChange={e => setForm({ ...form, phone: e.target.value })} />

        <TextField label="Company" fullWidth margin="normal"
          onChange={e => setForm({ ...form, company: e.target.value })} />

        <TextField label="Message" fullWidth margin="normal"
          onChange={e => setForm({ ...form, message: e.target.value })} />

        <TextField select label="Source" fullWidth margin="normal"
          onChange={e => setForm({ ...form, source: e.target.value })}>
          <MenuItem value="Website">Website</MenuItem>
          <MenuItem value="Instagram">Instagram</MenuItem>
          <MenuItem value="Referral">Referral</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </TextField>

        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Submit Lead
        </Button>
      </form>
    </Paper>
  );
}