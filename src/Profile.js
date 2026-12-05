import React from 'react'
import PhotoViewer from './PhotoViewer'
import adapter from './Adapter'
import usePaginated, { pageProps } from './usePaginated'

// A user's posts plus spinoffs of their originals, fetched page by page.
const Profile = (props) => {
  const userId = props.viewingUser.id
  const page = usePaginated((cursor) => adapter.getProfile(userId, cursor), userId)

  return (
    <PhotoViewer
      {...pageProps(page)}
      profileView={true}
      photoCount={page.meta.photo_count}
      setViewingUser={props.setViewingUser}
      viewingUser={props.viewingUser}
      baseUrl={props.baseUrl}
      viewPhoto={props.viewPhoto}
      editPhoto={props.editPhoto}
      showingOrig={false}
    />
  )
}
export default Profile
