import React from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Stack,
} from "@mui/material";

export default function ContactSection() {
  return (
    <Box id="contact" sx={{ mt: 5 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        Contact
      </Typography>
      <Paper sx={{ p: 3, borderRadius: 4 }}>
        <Typography variant="body2" color="text.secondary">
          deepak@example.com
        </Typography>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Your Name" />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Email Address" />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Message..." multiline rows={5} />
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1.5} sx={{ mt: 2 }} flexWrap="wrap">
          <Button variant="contained">Send Message</Button>
          <Button variant="outlined">Privacy</Button>
        </Stack>
      </Paper>
    </Box>
  );
}
