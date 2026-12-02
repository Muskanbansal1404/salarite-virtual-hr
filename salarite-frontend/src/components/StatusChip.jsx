import { Chip } from "@mui/material";

export default function StatusChip({ status }) {
  const colorMap = {
    Assigned: "default",
    "In Progress": "warning",
    "Interview Scheduled": "info",
    Completed: "success",
  };

  return (
    <Chip
      label={status}
      color={colorMap[status] || "default"}
    />
  );
}