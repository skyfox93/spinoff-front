import React from 'react'
import { withRouter } from 'react-router-dom'
import { Box, CircularProgress, Container, Typography } from '@mui/material'
import PhotosContainer from './PhotosContainer'

class FeedViewer extends React.Component {
  componentDidMount() {
    this.props.fetchFeed()
  }

  render() {
    // The feed stays mounted under every route so it doesn't refetch; only show it on "/".
    if (!this.props.match.isExact) return null
    return (
      <Container maxWidth='sm' sx={{ py: { xs: 3, sm: 5 } }}>
        <Typography variant='h4' component='h1' sx={{ mb: 3 }}>Your feed</Typography>
        {this.props.loading && !this.props.loaded ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <PhotosContainer {...this.props} />
        )}
      </Container>
    )
  }
}
export default withRouter(FeedViewer)
