import React, { useCallback, useEffect, useRef, useState } from 'react'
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

// Renders cards in batches, only while the end of the list is within two
// window heights of the top of the viewport, so photos far below the fold
// aren't requested until the user scrolls toward them.
const useVisibleCount = (total, batch) => {
  const [count, setCount] = useState(batch)
  const sentinelRef = useRef(null)

  const fillWindow = useCallback(() => {
    const el = sentinelRef.current
    if (!el) return
    if (el.getBoundingClientRect().top < 2 * window.innerHeight) {
      setCount((c) => (c < total ? c + batch : c))
    }
  }, [total, batch])

  // After each batch renders, keep adding until the 2x-window area is filled.
  useEffect(fillWindow, [count, fillWindow])

  useEffect(() => {
    window.addEventListener('scroll', fillWindow, { passive: true })
    window.addEventListener('resize', fillWindow)
    return () => {
      window.removeEventListener('scroll', fillWindow)
      window.removeEventListener('resize', fillWindow)
    }
  }, [fillWindow])

  return [Math.min(count, total), sentinelRef]
}

// `columns` lays the cards out in a responsive grid; the feed uses a single column.
const PhotosContainer = (props) => {
  // Grid batches of 6 fill whole rows at 2 or 3 columns.
  const [visibleCount, sentinelRef] = useVisibleCount(props.photos.length, props.columns ? 6 : 2)
  if (props.photos.length < 1) {
    if (!props.loaded) return null
    return (
      <EmptyState title={props.emptyTitle || 'No posts to show'}>
        {props.emptyText || "You're not following anyone yet, or the people you follow haven't posted. Search for friends above — once they accept your request, their photos will show up here."}
      </EmptyState>
    )
  }
  return (
    <>
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        gridTemplateColumns: props.columns
          ? { xs: '1fr', sm: 'repeat(2, 1fr)', md: `repeat(${props.columns}, 1fr)` }
          : '1fr',
      }}
    >
      {props.photos.slice(0, visibleCount).map((photo) =>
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
    {visibleCount < props.photos.length ? <Box ref={sentinelRef} aria-hidden sx={{ height: 1 }} /> : null}
    </>
  )
}
export default PhotosContainer
