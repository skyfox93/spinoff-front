import React, { Component } from 'react';
import { Backdrop, CircularProgress, Container, Paper, Stack, Typography } from '@mui/material'
import { ImageEditor } from 'react-image-mask-editor'

class Editor extends Component {
  state = { uploading: false }

  handleUpload = (dataUrl) => {
    this.setState({ uploading: true })
    return Promise.resolve(this.props.savePhoto(dataUrl))
      .finally(() => this.setState({ uploading: false }))
  }

  render() {
    const { existingImg, url, baseUrl } = this.props
    const image = existingImg && url ? baseUrl + url : undefined

    return (
      <Container maxWidth='xl' sx={{ py: { xs: 2, sm: 5 }, px: { xs: 1, sm: 2, md: 3 } }}>
        <Typography variant='h4' component='h1' sx={{ fontSize: { xs: 24, sm: 34 }, px: { xs: 1, sm: 0 } }}>{existingImg ? 'Create a spinoff' : 'New post'}</Typography>
        <Typography color='text.secondary' sx={{ mb: { xs: 1.5, sm: 3 }, px: { xs: 1, sm: 0 }, fontSize: { xs: 14, sm: 16 } }}>
          {existingImg
            ? 'Paint masks over the photo to blur, recolor or restyle it, then post your version.'
            : 'Open a photo, make it yours, then post it to your feed.'}
        </Typography>
        <Paper variant='outlined' sx={{ p: { xs: 1, sm: 3 }, textAlign: 'center' }}>
          <ImageEditor
            image={image}
            showDownloadButton={false}
            onUpload={this.handleUpload}
            uploadLabel='Post'
            uploadType='image/jpeg'
            uploadQuality={1.0}
          />
        </Paper>
        <Backdrop open={this.state.uploading} sx={{ zIndex: (t) => t.zIndex.modal + 1, color: '#fff' }}>
          <Stack alignItems='center' spacing={2}>
            <CircularProgress color='inherit' />
            <Typography>Posting…</Typography>
          </Stack>
        </Backdrop>
      </Container>
    );
  }
}

export default Editor;
