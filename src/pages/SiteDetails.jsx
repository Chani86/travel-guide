import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import axios from 'axios'
import {
  Container,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Chip,
  Card,
  CardContent,
} from '@mui/material'

export default function SiteDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [site, setSite] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    setSite(null)
    setNotFound(false)
    setError(false)

    axios
      .get(`https://adi-teacher-api.onrender.com/sites/${id}`)
      .then((response) => {
        setSite(response.data)
      })
      .catch((err) => {
        if (err.response?.status === 404) {
          setNotFound(true)
        } else {
          setError(true)
        }
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <>
        <title>טוען... - מדריך טיולים</title>
        <Container sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
          <CircularProgress />
          <Typography>טוען...</Typography>
        </Container>
      </>
    )
  }

  if (notFound) {
    return (
      <>
        <title>האתר לא נמצא - מדריך טיולים</title>
        <Container sx={{ mt: 4 }}>
          <Alert severity="warning" sx={{ mb: 2 }}>
            האתר לא נמצא
          </Alert>
          <Button component={Link} to="/sites" variant="contained">
            חזרה לרשימת האתרים
          </Button>
        </Container>
      </>
    )
  }

  if (error) {
    return (
      <>
        <title>שגיאה בטעינת האתר - מדריך טיולים</title>
        <Container sx={{ mt: 4 }}>
          <Alert severity="error">הטעינה נכשלה</Alert>
        </Container>
      </>
    )
  }

  if (!site) return null

  return (
    <>
      <title>{site.name} - מדריך טיולים</title>

      <Container sx={{ mt: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              {site.name}
            </Typography>

            <Chip label={site.area} color="primary" sx={{ mb: 2 }} />

            <Typography variant="body1" sx={{ mb: 3 }}>
              {site.description}
            </Typography>

            <Button variant="contained" onClick={() => navigate(-1)}>
              חזרה
            </Button>
          </CardContent>
        </Card>
      </Container>
    </>
  )
}