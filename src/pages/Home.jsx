import { Container, Typography, Button, Box } from '@mui/material'
import { Link } from 'react-router'

export default function Home() {
  return (
    <>
      <title>מדריך הטיולים שלי</title>

      <Container sx={{ textAlign: 'center', mt: 8 }}>
        <Box>
          <Typography variant="h3" gutterBottom>
            ברוכים הבאים למדריך הטיולים!
          </Typography>

          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            כאן תוכלו לגלות מקומות יפים, להכיר אתרים חדשים
            ולתכנן את הטיול הבא שלכם.
          </Typography>

          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/sites"
          >
            בואו לגלות את האתרים
          </Button>
        </Box>
      </Container>
    </>
  )
}