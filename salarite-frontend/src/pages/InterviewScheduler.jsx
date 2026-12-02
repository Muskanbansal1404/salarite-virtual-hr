import {
  Container,
  Typography,
  Button,
  Box,
  Select,
  MenuItem,
  TextField,
} from "@mui/material";

import { useEffect, useState } from "react";
import API from "../api/api";

export default function InterviewScheduler() {
  const [tasks, setTasks] = useState([]);

  const [form, setForm] = useState({
    task_id: "",
    mode: "Video",
    interview_date: "",
    interview_time: "",
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const scheduleInterview = async () => {
    if (
      !form.task_id ||
      !form.interview_date ||
      !form.interview_time
    ) {
      alert("All fields are required");
      return;
    }

    await API.post("/interviews", form);

    alert("Interview Scheduled Successfully!");

    setForm({
      task_id: "",
      mode: "Video",
      interview_date: "",
      interview_time: "",
    });
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Interview Scheduler
      </Typography>

      <Box
        display="flex"
        flexDirection="column"
        gap={3}
        maxWidth={500}
      >

        {/* Task Dropdown */}
        <Select
          value={form.task_id}
          displayEmpty
          onChange={(e) =>
            setForm({
              ...form,
              task_id: e.target.value,
            })
          }
        >
          <MenuItem value="">
            Select Task
          </MenuItem>

          {tasks.map((task) => (
            <MenuItem key={task.id} value={task.id}>
              {task.title} - {task.candidate_name}
            </MenuItem>
          ))}
        </Select>

        {/* Interview Mode */}
        <Select
          value={form.mode}
          onChange={(e) =>
            setForm({
              ...form,
              mode: e.target.value,
            })
          }
        >
          <MenuItem value="Voice">
            Voice Call
          </MenuItem>

          <MenuItem value="Video">
            Video Call
          </MenuItem>

          <MenuItem value="Chat">
            Chat
          </MenuItem>
        </Select>

        {/* Date */}
        <TextField
          type="date"
          value={form.interview_date}
          onChange={(e) =>
            setForm({
              ...form,
              interview_date: e.target.value,
            })
          }
        />

        {/* Time */}
        <TextField
          type="time"
          value={form.interview_time}
          onChange={(e) =>
            setForm({
              ...form,
              interview_time: e.target.value,
            })
          }
        />

        <Button
          variant="contained"
          onClick={scheduleInterview}
        >
          Schedule Interview
        </Button>
      </Box>
    </Container>
  );
}