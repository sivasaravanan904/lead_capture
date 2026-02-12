import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  Typography, TextField, Table, TableHead,
  TableRow, TableCell, TableBody, Paper, Button, Stack
} from "@mui/material";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function LeadList() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/leads")  //url
      .then(res => setLeads(res.data));
  }, []);

  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  const sourceCount = {};
  leads.forEach(l => {
    sourceCount[l.source] = (sourceCount[l.source] || 0) + 1;
  });

  const chartData = Object.keys(sourceCount).map(k => ({
    name: k,
    value: sourceCount[k],
  }));

  const COLORS = ["#31ae14", "#06b6d4", "#22c55e", "#f59e0b"];

  return (
    <>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Leads Dashboard</Typography>
        <Button variant="contained" onClick={() => navigate("/")}>
          + Add New Lead
        </Button>
      </Stack>

      <TextField
        label="Search Leads"
        fullWidth
        sx={{ mb: 2 }}
        onChange={e => setSearch(e.target.value)}
      />

      <Paper sx={{ p: 2 }}>
        <Table>
          <TableHead sx={(theme) => ({
            backgroundColor: theme.palette.action.hover
          })}>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Source</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filtered.map(l => (
              <TableRow key={l.id} hover>
                <TableCell>
                  <Link to={`/leads/${l.id}`}>{l.name}</Link>
                </TableCell>
                <TableCell>{l.email}</TableCell>
                <TableCell>{l.source}</TableCell>
                <TableCell>{new Date(l.created_at).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Typography variant="h5" mt={5} align="center">
        Leads per Source
      </Typography>

      <PieChart width={420} height={300}>
        <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={110}>
          {chartData.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </>
  );
}
