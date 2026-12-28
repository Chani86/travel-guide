import { useEffect, useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router'
import axios from 'axios'
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  CircularProgress,
  Alert,
  TextField,
  Button,
} from '@mui/material'

export default function Sites() {
  const [sites, setSites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const q = searchParams.get('q') ?? ''

  useEffect(() => {
    axios
      .get('https://adi-teacher-api.onrender.com/sites')
      .then((response) => {
        setSites(response.data)
      })
      .catch(() => {
        setError(true)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const filteredSites = sites.filter((site) =>
    site.name.toLowerCase().includes(q.toLowerCase())
  )

  function handleSearch(event) {
    const value = event.target.value

    if (value) {
      setSearchParams({ q: value }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }

  function goToRandomSite() {
    if (sites.length === 0) return

    const randomIndex = Math.floor(Math.random() * sites.length)
    const randomSite = sites[randomIndex]

    navigate(`/sites/${randomSite.id}`)
  }

  if (loading) {
    return <CircularProgress />
  }

  if (error) {
    return <Alert severity="error">הטעינה נכשלה</Alert>
  }

  return (
    <>
      <title>רשימת אתרי טיולים</title>

      <Container>
        <Typography variant="h4" sx={{ my: 3 }}>
          אתרי טיולים
        </Typography>

        <Button
          variant="contained"
          onClick={goToRandomSite}
          sx={{ mb: 3 }}
        >
          אתר אקראי
        </Button>

        <TextField
          fullWidth
          label="חיפוש אתר לפי שם"
          value={q}
          onChange={handleSearch}
          sx={{ mb: 3 }}
        />

        {filteredSites.length === 0 ? (
          <Alert severity="info">לא נמצאו אתרים</Alert>
        ) : (
          <List>
            {filteredSites.map((site) => (
              <ListItem key={site.id} disablePadding>
                <ListItemButton component={Link} to={`/sites/${site.id}`}>
                  <ListItemText
                    primary={site.name}
                    secondary={site.area}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </Container>
    </>
  )
}