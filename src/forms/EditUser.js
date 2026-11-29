import React from 'react'
import { Alert, Button, Container, Paper, Stack, TextField, Typography } from '@mui/material'
import adapter from '../Adapter.js'
import AvatarPicker from './AvatarPicker'

class EditUserForm extends React.Component {
  state = {
    user: {
      username: '',
      password: ''
    },
    error: null,
    saved: false,
    preview: null
  }

  onClose = () => {
    this.setState({ preview: null })
  }

  onCrop = (preview) => {
    this.setState({ preview })
  }

  handleChange = event => {
    this.setState({
      user: { ...this.state.user, [event.target.name]: event.target.value },
      saved: false,
    })
  }

  handleSubmit = event => {
    event.preventDefault()
    this.setState({ error: null, saved: false })
    const changes = {}
    Object.keys(this.state.user).forEach(key => { if (this.state.user[key]) changes[key] = this.state.user[key] })
    if (this.state.preview) changes.avatar = this.state.preview
    adapter.patchUser(changes, this.props.user.id, this.props.token)
      .then(resp => {
        resp.json().then(
          json => {
            if (resp.ok) {
              this.props.updateCurrentUser(json)
              this.setState({ saved: true })
            }
            else {
              if (json.message) {
                this.setState({ error: json.message })
              }
              else { this.setState({ error: resp.statusText }) }
            }
          }
        )
      }).catch(() => this.setState({ error: "Couldn't reach the server. Try again in a moment." }))
  }

  render() {
    return (
      <Container maxWidth='sm' sx={{ py: { xs: 3, sm: 6 } }}>
        <Paper variant='outlined' sx={{ p: { xs: 3, sm: 5 } }}>
          <Typography variant='h4' component='h1'>Edit profile</Typography>
          <Typography color='text.secondary' sx={{ mb: 3 }}>Leave a field blank to keep it as it is.</Typography>
          <Stack component='form' spacing={2.5} onSubmit={this.handleSubmit}>
            {this.state.error ? <Alert severity='error'>{this.state.error}</Alert> : null}
            {this.state.saved ? <Alert severity='success'>Profile updated.</Alert> : null}
            <TextField
              label='Username'
              name='username'
              placeholder={this.props.user && this.props.user.username}
              onChange={this.handleChange}
              value={this.state.user.username}
            />
            <TextField
              label='New password'
              type='password'
              name='password'
              autoComplete='new-password'
              onChange={this.handleChange}
              value={this.state.user.password}
            />
            <AvatarPicker preview={this.state.preview} onCrop={this.onCrop} onClose={this.onClose} />
            <Button type='submit' variant='contained' size='large'>Save changes</Button>
          </Stack>
        </Paper>
      </Container>
    )
  }
}

export default EditUserForm
