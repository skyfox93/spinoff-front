import React from 'react'
import { Box, Paper, Typography } from '@mui/material'
import { PhotoLibraryOutlined } from '@mui/icons-material'
import FeedPhoto from './Photo2.js'

export const EmptyState = ({ title, children }) => (
  <Paper variant='outlined' sx={{ p: { xs: 4, sm: 6 }, textAlign: 'center', bgcolor: 'background.paper' }}>
    <PhotoLibraryOutlined sx={{ fontSize: 48, color: 'primary.light', mb: 1 }} />
    <Typography variant='h6' gutterBottom>{title}</Typography>
    <Typography color='text.secondary' sx={{ maxWidth: 420, mx: 'auto' }}>{children}</Typography>
  </Paper>
)

// `columns` lays the cards out in a responsive grid; the feed uses a single column.
const PhotosContainer = (props) => {
  if (props.photos.length < 1) {
    if (!props.loaded) return null
    return (
      <EmptyState title={props.emptyTitle || 'No posts to show'}>
        {props.emptyText || "You're not following anyone yet, or the people you follow haven't posted. Search for friends above — once they accept your request, their photos will show up here."}
      </EmptyState>
    )
  }
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        gridTemplateColumns: props.columns
          ? { xs: '1fr', sm: 'repeat(2, 1fr)', md: `repeat(${props.columns}, 1fr)` }
          : '1fr',
      }}
    >
      {props.photos.map((photo) =>
        <FeedPhoto
          key={photo.id}
          id={photo.id}
          owner={photo.owner}
          comments={photo.comments}
          url={photo.file.url}
          user={photo.user}
          hideOriginal={props.hideOriginal}
          baseUrl={props.baseUrl}
          spinoff_count={photo.spinoff_count}
          editPhoto={props.editPhoto}
          viewPhoto={props.viewPhoto}
          photo_id={photo.photo_id}
          showingOrig={props.showingOrig}
          setViewingUser={props.setViewingUser}
        />
      )}
    </Box>
  )
}
export default PhotosContainer
