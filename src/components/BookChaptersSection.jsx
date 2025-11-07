import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import SectionCard from "./SectionCard";

const chapters = [
  {
    title: "Advances in Catalytic Biorefinery",
    where: "In: Green Chemistry Series, 2023",
  },
  {
    title: "Process Intensification for Biomass Upgrading",
    where: "In: Energy Engineering Handbook, 2022",
  },
  {
    title: "SAF Production Pathways",
    where: "In: Aviation Sustainability Compendium, 2021",
  },
];

export default function BookChaptersSection() {
  return (
    <Box id="book" sx={{ mt: 5 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        Book Chapters
      </Typography>
      <Grid container spacing={2.5}>
        {chapters.map((c, i) => (
          <Grid item xs={12} md={4} key={i}>
            <SectionCard>
              <Typography fontWeight={600}>{c.title}</Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {c.where}
              </Typography>
            </SectionCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
