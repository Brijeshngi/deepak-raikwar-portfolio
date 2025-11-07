import React from "react";
import { Box, Typography, Chip, Stack } from "@mui/material";

const awards = [
  "Best Paper Award (2024)",
  "Early Career Research Grant",
  "Outstanding Reviewer — Catalysis Today",
];

export default function AwardsSection() {
  return (
    <Box id="awards" sx={{ mt: 5 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        Awards
      </Typography>
      <Stack direction="row" spacing={1.5} useFlexGap flexWrap="wrap">
        {awards.map((a) => (
          <Chip key={a} label={a} sx={{ bgcolor: "#EAF3FF" }} />
        ))}
      </Stack>
    </Box>
  );
}
