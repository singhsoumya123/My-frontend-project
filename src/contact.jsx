import { Container, Typography, Box, Paper } from "@mui/material";
import Navbar from "./Navbar";

const Contact = () => {
  return (
    <>
      <Navbar />
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #e0f7fa, #fff)",
          py: 6,
        }}
      >
        <Container maxWidth="md">
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 3,
              bgcolor: "white",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            }}
          >
            <Box mt={6} textAlign="center">
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Contact Information
              </Typography>
              <Typography>
                📍 Greater Noida Institute Of Technology, India
              </Typography>
              <Typography>📞 +91-9896886019</Typography>
              <Typography>✉️ yogeshharyana7@gmail.com</Typography>
            </Box>
          </Paper>
        </Container>
      </Box>
    </>
  );
};

export default Contact;
