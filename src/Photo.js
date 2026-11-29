import React from 'react'
import { withRouter } from 'react-router-dom'
import { PhotoCard } from './Photo2'

// The original photo shown large at the top of the photo viewer.
const Photo = (props) => (
  <PhotoCard {...props} spinoff_count={props.numSpinoffs} featured />
)

export default withRouter(Photo)
