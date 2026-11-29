import React from 'react'
import { Avatar, Box, Typography } from '@mui/material'
import { avatarUrl } from './cloudinary'

// Profile header: large avatar, display name and photo count.
const User = ({ user, baseUrl, photoCount }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 3 }, mb: 4 }}>
    <Avatar
      src={user.avatar && user.avatar.url ? avatarUrl(baseUrl + user.avatar.url, 96) : undefined}
      alt={user.displayname}
      sx={{
        width: { xs: 72, sm: 96 }, height: { xs: 72, sm: 96 }, fontSize: 36,
        boxShadow: '0 0 0 4px #fff, 0 0 0 6px rgba(91,76,245,0.35)',
      }}
    >
      {user.displayname && user.displayname[0]}
    </Avatar>
    <Box>
      <Typography variant='h4' component='h1'>{user.displayname}</Typography>
      {photoCount !== undefined ? (
        <Typography color='text.secondary'>
          {photoCount} photo{photoCount === 1 ? '' : 's'}
        </Typography>
      ) : null}
    </Box>
  </Box>
)

export default User
