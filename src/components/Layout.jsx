import { NavLink, Outlet } from 'react-router'
import { AppBar, Toolbar, Button } from '@mui/material'

export default function Layout() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Button
            color="inherit"
            component={NavLink}
            to="/"
            end
            sx={{
              '&.active': {
                fontWeight: 'bold',
                borderBottom: '2px solid white',
              },
            }}
          >
            בית
          </Button>

          <Button
            color="inherit"
            component={NavLink}
            to="/sites"
            sx={{
              '&.active': {
                fontWeight: 'bold',
                borderBottom: '2px solid white',
              },
            }}
          >
            אתרים
          </Button>
        </Toolbar>
      </AppBar>

      <Outlet />
    </>
  )
}