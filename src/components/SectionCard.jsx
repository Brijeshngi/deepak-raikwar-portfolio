import React from "react";
import { Paper } from "@mui/material";

export default function SectionCard({ children, sx, ...props }) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: { xs: 2.5, md: 3 },
        borderRadius: 4,
        bgcolor: "rgba(255,255,255,0.95)",
        ...sx,
      }}
      {...props}
    >
      {children}
    </Paper>
  );
}
