import React from 'react'
import { withRouter } from 'react-router-dom'
import { Alert, Button, Divider, InputAdornment, Stack, TextField } from '@mui/material'
import { Lock, Person } from '@mui/icons-material'
import adapter from '../Adapter.js'
import AuthLayout from './AuthLayout'

class SignInForm extends React.Component {
  state = {
    user: {
      // Demo account from the backend seeds, so visitors can try the app without signing up.
      username: 'gabby559',
      password: 'password'
    },
    error: null,
    submitting: false,
  }

  handleChange = event => {
    this.setState({
      user: { ...this.state.user, [event.target.name]: event.target.value }
    })
  }

  handleLogin = event => {
    event.preventDefault()
    let user = this.state.user
    this.setState({ submitting: true, error: null })
    adapter.login({ user }).then(resp => {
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

  // Redirect to Signup page
  handleRedirect = () => {
    this.props.history.push('/signup')
  }

  render() {
    return (
      <AuthLayout title='Sign in' subtitle='Good to see you again.'>
        <Stack component='form' spacing={2.5} onSubmit={this.handleLogin}>
          {this.state.error ? <Alert severity='error'>{this.state.error}</Alert> : null}
          <TextField
            label='Username'
            name='username'
            autoComplete='username'
            onChange={this.handleChange}
            value={this.state.user.username}
            InputProps={{ startAdornment: <InputAdornment position='start'><Person fontSize='small' /></InputAdornment> }}
          />
          <TextField
            label='Password'
            type='password'
            name='password'
            autoComplete='current-password'
            onChange={this.handleChange}
            value={this.state.user.password}
            InputProps={{ startAdornment: <InputAdornment position='start'><Lock fontSize='small' /></InputAdornment> }}
          />
          <Button type='submit' variant='contained' size='large' disabled={this.state.submitting}>
            {this.state.submitting ? 'Signing in…' : 'Sign in'}
          </Button>
          <Divider>or</Divider>
          <Button variant='outlined' size='large' onClick={this.handleRedirect}>
            Create an account
          </Button>
        </Stack>
      </AuthLayout>
    )
  }
}

export default withRouter(SignInForm)
