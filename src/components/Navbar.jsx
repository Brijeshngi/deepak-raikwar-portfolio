import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
  Paper,
  Box,
  IconButton,
  Container,
} from "@mui/material";
import { Link } from "react-scroll";
import MenuIcon from "@mui/icons-material/Menu";

const items = [
  "Research",
  "Experience",
  "Education",
  "Publications",
  "Awards",
  "Contact",
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <Paper
      elevation={0}
      sx={{ position: "sticky", top: 0, zIndex: 1100, bgcolor: "transparent" }}
    >
      <AppBar
        color="inherit"
        position="sticky"
        elevation={2}
        sx={{
          bgcolor: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
          borderRadius: 0, // full-width, no rounded container
        }}
      >
        {/* Left-aligned content inside a Container */}
        <Container maxWidth="lg" disableGutters>
          <Toolbar
            sx={{
              justifyContent: "space-between",
              gap: 2,
              px: { xs: 1.5, md: 0 },
            }}
          >
            <Typography variant="h6" fontWeight={800} color="primary">
              DR. Deepak Raikwar
            </Typography>

            {/* desktop nav (left aligned by being inside Container) */}
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {items.map((label) => (
                <Link
                  key={label}
                  to={label.toLowerCase()}
                  smooth
                  offset={-90}
                  duration={600}
                >
                  <Button size="medium" color="primary">
                    {label}
                  </Button>
                </Link>
              ))}
            </Stack>

            {/* mobile trigger */}
            <IconButton
              onClick={() => setOpen((s) => !s)}
              sx={{ display: { xs: "inline-flex", md: "none" } }}
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>

          {/* mobile sheet */}
          {open && (
            <Box
              sx={{ display: { xs: "block", md: "none" }, px: 1.5, pb: 1.5 }}
            >
              <Stack spacing={1}>
                {items.map((label) => (
                  <Link
                    key={label}
                    to={label.toLowerCase()}
                    smooth
                    offset={-90}
                    duration={600}
                    onClick={() => setOpen(false)}
                  >
                    <Button fullWidth color="primary" variant="text">
                      {label}
                    </Button>
                  </Link>
                ))}
              </Stack>
            </Box>
          )}
        </Container>
      </AppBar>
    </Paper>
  );
}
