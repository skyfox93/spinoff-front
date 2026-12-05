import React, { useEffect, useState } from 'react'
import { Box, CircularProgress, Container, Typography } from '@mui/material'
import PhotoViewer from './PhotoViewer'
import adapter from './Adapter'
import usePaginated, { pageProps } from './usePaginated'

// An original photo and its spinoffs, both fetched from the API.
// `photoId` is the original's id. `initialPhoto` (optional) is shown while the
// fresh copy loads. Mount with key={photoId} so state resets between photos.
const PhotoPage = ({ photoId, initialPhoto, ...rest }) => {
  const [photo, setPhoto] = useState(initialPhoto && initialPhoto.id === photoId ? initialPhoto : null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    adapter.getPhoto(photoId).then(
      (p) => { if (!cancelled) setPhoto(p) },
      (e) => { if (!cancelled) setError(e) }
    )
    return () => { cancelled = true }
  }, [photoId])

  const spinoffs = usePaginated((cursor) => adapter.getSpinoffs(photoId, cursor), photoId)

  if (!photo) {
    return (
      <Container maxWidth='md' sx={{ py: 8, textAlign: 'center' }}>
        {error
          ? <Typography color='text.secondary'>Couldn't load this photo.</Typography>
          : <Box sx={{ display: 'flex', justifyContent: 'center' }}><CircularProgress /></Box>}
      </Container>
    )
  }
  return <PhotoViewer {...rest} {...pageProps(spinoffs)} selected={photo} />
}

export default PhotoPage
