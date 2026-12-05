import { apiFetch, wakeBackend } from './apiStatus'

function Adapter(baseUrl){
   function signup (user){
     return apiFetch(baseUrl+ '/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accepts': 'application/json',
      },
      body: JSON.stringify({user})
    })
  }

  // Paginated endpoints answer { photos, next_cursor, ...extra }. Pass the
  // previous page's next_cursor to get the following page (null for the first).
  const cursorQuery = (cursor) => (cursor ? `?cursor=${encodeURIComponent(cursor)}` : '')
  const getJson = (url, options) =>
    apiFetch(url, options).then(resp =>
      resp.ok ? resp.json() : Promise.reject(new Error(`Request failed (${resp.status})`)))
  const toPage = ({ photos, next_cursor, ...extra }) => ({ ...extra, items: photos, nextCursor: next_cursor })

  function getPhotos(cursor){
    return getJson(`${baseUrl}/photos${cursorQuery(cursor)}`).then(toPage)
  }

  function getPhoto(photoId){
    return getJson(`${baseUrl}/photos/${photoId}`)
  }

  function getSpinoffs(photoId, cursor){
    return getJson(`${baseUrl}/photos/${photoId}/spinoffs${cursorQuery(cursor)}`).then(toPage)
  }

  function login(user){
    return apiFetch(baseUrl+'/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accepts: 'application/json',
      },
      body: JSON.stringify(user),
      // Logging in twice is harmless, so retry it while the backend wakes up.
      retryNetworkErrors: true,
    })
  }
  function patchUser(user,userId,token){
    return apiFetch(baseUrl+`/users/${userId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Accepts': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify(user)
    })
  }
  function getFeed(userId,token){
    return apiFetch(`${baseUrl}/users/${userId}/feed`,{
      headers: {'Authorization' : token}
    })
    .then(resp=> resp.ok ? resp.json(): Promise.reject(resp.json()))
  }

  function postPhoto(userId,data,token){
    return apiFetch(`${baseUrl}/users/${userId}/photos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "accepts": "application/json",
        'Authorization': token
      },
      body: JSON.stringify(data)

    })
    .then(resp=> resp.ok ? resp.json(): Promise.reject(resp.json()))

  }
  function search (userId,query,token){
  return apiFetch(`${baseUrl}/search?id=${userId}&name=${query}`,{
    headers: {'Authorization' : token}
})
  .then(resp=>resp.json())
  }

  function requestFollow (followerId,followeeId,token){
      return apiFetch(`${baseUrl}/friendships`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "accepts": "application/json",
          'Authorization': token
        },
        body: JSON.stringify({friendship:{follower_id: followerId, followee_id: followeeId}})
      }
    )
    .then(resp=>resp.json())
  }

  function acceptFollow (userId,followerId,token){
      return apiFetch(`${baseUrl}/users/${userId}/accept`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "accepts": "application/json",
          'Authorization': token
        },
        body: JSON.stringify({
          friendship:{accepted:true,follower_id:followerId}
        })
      }
    )
    .then(resp=>resp.json())
  }

  function getRequests(userId,token){
    return apiFetch(`${baseUrl}/users/${userId}/requests`,{
      headers: {'Authorization' : token}
  })
    .then(resp=> resp.json())
  }

  // First page also carries { user, photo_count }.
  function getProfile(userId, cursor){
    return getJson(`${baseUrl}/users/${userId}/profile_photos${cursorQuery(cursor)}`).then(toPage)
  }



 return{
   getProfile: getProfile,
   postPhoto:postPhoto,
   getFeed: getFeed,
   search: search,
   requestFollow: requestFollow,
   acceptFollow: acceptFollow,
   getRequests: getRequests,
   login: login,
   signup: signup,
   patchUser: patchUser,
   getPhotos: getPhotos,
   getPhoto: getPhoto,
   getSpinoffs: getSpinoffs,
   wake: () => wakeBackend(baseUrl)
 }

}

//const baseUrl='https://spinoff-back.herokuapp.com/api/v1'
// Set REACT_APP_API_URL to point at a backend on another host or port.
const baseUrl=process.env.REACT_APP_API_URL || 'http://localhost:3000/api/v1'

export default Adapter(baseUrl)
