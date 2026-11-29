import React, { useState } from 'react'
import { withRouter } from 'react-router-dom'
import Link from './RouterLink'
import {
  AppBar, Avatar, Box, Button, Divider, IconButton, ListItemIcon, Menu, MenuItem, Toolbar, Typography,
} from '@mui/material'
import { Add, Home, Logout, Person, Settings } from '@mui/icons-material'
import Friends from './Friends'
import { avatarUrl } from './cloudinary'

const Logo = () => (
  <Box
    component={Link}
    to='/'
    sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'text.primary' }}
  >
    <Box
      sx={{
        width: 30, height: 30, borderRadius: '9px',
        background: 'linear-gradient(135deg, #5b4cf5 0%, #ff5c8a 100%)',
        display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800, fontSize: 16,
      }}
    >
      S
    </Box>
    <Typography variant='h6' sx={{ fontWeight: 800, letterSpacing: '-0.02em', display: { xs: 'none', sm: 'block' } }}>
      Spinoff
    </Typography>
  </Box>
)

const Nav = (props) => {
  const { user, baseUrl, history } = props
  const [menuAnchor, setMenuAnchor] = useState(null)
  const closeMenu = () => setMenuAnchor(null)

  return (
    <AppBar position='sticky'>
      <Toolbar sx={{ gap: { xs: 1, sm: 2 }, maxWidth: 1100, width: '100%', mx: 'auto' }}>
        <Logo />
        {user ? (
          <>
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', minWidth: 0 }}>
              <Friends
                userId={user.id}
                token={props.token}
                baseUrl={baseUrl}
                setViewingUser={props.setViewingUser}
              />
            </Box>
            <Button component={Link} to='/' color='inherit' startIcon={<Home />} sx={{ display: { xs: 'none', md: 'inline-flex' } }}>
              Home
            </Button>
            <Button
              component={Link}
              to='/spinoff'
              variant='contained'
              aria-label='New post'
              onClick={() => props.addPhoto()}
              sx={{ minWidth: 0, px: { xs: 1, sm: 2 }, flexShrink: 0 }}
            >
              <Add sx={{ mr: { xs: 0, sm: 1 } }} />
              <Box component='span' sx={{ display: { xs: 'none', sm: 'inline' } }}>New post</Box>
            </Button>
            <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} aria-label='Account menu' sx={{ p: 0.5 }}>
              <Avatar
                src={user.avatar && user.avatar.url ? avatarUrl(baseUrl + user.avatar.url, 36) : undefined}
                alt={user.displayname}
                sx={{ width: 36, height: 36 }}
              >
                {user.displayname && user.displayname[0]}
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={closeMenu}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{ sx: { mt: 1, minWidth: 200 } }}
            >
              <Box sx={{ px: 2, py: 1 }}>
                <Typography variant='body2' color='text.secondary'>Signed in as</Typography>
                <Typography variant='subtitle2'>{user.displayname}</Typography>
              </Box>
              <Divider />
              <MenuItem onClick={() => { closeMenu(); props.setViewingUser(user); history.push('/profile') }}>
                <ListItemIcon><Person fontSize='small' /></ListItemIcon>
                My profile
              </MenuItem>
              <MenuItem component={Link} to='/edit_user' onClick={closeMenu}>
                <ListItemIcon><Settings fontSize='small' /></ListItemIcon>
                Edit profile
              </MenuItem>
              <MenuItem component={Link} to='/signin' onClick={() => { closeMenu(); props.signout() }}>
                <ListItemIcon><Logout fontSize='small' /></ListItemIcon>
                Sign out
              </MenuItem>
            </Menu>
          </>
        ) : null}
      </Toolbar>
    </AppBar>
  )
}
export default withRouter(Nav)
