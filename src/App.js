import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Redirect } from 'react-router-dom'
import SignIn from'./forms/SignIn'
import SignUp from'./forms/SignUp'
import EditUser from'./forms/EditUser'
import Editor from './Editor'
import Feed from './Feed'
import PhotoPage from './PhotoPage'
import Nav from './Nav'
import ScrollToTop from './ScrollToTop'
import BackendStatus from './BackendStatus'
import Profile from './Profile'
import adapter from './Adapter'
import { Box } from '@mui/material'

const baseUrl=''
// no longer needed due to api update
class App extends Component {

  state={
    currentUser:null,
    viewingUser:null,
    // Photo viewing && editing. A selection is { id, photo }: the id of the
    // original to show, and the clicked photo if it is that original (shown
    // while the page fetches a fresh copy).
    selectedPhoto: null,
    sProfilePhoto: null,
    editingPhoto: null,
    createNew: false,

  }

  updateCurrentUser=(json=>{
    this.setState({user:json.user,token:json.token})
    sessionStorage.setItem('token',json.token)
    sessionStorage.setItem('user', JSON.stringify(json.user))
  }
  )
  
  clearCurrentUser=()=> {
    this.setState({user:null})
      sessionStorage.removeItem('user')
      sessionStorage.removeItem('token')
    }

// Functions for Main Viewer
  // Viewing a spinoff opens the page for its original.
  selectionFor=(photo)=>({
    id: photo.photo_id || photo.id,
    photo: photo.photo_id ? null : photo,
  })

  viewPhoto=(photo,history)=>{
    this.setState({selectedPhoto:this.selectionFor(photo)});
    history.push('/photo')
  }

  setViewingUser=(user)=>{
    this.setState({viewingUser:user})
  }
  editPhoto=(photo)=>{
    this.setState({editingPhoto:photo})
  }
  // Functions for ProfileViewer

  viewProfilePhoto=(photo,history)=>{
    this.setState({sProfilePhoto:this.selectionFor(photo)})
    history.push('/profile/photo')
  }

  addPhoto=()=>{
    this.setState({createNew:true})
  }

  savePhoto=(data)=>{
    const editing=this.state.editingPhoto
    const photo_id= editing && (editing.photo_id || editing.id)

    const id=this.state.user.id
    return adapter.postPhoto(
      id,{
        photo:{file:data, user_id:id, like_count:0, photo_id: photo_id  }
      },this.state.token)
    .then((photo)=>{
      this.setState({editingPhoto:null,createNew:null})
    })
    .catch((error)=> alert('sorry,something went wrong'))
  }


  componentDidMount(){
    adapter.wake()
    this.setState({token:sessionStorage.getItem('token')})
    this.setState({user: JSON.parse(sessionStorage.getItem('user'))})

  }


  render() {
    const selected=this.state.selectedPhoto
    const profileSelected=this.state.sProfilePhoto
    const editing=this.state.editingPhoto

    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Router>
          <>
          <ScrollToTop />
          <BackendStatus />
          <Nav
          setViewingUser={this.setViewingUser}
          addPhoto={this.addPhoto}
          user={this.state.user}
          token={this.state.token}
          baseUrl={baseUrl}
          signout={this.clearCurrentUser}
          />
            <Route path="/signin"
              render={(props)=> this.state.user ?
                 <Redirect to='/'/>
                : <SignIn updateCurrentUser={this.updateCurrentUser} />}
            />
            <Route path='/signup'
              render={props=> this.state.user ? <Redirect to='/'/> :<SignUp updateCurrentUser={this.updateCurrentUser}/>}
            />
            <Route
              path='/'
              render={props =>
                this.state.user ?
                  (!editing && !this.state.createNew) ?
                  <>
                    <Feed
                      setViewingUser={this.setViewingUser}
                      baseUrl={baseUrl}
                      editPhoto={this.editPhoto}
                      viewPhoto={this.viewPhoto}
                    />
                    </>
                : null
              : <Redirect to='/signin'/>
              }
            />
            <Route
              path='/photo'
              render= {props=>
                (this.state.user) ?
                  (selected ?
                    <PhotoPage
                      key={selected.id}
                      photoId={selected.id}
                      initialPhoto={selected.photo}
                      setViewingUser={this.setViewingUser}
                      baseUrl={baseUrl}
                      viewPhoto={this.viewPhoto}
                      editPhoto={this.editPhoto}
                      showingOrig={true}
                    />
                  : null)
                : <Redirect to= '/signin'/>
              }
            />


            <Route
              path='/spinoff'
              render= {props=>
                (this.state.user) ?
                  ((editing || this.state.createNew)  ?
                    <Editor
                      url={editing && editing.file.url}
                      id={editing && editing.id}
                      baseUrl={baseUrl}
                      currentUserID={this.state.user.id}
                      savePhoto={this.savePhoto}
                      existingImg={!this.state.createNew}
                    />
                  : <Redirect to='/'/>)
                : <Redirect to= '/signin'/>
              }
            />

            <Route
              exact
              path={'/profile'}
              render= {props=>
                (this.state.user) ?
                  (this.state.viewingUser  ?
                    <Profile
                    key={this.state.viewingUser.id}
                    setViewingUser={this.setViewingUser}
                    viewingUser={this.state.viewingUser}
                    baseUrl={baseUrl}
                    viewPhoto={this.viewProfilePhoto}
                    editPhoto={this.editPhoto}

                    />
                  : null)
                : <Redirect to= '/signin'/>
              }
            />

            <Route
              path='/profile/photo'
              render= {props=>
                (this.state.user) ?
                  (profileSelected ?
                    <PhotoPage
                      key={profileSelected.id}
                      photoId={profileSelected.id}
                      initialPhoto={profileSelected.photo}
                      setViewingUser={this.setViewingUser}
                      baseUrl={baseUrl}
                      viewPhoto={this.viewProfilePhoto}
                      editPhoto={this.editPhoto}
                      showingOrig={true}
                    />
                  : null)
                : <Redirect to= '/signin'/>
              }
            />
            <Route
              path={'/edit_user'}
              render= {props=>
                (this.state.user) ?
                     <EditUser updateCurrentUser={this.updateCurrentUser} user={this.state.user} token={this.state.token}/>
                  : null }
              />
          </>
        </Router>
      </Box>

    );
  }
}

export default App;
