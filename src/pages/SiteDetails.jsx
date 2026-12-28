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
} from '@mui/material'

export default function SiteDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [site, setSite] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(false)
    setNotFound(false)
    setSite(null)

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
    return <CircularProgress />
  }

  if (notFound) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="warning">האתר לא נמצא</Alert>
        <Button component={Link} to="/sites" sx={{ mt: 2 }}>
          חזרה לרשימת האתרים
        </Button>
      </Container>
    )
  }

  if (error) {
    return <Alert severity="error">הטעינה נכשלה</Alert>
  }

  return (
    <>
      <title>{site.name}</title>

      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          {site.name}
        </Typography>

        <Chip label={site.area} sx={{ mb: 2 }} />

        <Typography variant="body1" paragraph>
          {site.description}
        </Typography>

        <Button variant="contained" onClick={() => navigate(-1)}>
          חזרה
        </Button>
      </Container>
    </>
  )
}