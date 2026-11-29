import React from 'react'
import RouterLink from '../RouterLink'
import { Alert, Button, Link, Stack, TextField, Typography } from '@mui/material'
import adapter from "../Adapter.js"
import AuthLayout from './AuthLayout'
import AvatarPicker from './AvatarPicker'

class SignUpForm extends React.Component {
  state = {
    user: {
      username: '',
      password: '',
      displayname: ''
    },
    passwordConfirm: '',
    error: null,
    preview: null,
    submitting: false,
  }

  onClose = () => {
    this.setState({ preview: null })
  }

  onCrop = (preview) => {
    this.setState({ preview })
  }

  handleChange = event => {
    if (event.target.name === 'password-confirm') {
      this.setState({ passwordConfirm: event.target.value })
    } else {
      this.setState({
        user: { ...this.state.user, [event.target.name]: event.target.value }
      })
    }
  }

  isMatch = () => !this.state.passwordConfirm || this.state.passwordConfirm === this.state.user.password

  handleSubmit = event => {
    event.preventDefault()
    if (this.state.passwordConfirm !== this.state.user.password) {
      return
    }
    this.setState({ submitting: true, error: null })
    adapter.signup({ ...this.state.user, avatar: this.state.preview })
      .then(resp => {
        resp.json().then(
          json => {
            this.setState({ submitting: false })
            if (resp.ok) {
              this.props.updateCurrentUser(json)
            }
            else {
              if (json.message) {
                this.setState({ error: json.message })
              }
              else { this.setState({ error: resp.statusText }) }
            }
          }
        )
      }).catch(() => this.setState({ submitting: false, error: "Couldn't reach the server. Try again in a moment." }))
  }

  render() {
    const mismatch = !this.isMatch()
    return (
      <AuthLayout title='Create your account' subtitle='It takes less than a minute.'>
        <Stack component='form' spacing={2.5} onSubmit={this.handleSubmit}>
          {this.state.error ? <Alert severity='error'>{this.state.error}</Alert> : null}
          <TextField
            required
            label='Username'
            name='username'
            autoComplete='username'
            onChange={this.handleChange}
            value={this.state.user.username}
          />
          <TextField
            required
            label='Display name'
            name='displayname'
            helperText='This is what other people see.'
            onChange={this.handleChange}
            value={this.state.user.displayname}
          />
          <TextField
            required
            label='Password'
            type='password'
            name='password'
            autoComplete='new-password'
            onChange={this.handleChange}
            value={this.state.user.password}
          />
          <TextField
            required
            label='Confirm password'
            type='password'
            name='password-confirm'
            autoComplete='new-password'
            onChange={this.handleChange}
            value={this.state.passwordConfirm}
            error={mismatch}
            helperText={mismatch ? 'Passwords do not match' : ' '}
          />
          <AvatarPicker preview={this.state.preview} onCrop={this.onCrop} onClose={this.onClose} />
          <Button type='submit' variant='contained' size='large' disabled={mismatch || this.state.submitting}>
            {this.state.submitting ? 'Creating account…' : 'Sign up'}
          </Button>
          <Typography variant='body2' color='text.secondary' textAlign='center'>
            Already have an account? <Link component={RouterLink} to='/signin'>Sign in</Link>
          </Typography>
        </Stack>
      </AuthLayout>
    )
  }
}

export default SignUpForm
