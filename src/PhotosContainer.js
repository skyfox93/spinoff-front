import React, { useEffect, useRef } from 'react'
import { Box, Button, CircularProgress, Paper, Typography } from '@mui/material'
import { PhotoLibraryOutlined } from '@mui/icons-material'
import PhotoCard from './Photo2.js'

export const EmptyState = ({ title, children }) => (
  <Paper variant='outlined' sx={{ p: { xs: 4, sm: 6 }, textAlign: 'center', bgcolor: 'background.paper' }}>
    <PhotoLibraryOutlined sx={{ fontSize: 48, color: 'primary.light', mb: 1 }} />
    <Typography variant='h6' gutterBottom>{title}</Typography>
    <Typography color='text.secondary' sx={{ maxWidth: 420, mx: 'auto' }}>{children}</Typography>
  </Paper>
)

// Asks for the next page when it scrolls near the viewport. If a page fails,
// it shows a retry button instead of trying again on its own.
const LoadMore = ({ hasMore, loading, error, onLoadMore }) => {
  const sentinel = useRef(null)
  useEffect(() => {
    const el = sentinel.current
    if (!el || !hasMore || loading || error || !onLoadMore) return
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) onLoadMore() },
      { rootMargin: '600px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasMore, loading, error, onLoadMore])

  if (!hasMore || !onLoadMore) return null
  return (
    <Box ref={sentinel} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, py: 3 }}>
      {loading ? <CircularProgress size={28} /> : (
        <>
          {error ? <Typography color='text.secondary'>Couldn't load more photos.</Typography> : null}
          <Button variant='outlined' onClick={onLoadMore}>{error ? 'Try again' : 'Load more'}</Button>
        </>
      )}
    </Box>
  )
}

// `columns` lays the cards out in a responsive grid; without it, a single column.
// Pagination: pass hasMore / loadingMore / loadError / onLoadMore to load further pages.
const PhotosContainer = (props) => {
  if (props.photos.length < 1) {
    if (!props.loaded) return null
    if (props.loadError) {
      return <LoadMore hasMore loading={props.loadingMore} error={props.loadError} onLoadMore={props.onLoadMore} />
    }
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
        {props.photos.map((photo) =>
          <PhotoCard
            key={photo.id}
            photo={photo}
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
      <LoadMore
        hasMore={props.hasMore}
        loading={props.loadingMore}
        error={props.loadError}
        onLoadMore={props.onLoadMore}
      />
    </>
  )
}
export default PhotosContainer
