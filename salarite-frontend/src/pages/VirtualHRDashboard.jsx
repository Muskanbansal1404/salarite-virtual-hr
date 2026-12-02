import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Select,
  MenuItem,
  Box,
} from "@mui/material";

import { useEffect, useState } from "react";

import API from "../api/api";

export default function VirtualHRDashboard() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const updateStatus = async (id, status) => {
    await API.put(`/tasks/${id}`, {
      status,
    });

    loadTasks();
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete task?")) return;

    await API.delete(`/tasks/${id}`);

    loadTasks();
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Virtual HR Dashboard
      </Typography>

      {tasks.map((task) => (
        <Card sx={{ mb: 2 }} key={task.id}>
          <CardContent>
            <Typography variant="h6">{task.title}</Typography>

            <Typography>Candidate: {task.candidate_name}</Typography>

            <Box mt={2}>
              <Select
                value={task.status}
                fullWidth
                onChange={(e) => updateStatus(task.id, e.target.value)}
              >
                <MenuItem value="Assigned">Assigned</MenuItem>

                <MenuItem value="In Progress">In Progress</MenuItem>

                <MenuItem value="Interview Scheduled">
                  Interview Scheduled
                </MenuItem>

                <MenuItem value="Completed">Completed</MenuItem>
              </Select>
            </Box>

            <Box mt={2}>
              <IconButton color="error" onClick={() => deleteTask(task.id)}>
                <DeleteIcon />
              </IconButton>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
