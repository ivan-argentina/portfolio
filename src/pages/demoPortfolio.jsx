import {
  CardContent,
  Button,
  Typography,
  CardMedia,
  Card,
  CardActions,
  Chip,
  Box,
  Grid,
} from "@mui/material";

export default function demoPortfolio() {
  return (
    <Grid
      container
      spacing={3}
    >
      <Grid
        item
        xs={12}
        me={4}
      >
        <CardMedia
          component="img"
          height="180"
          image="/images/firebase.png"
          alt="Planear Ruta"
        />
        <CardContent>
          <Typography variant="h6">Administrar Gastos</Typography>
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Aplicacion para administración de Gastos
          </Typography>
          <Box mt={1}>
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
        </CardContent>
        <CardActions>
          <Button
            size="small"
            href="https://vercel.com/new/ivans-projects-d45ba08b/success?developer-id=&external-id=&redirect-url=&branch=main&deploymentUrl=gastos-firebase-mn6f-b21rydtnm-ivans-projects-d45ba08b.vercel.app&projectName=gastos-firebase-mn6f&s=https%3A%2F%2Fgithub.com%2Fivan-argentina%2Fgastos-firebase&gitOrgLimit=&hasTrialAvailable=1&totalProjects=1&flow-id=x4oyv2L9lelqQiroHM2QT"
            target="'_blank"
          >
            Demo
          </Button>
        </CardActions>
      </Grid>

      <Grid
        item
        xs={12}
        me={4}
      >
        <CardMedia
          component="img"
          height="180"
          image="/images/viewmap.png"
          alt="Planear Ruta"
        />
        <CardContent>
          <Typography variant="h6">Medir Distancias</Typography>
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Aplicacion para medir distancias
          </Typography>
          <Box mt={1}>
            <Chip
              label="React"
              size="small"
            />
            <Chip
              label="Mapview"
              size="small"
              sx={{ ml: 1 }}
            />
            <Chip
              label="Material Ui"
              size="small"
              sx={{ ml: 1 }}
            />
          </Box>
        </CardContent>
        <CardActions>
          <Button
            size="small"
            href="https://viewmap-five.vercel.app/"
            target="'_blank"
          >
            Demo
          </Button>
        </CardActions>
      </Grid>
    </Grid>
  );
}
