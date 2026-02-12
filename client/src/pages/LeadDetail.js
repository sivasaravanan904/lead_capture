import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Typography, Paper, Button, Stack, Grid } from "@mui/material";

export default function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/leads/${id}`)
      .then(res => setLead(res.data));
  }, [id]);

  if (!lead) return null;

  const Field = ({ label, value }) => (
    <Grid item xs={12} sm={6}>
      <Typography variant="subtitle2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="h6">{value}</Typography>
    </Grid>
  );

  return (
    <>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Lead Detail</Typography>
        <Button variant="outlined" onClick={() => navigate("/leads")}>
          Back to Dashboard
        </Button>
      </Stack>

      <Paper sx={{ p: 4 }}>
        <Grid container spacing={3}>
          <Field label="Name" value={lead.name} />
          <Field label="Email" value={lead.email} />
          <Field label="Phone" value={lead.phone} />
          <Field label="Company" value={lead.company} />
          <Field label="Source" value={lead.source} />
          <Field label="Message" value={lead.message} />
        </Grid>
      </Paper>
    </>
  );
}