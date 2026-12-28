import { Container, Typography, Button } from '@mui/material'
import { Link } from 'react-router'

export default function NotFound() {
  return (
    <>
      <title>404 - מדריך טיולים</title>

      <Container sx={{ textAlign: 'center', mt: 8 }}>
        <Typography variant="h3" gutterBottom>
          404
        </Typography>

        <Typography variant="h5" gutterBottom>
          העמוד לא נמצא
        </Typography>

        <Button
          variant="contained"
          component={Link}
          to="/sites"
          sx={{ mt: 2 }}
        >
          חזרה לרשימת האתרים
        </Button>
      </Container>
    </>
  )
}