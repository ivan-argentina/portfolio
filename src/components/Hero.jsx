import { Box, Button, Container, Typography } from "@mui/material";

export default function Hero() {
  return (
    <Box
      sx={{
        background: "linear-gradient(90deg,#2563eb,#60a5fa)",
        color: "white",
        py: 12,
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h3">Hola, soy Ivan Genari</Typography>
        <Typography
          variant="h5"
          gutterBottom
        >
          Full Stack Developer
        </Typography>
        <Typography sx={{ mb: 4 }}>
          Construyo aplicaciones web interactivas con React y APIs.
        </Typography>

        <Button
          variant="contained"
          sx={{ mr: 2 }}
          href="#projects"
        >
          Ver Proyectos
        </Button>
        <Button
          variant="outlined"
          sx={{ color: "white", borderColor: "white" }}
          href="#contact"
        >
          Contacto
        </Button>
      </Container>
    </Box>
  );
}
