import React from "react";
import {
  Box,
  Grid,
  Typography,
  Chip,
  Stack,
  Button,
  Avatar,
  Paper,
} from "@mui/material";
import { Link as ScrollLink } from "react-scroll";
import InsightsIcon from "@mui/icons-material/Insights";
import ScienceIcon from "@mui/icons-material/Science";

export default function HeroSection() {
  return (
    <Paper
      elevation={3}
      sx={{
        p: { xs: 3, md: 5 },
        mt: 3,
        borderRadius: 4,
        overflow: "hidden",
        background:
          "linear-gradient(135deg,#1E4C9A 0%,#0AA1DD 60%,#7BC9FF 100%)",
        color: "#fff",
      }}
    >
      <Grid container spacing={3} alignItems="center">
        <Grid item xs={12} md={8}>
          <Typography variant="h3" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
            Dr. Deepak Raikwar — Sustainable Catalysis & Biorefinery
          </Typography>
          <Typography sx={{ mt: 2, opacity: 0.95, maxWidth: 740 }}>
            Researcher advancing catalytic routes for sustainable aviation
            fuels, biomass valorization, and green process intensification.
          </Typography>

          <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
            {["Catalysis", "Biorefinery", "SAF"].map((k) => (
              <Chip
                key={k}
                label={k}
                sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "#fff" }}
              />
            ))}
          </Stack>

          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <ScrollLink to="publications" smooth offset={-90} duration={600}>
              <Button
                variant="contained"
                color="inherit"
                sx={{ color: "#0E1B2A" }}
              >
                View Publications
              </Button>
            </ScrollLink>
            <Button
              variant="outlined"
              color="inherit"
              href="https://scholar.google.be/citations?user=Yhw70PgAAAAJ"
            >
              Google Scholar
            </Button>
          </Stack>
        </Grid>

        <Grid item xs={12} md={4}>
          <Stack spacing={2}>
            <Paper
              sx={{
                p: 1.5,
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "rgba(255,255,255,0.25)",
                color: "#0E1B2A",
              }}
            >
              <Avatar
                src="https://avatar.iran.liara.run/public/job/doctor/male"
                sx={{ width: 56, height: 56 }}
              />
              <Box>
                <Typography sx={{ fontWeight: 700, color: "#0E1B2A" }}>
                  Dr. Deepak Raikwar
                </Typography>
                <Typography sx={{ fontSize: 13, color: "rgba(14,27,42,0.8)" }}>
                  Catalysis | Biorefinery | SAF
                </Typography>
              </Box>
            </Paper>

            <Paper
              sx={{
                p: 2,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 2,
                bgcolor: "rgba(255,255,255,0.25)",
                color: "#0E1B2A",
              }}
            >
              <Stat title="Publications" value="45+" icon={<InsightsIcon />} />
              <Stat
                title="Primary Focus"
                value="Catalysis"
                icon={<ScienceIcon />}
              />
              <Stat
                title="Active Collaborations"
                value="12"
                icon={<ScienceIcon />}
              />
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Paper>
  );
}

function Stat({ title, value, icon }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box>{icon}</Box>
      <Box>
        <Typography sx={{ fontSize: 12, opacity: 0.8 }}>{title}</Typography>
        <Typography sx={{ fontWeight: 800 }}>{value}</Typography>
      </Box>
    </Box>
  );
}
