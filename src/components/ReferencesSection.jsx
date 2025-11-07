import React from "react";
import { Box, Typography, Grid, Avatar, Button } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import SectionCard from "./SectionCard";

const refs = [
  {
    name: "Prof. A. Kumar",
    org: "Institute of Sustainable Processes",
    email: "akumar@example.com",
    avatar: "https://i.pravatar.cc/100?img=5",
  },
  {
    name: "Dr. B. Singh",
    org: "Green Energy Lab",
    email: "bsingh@example.com",
    avatar: "https://i.pravatar.cc/100?img=15",
  },
  {
    name: "Prof. C. Verma",
    org: "National Institute of Technology",
    email: "cverma@example.com",
    avatar: "https://i.pravatar.cc/100?img=25",
  },
];

export default function ReferencesSection() {
  return (
    <Box id="references" sx={{ mt: 5 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        References
      </Typography>
      <Grid container spacing={2.5}>
        {refs.map((r, i) => (
          <Grid item xs={12} md={4} key={i}>
            <SectionCard sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar src={r.avatar} sx={{ width: 48, height: 48 }} />
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700}>{r.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {r.org}
                </Typography>
              </Box>
              <Button
                size="small"
                variant="outlined"
                startIcon={<EmailIcon />}
                href={`mailto:${r.email}`}
              >
                Email
              </Button>
            </SectionCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
