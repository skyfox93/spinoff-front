import React, { Component } from 'react';
import { Dimmer, Loader } from 'semantic-ui-react'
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
      <div id="container">
        <Dimmer active={this.state.uploading}>
          <Loader size='big'>Uploading</Loader>
        </Dimmer>
        <ImageEditor
          image={image}
          showDownloadButton={false}
          onUpload={this.handleUpload}
          uploadLabel='Post'
          uploadType='image/jpeg'
          uploadQuality={1.0}
        />
      </div>
    );
  }
}

export default Editor;
