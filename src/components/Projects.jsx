import {
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  Button,
  CardMedia,
  Chip,
  Box,
} from "@mui/material";

export default function Projects() {
  return (
    <Container
      id="projects"
      sx={{ py: 10 }}
    >
      <Typography
        variant="h4"
        gutterBottom
      >
        Proyectos
      </Typography>
      <Grid
        container
        spacing={4}
        alignItems="center"
      >
        {/* Proyecto Firebase*/}
        <Grid
          item
          xs={12}
          md={4}
        >
          <Card
            sx={{
              maxWidth: 345,
              margin: "auto",
              transition: "0.35s",
              "&:hover": { transform: "translatey(-6px", boxShadow: 6 },
            }}
          >
            <CardMedia
              component="img"
              height="180"
              image="/images/firebase.png"
              alt="Administrar Gastos"
              xs={{ objectFit: "contain", p: 2, backgroundColor: "#fafafa" }}
            />

            <CardContent>
              <Typography variant="h6">Administrar Gastos</Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                Aplicación para administración de gastos con Firebase.
              </Typography>
              <Box sx={{ p: 1 }}>
                <Chip
                  label="React"
                  size="small"
                />
                <Chip
                  label="Firebase"
                  size="small"
                  sx={{ ml: 1 }}
                />
                <Chip
                  label="Material Ui"
                  size="small"
                  sx={{ ml: 1 }}
                />
              </Box>
              <Box sx={{ p: 1 }}>
                <Button
                  size="small"
                  href="https://gastos-firebase.vercel.app"
                  target="'_blank"
                >
                  Ver Demo
                </Button>
                <Button
                  size="small"
                  href="https://github.com/ivan-argentina/gastos-firebase"
                  target="_blank"
                >
                  GitHub
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        {/* MapView*/}
        <Grid
          item
          xs={12}
          md={4}
        >
          <Card
            sx={{
              maxWidth: 345,
              margin: "auto",
              transition: "0.35s",
              "&:hover": { transform: "translatey(-6px", boxShadow: 6 },
            }}
          >
            <CardMedia
              component="img"
              height="180"
              image="/images/viewmap.png"
              alt="Administrar Gastos"
              xs={{ objectFit: "contain", p: 2, backgroundColor: "#fafafa" }}
            />

            <CardContent>
              <Typography variant="h6">Calcular Distancias</Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                Aplicación para calcular distancias o rutas.
              </Typography>
              <Box sx={{ p: 1 }}>
                <Chip
                  label="React"
                  size="small"
                />
                <Chip
                  label="MapBox"
                  size="small"
                  sx={{ ml: 1 }}
                />
                <Chip
                  label="Material Ui"
                  size="small"
                  sx={{ ml: 1 }}
                />
              </Box>
              <Box sx={{ p: 1 }}>
                <Button
                  size="small"
                  href="https://viewmap-2yo3.vercel.app/"
                  target="'_blank"
                >
                  Ver Demo
                </Button>
                <Button
                  size="small"
                  href="https://github.com/ivan-argentina/viewmap"
                  target="_blank"
                >
                  GitHub
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
