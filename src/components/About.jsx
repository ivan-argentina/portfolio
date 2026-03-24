import { Avatar, Grid, Typography } from "@mui/material";

export default function About() {
  return (
    <Grid
      container
      spacing={4}
    >
      <Grid
        item
        xs={12}
        md={4}
        sx={{ p: 1 }}
      >
        <Avatar
          src="/images/yo.jpeg"
          sx={{
            width: 180,
            height: 230,
            borderRadius: 4,
            objectFit: "cover",
            transition: "0.3s",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
        />
      </Grid>

      <Grid
        item
        xs={12}
        md={8}
      >
        <Typography
          variant="body1"
          sx={{ fontSize: 18, m: 6, maxWidth: 600 }}
        >
          Desarrollador Full Stack apasionado por la tecnología y la resolución
          de problemas. Me especializo en crear aplicaciones web completas,
          desde la interfaz de usuario hasta la integración con servicios y
          bases de datos.
        </Typography>
      </Grid>
    </Grid>
  );
}
