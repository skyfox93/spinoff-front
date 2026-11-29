import React, { useState } from 'react'
import { withRouter } from 'react-router-dom'
import { Avatar, Box, Button, Card, CardActions, CardHeader, Chip, Link, Typography } from '@mui/material'
import { AutoAwesome, BrokenImageOutlined, CallSplit } from '@mui/icons-material'
import { avatarUrl, imageUrl } from './cloudinary'

const PhotoImage = ({ src, alt, featured }) => {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <Box sx={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', py: 6 }}>
        <BrokenImageOutlined sx={{ fontSize: 40 }} />
        <Typography variant='body2'>Image unavailable</Typography>
      </Box>
    )
  }
  return (
    <Box
      component='img'
      src={src}
      alt={alt}
      loading='lazy'
      onError={() => setFailed(true)}
      sx={{ display: 'block', maxWidth: '100%', maxHeight: featured ? '70vh' : '100%', objectFit: 'contain' }}
    />
  )
}

// A single post: author header, the photo, and spinoff actions.
// `featured` renders the larger version used at the top of the photo viewer.
export const PhotoCard = (props) => {
  const {
    id, user, owner, url, baseUrl, photo_id, spinoff_count, hideOriginal, showingOrig,
    featured, history, editPhoto, viewPhoto, setViewingUser,
  } = props

  const goToProfile = () => {
    setViewingUser(user)
    history.push('/profile')
  }
  const startSpinoff = () => {
    editPhoto(id)
    history.push('/spinoff')
  }
  const isSpinoff = Boolean(photo_id)
  const showSpinoffLink = !hideOriginal && !(isSpinoff && showingOrig)
  const userAvatar = user.avatar && user.avatar.url ? avatarUrl(`${baseUrl}${user.avatar.url}`, 40) : undefined

  return (
    <Card sx={{ width: '100%', overflow: 'hidden' }}>
      <CardHeader
        avatar={
          <Avatar src={userAvatar} alt={user.displayname} onClick={goToProfile} sx={{ cursor: 'pointer' }}>
            {user.displayname && user.displayname[0]}
          </Avatar>
        }
        title={
          <Link component='button' onClick={goToProfile} color='text.primary' sx={{ fontWeight: 600, fontSize: 15 }}>
            {user.displayname}
          </Link>
        }
        subheader={isSpinoff && owner ? `Spinoff of @${owner.displayname}'s photo` : 'Original'}
        action={isSpinoff ? <Chip size='small' icon={<CallSplit />} label='Spinoff' sx={{ mt: 1, mr: 1 }} /> : null}
      />
      <Box
        onClick={() => viewPhoto(id, history)}
        sx={{
          bgcolor: '#0f0f14',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          aspectRatio: featured ? 'auto' : '4 / 3',
          maxHeight: featured ? '70vh' : undefined,
          minHeight: featured ? 240 : undefined,
        }}
      >
        <PhotoImage key={baseUrl + url} src={imageUrl(baseUrl + url, { width: featured ? 1600 : 1200 })} alt={`Photo by ${user.displayname}`} featured={featured} />
      </Box>
      {showSpinoffLink || !isSpinoff ? (
      <CardActions sx={{ px: 2, py: 1.5, justifyContent: 'space-between' }}>
        {!showSpinoffLink ? <span /> : (
          <Button size='small' color='inherit' onClick={() => viewPhoto(id, history)} sx={{ color: 'text.secondary' }}>
            {isSpinoff
              ? `View original${owner ? ` by @${owner.displayname}` : ''}`
              : `${spinoff_count || 0} spinoff${spinoff_count === 1 ? '' : 's'}`}
          </Button>
        )}
        {isSpinoff ? null : (
          <Button variant='contained' size='small' startIcon={<AutoAwesome />} onClick={startSpinoff}>
            Spin off
          </Button>
        )}
      </CardActions>
      ) : null}
    </Card>
  )
}

export default withRouter(PhotoCard)
