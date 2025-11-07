import React from "react";
import { Box, Container, Grid, Typography, Link, Stack } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ mt: 8, py: 4, bgcolor: "#EAF3FF" }}>
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Typography fontWeight={700} mb={1}>
              Contact
            </Typography>
            <Typography variant="body2">deepak@example.com</Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography fontWeight={700} mb={1}>
              Profiles
            </Typography>
            <Stack spacing={0.5}>
              <Link
                href="https://scholar.google.be/citations?user=Yhw70PgAAAAJ"
                target="_blank"
              >
                Google Scholar
              </Link>
              <Link
                href="https://orcid.org/0000-0001-5879-1675"
                target="_blank"
              >
                ORCID
              </Link>
            </Stack>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography fontWeight={700} mb={1}>
              Quick Links
            </Typography>
            <Stack spacing={0.5}>
              <Link href="#publications">Publications</Link>
              <Link href="#awards">Awards</Link>
            </Stack>
          </Grid>
        </Grid>
        <Typography
          variant="caption"
          display="block"
          sx={{ mt: 2, color: "text.secondary" }}
        >
          © 2025 Deepak Raikwar
        </Typography>
      </Container>
    </Box>
  );
}
