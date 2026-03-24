import { Container, Typography } from "@mui/material";

export default function Contact() {
  return (
    <Container
      id="contact"
      sx={{ py: 10 }}
    >
      <Typography
        variant="h4"
        gutterBottom
      >
        Contacto
      </Typography>
      <Typography>Email: sistemaamedida19@gmail.com</Typography>
      <Typography>GitHub: github.com/ivan-argentina</Typography>
    </Container>
  );
}
