import { Card, CardContent, Typography, Box } from "@mui/material";

import StatusChip from "./StatusChip";

export default function TaskCard({ task }) {
  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight="bold">
          {task.title}
        </Typography>

        <Typography mt={1}>👤 Candidate: {task.candidate_name}</Typography>

        <Typography>🚩 Priority: {task.priority}</Typography>

        <Box mt={2}>
          <StatusChip status={task.status} />
        </Box>
      </CardContent>
    </Card>
  );
}
