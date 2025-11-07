import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import ScienceIcon from "@mui/icons-material/Science";
import FactoryIcon from "@mui/icons-material/Factory";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import SectionCard from "./SectionCard";

const items = [
  {
    icon: <ScienceIcon />,
    title: "Heterogeneous Catalysis",
    desc: "Designing selective catalysts for biomass-derived intermediates.",
  },
  {
    icon: <FactoryIcon />,
    title: "Biorefinery Pathways",
    desc: "Upgrading lignocellulosic feedstocks into high-value fuels and chemicals.",
  },
  {
    icon: <LocalFireDepartmentIcon />,
    title: "Sustainable Aviation Fuels",
    desc: "Catalytic conversion routes to SAF with reduced lifecycle emissions.",
  },
];

export default function ResearchSection() {
  return (
    <Box id="research" sx={{ mt: 4 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        Research Interests
      </Typography>
      <Grid container spacing={2.5}>
        {items.map((it, i) => (
          <Grid key={i} item xs={12} md={4}>
            <SectionCard
              sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  bgcolor: "#E7F2FF",
                  color: "primary.main",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                {it.icon}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700}>{it.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {it.desc}
                </Typography>
              </Box>
              <ChevronRightRoundedIcon sx={{ color: "text.disabled" }} />
            </SectionCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
