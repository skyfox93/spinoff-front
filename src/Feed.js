import React from 'react'
import { withRouter } from 'react-router-dom'
import { Box, CircularProgress, Container, Typography } from '@mui/material'
import PhotosContainer from './PhotosContainer'
import adapter from './Adapter'
import usePaginated, { pageProps } from './usePaginated'

const FeedViewer = (props) => {
  // Loads on mount; the feed stays mounted under every route, so pages already
  // loaded are kept while viewing a photo or profile.
  const page = usePaginated(adapter.getPhotos, 'feed')

  // Only show it on "/".
  if (!props.match.isExact) return null
  return (
    <Container maxWidth='lg' sx={{ py: { xs: 3, sm: 5 } }}>
      <Typography variant='h4' component='h1' sx={{ mb: 3 }}>Your feed</Typography>
      {!page.loaded ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <PhotosContainer
          {...pageProps(page)}
          baseUrl={props.baseUrl}
          editPhoto={props.editPhoto}
          viewPhoto={props.viewPhoto}
          setViewingUser={props.setViewingUser}
          columns={3}
        />
      )}
    </Container>
  )
}
export default withRouter(FeedViewer)
