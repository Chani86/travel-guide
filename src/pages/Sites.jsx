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
  const [searchText, setSearchText] = useState(q)

  useEffect(() => {
    setSearchText(q)
  }, [q])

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
    event.preventDefault()

    const value = searchText.trim()

    if (value) {
      setSearchParams({ q: value })
    } else {
      setSearchParams({})
    }
  }

  function goToRandomSite() {
    if (sites.length === 0) return

    const randomIndex = Math.floor(Math.random() * sites.length)
    const randomSite = sites[randomIndex]

    navigate(`/sites/${randomSite.id}`)
  }

  if (loading) {
    return (
      <>
        <title>כל האתרים - מדריך טיולים</title>
        <Container sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
          <CircularProgress />
          <Typography>טוען...</Typography>
        </Container>
      </>
    )
  }

  if (error) {
    return (
      <>
        <title>כל האתרים - מדריך טיולים</title>
        <Container sx={{ mt: 4 }}>
          <Alert severity="error">הטעינה נכשלה</Alert>
        </Container>
      </>
    )
  }

  return (
    <>
      <title>כל האתרים - מדריך טיולים</title>

      <Container>
        <Typography variant="h4" sx={{ my: 3 }}>
          אתרי טיולים
        </Typography>

        <Button variant="contained" onClick={goToRandomSite} sx={{ mb: 3 }}>
          אתר אקראי
        </Button>

        <form onSubmit={handleSearch}>
          <TextField
            fullWidth
            label="חיפוש אתר לפי שם"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            sx={{ mb: 2 }}
          />

          <Button type="submit" variant="contained" sx={{ mb: 3 }}>
            חיפוש
          </Button>
        </form>

        {filteredSites.length === 0 ? (
          <Alert severity="info">לא נמצאו אתרים</Alert>
        ) : (
          <List>
            {filteredSites.map((site) => (
              <ListItem key={site.id} disablePadding>
                <ListItemButton component={Link} to={`/sites/${site.id}`}>
                  <ListItemText primary={site.name} secondary={site.area} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </Container>
    </>
  )
}