import { AppBar, Box, Toolbar, Typography, Button } from "@mui/material";

export default function NavBar() {
  return (
    <AppBar
      position="static"
      color="transparent"
      elevation={0}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography varian="h6">Ivan Genari</Typography>

        <Box>
          <Button href="#about">Sobre mi</Button>
          <Button href="#projects">Proyectos</Button>
          <Button href="#contact">Contacto</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
