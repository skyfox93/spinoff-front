import React from 'react'
import { withRouter } from 'react-router-dom'
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { ArrowBack } from '@mui/icons-material'
import Photo from './Photo'
import PhotosContainer from './PhotosContainer'
import User from './User'

const PhotoViewer = (props) => {
  const { profileView, location, history } = props
  const fromProfile = location.pathname === '/profile/photo'

  return (
    <Container maxWidth={profileView ? 'lg' : 'md'} sx={{ py: { xs: 3, sm: 5 } }}>
      {fromProfile || !profileView ? (
        <Button
          startIcon={<ArrowBack />}
          color='inherit'
          sx={{ mb: 2, color: 'text.secondary' }}
          onClick={() => (fromProfile ? history.push('/profile') : history.goBack())}
        >
          {fromProfile ? 'Back to profile' : 'Back'}
        </Button>
      ) : null}

      {profileView ? (
        <User user={props.viewingUser} baseUrl={props.baseUrl} photoCount={props.photos.length} />
      ) : (
        <Box sx={{ mb: 5 }}>
          <Photo
            owner={props.selected.owner}
            id={props.selected.id}
            url={props.selected.file.url}
            comments={props.selected.comments}
            baseUrl={props.baseUrl}
            user={props.selected.user}
            numSpinoffs={props.selected.spinoff_count}
            viewPhoto={props.viewPhoto}
            editPhoto={props.editPhoto}
            showingOrig={props.showingOrig}
            setViewingUser={props.setViewingUser}
          />
        </Box>
      )}

      {profileView ? null : (
        <Stack direction='row' alignItems='baseline' spacing={1} sx={{ mb: 2 }}>
          <Typography variant='h5' component='h2'>Spinoffs</Typography>
          <Typography color='text.secondary'>{props.photos.length}</Typography>
        </Stack>
      )}

      <PhotosContainer
        photos={props.photos}
        baseUrl={props.baseUrl}
        hideOriginal={!profileView}
        viewPhoto={props.viewPhoto}
        editPhoto={props.editPhoto}
        showingOrig={props.showingOrig}
        setViewingUser={props.setViewingUser}
        columns={profileView ? 3 : 2}
        loaded
        emptyTitle={profileView ? 'No photos yet' : 'No spinoffs yet'}
        emptyText={profileView
          ? "When this user posts or gets spun off, it'll show up here."
          : 'Be the first — hit "Spin off" above to make your own version.'}
      />
    </Container>
  )
}
export default withRouter(PhotoViewer)
