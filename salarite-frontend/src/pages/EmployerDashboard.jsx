import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
  Select,
  MenuItem,
} from "@mui/material";
import { useEffect, useState } from "react";
import API from "../api/api";
import TaskCard from "../components/TaskCard";

export default function EmployerDashboard() {
  const [tasks, setTasks] = useState([]);

  const [task, setTask] = useState({
    title: "",
    candidate_name: "",
    priority: "",
  });

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();

    const interval = setInterval(loadTasks, 5000);

    return () => clearInterval(interval);
  }, []);

  const createTask = async () => {
    if (
      !task.title.trim() ||
      !task.candidate_name.trim() ||
      !task.priority.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    await API.post("/tasks", {
      ...task,
      status: "Assigned",
    });

    setTask({
      title: "",
      candidate_name: "",
      priority: "",
    });

    loadTasks();
  };

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((t) => t.status === "Completed").length;

  const scheduledTasks = tasks.filter(
    (t) => t.status === "Interview Scheduled",
  ).length;

  const assignedTasks = tasks.filter((t) => t.status === "Assigned").length;

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Employer Dashboard
      </Typography>

      <Typography variant="body1" color="text.secondary" mb={4}>
        Monitor HR tasks and interview scheduling in real time
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
          gap: 3,
          mb: 4,
        }}
      >
        <Card
          sx={{
            borderRadius: 3,
            background: "#1976d2",
            color: "white",
          }}
        >
          <CardContent>
            <Typography variant="h6">Total Tasks</Typography>

            <Typography variant="h3" fontWeight="bold">
              {totalTasks}
            </Typography>
          </CardContent>
        </Card>

        <Card
          sx={{
            borderRadius: 3,
            background: "#ed6c02",
            color: "white",
          }}
        >
          <CardContent>
            <Typography variant="h6">Assigned</Typography>

            <Typography variant="h3" fontWeight="bold">
              {assignedTasks}
            </Typography>
          </CardContent>
        </Card>

        <Card
          sx={{
            borderRadius: 3,
            background: "#0288d1",
            color: "white",
          }}
        >
          <CardContent>
            <Typography variant="h6">Scheduled</Typography>

            <Typography variant="h3" fontWeight="bold">
              {scheduledTasks}
            </Typography>
          </CardContent>
        </Card>

        <Card
          sx={{
            borderRadius: 3,
            background: "#2e7d32",
            color: "white",
          }}
        >
          <CardContent>
            <Typography variant="h6">Completed</Typography>

            <Typography variant="h3" fontWeight="bold">
              {completedTasks}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Card sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={2} mb={3}>
          <Grid item xs={12}>
            <TextField
              label="Task Title"
              fullWidth
              value={task.title}
              onChange={(e) =>
                setTask({
                  ...task,
                  title: e.target.value,
                })
              }
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Candidate Name"
              fullWidth
              value={task.candidate_name}
              onChange={(e) =>
                setTask({
                  ...task,
                  candidate_name: e.target.value,
                })
              }
            />
          </Grid>

          <Grid item xs={12}>
            <Select
              fullWidth
              value={task.priority}
              displayEmpty
              onChange={(e) =>
                setTask({
                  ...task,
                  priority: e.target.value,
                })
              }
            >
              <MenuItem value="">Select Priority</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
            </Select>
          </Grid>

          <Grid item xs={12}>
            <Button variant="contained" onClick={createTask}>
              Assign Task
            </Button>
          </Grid>
        </Grid>
      </Card>

      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} />
      ))}
    </Container>
  );
}
