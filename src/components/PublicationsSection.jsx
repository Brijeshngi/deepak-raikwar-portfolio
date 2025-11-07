import React from "react";
import { Box, Typography, Grid, Button, Stack } from "@mui/material";
import LinkIcon from "@mui/icons-material/Link";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SectionCard from "./SectionCard";

const pubs = [
  {
    title: "Upgrading Furfural to SAF-range Alkanes via Bifunctional Catalysis",
    where: "In: Green Chemistry Series, 2023",
    doi: "https://doi.org/10.1000/xyz123",
  },
  {
    title:
      "Hydrodeoxygenation Pathways of Levulinic Acid over Metal-Acid Sites",
    where: "In: Energy Engineering Handbook, 2022",
    doi: "https://doi.org/10.1000/abc456",
  },
  {
    title: "Kinetic Modeling of Biomass-derived Oxygenate Conversion",
    where: "In: Aviation Sustainability Compendium, 2021",
    doi: "https://doi.org/10.1000/def789",
  },
];

export default function PublicationsSection() {
  return (
    <Box id="publications" sx={{ mt: 5 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        Selected Publications
      </Typography>

      <Grid container spacing={2.5}>
        {pubs.map((p, i) => (
          <Grid key={i} item xs={12} md={4}>
            <SectionCard>
              <Typography fontWeight={700}>{p.title}</Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {p.where}
              </Typography>
              <Stack
                direction="row"
                spacing={1.2}
                sx={{ mt: 1.5 }}
                flexWrap="wrap"
              >
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<LinkIcon />}
                  href={p.doi}
                  target="_blank"
                >
                  Open DOI
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<ContentCopyIcon />}
                  onClick={() =>
                    navigator.clipboard.writeText(`${p.title} — ${p.doi}`)
                  }
                >
                  Copy Citation
                </Button>
              </Stack>
            </SectionCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
