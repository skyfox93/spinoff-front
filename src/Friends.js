import React from 'react'
import { withRouter } from 'react-router-dom'
import { Autocomplete, Avatar, Box, InputAdornment, TextField, Typography } from '@mui/material'
import { Search } from '@mui/icons-material'
import adapter from './Adapter'
import { avatarUrl } from './cloudinary'

class Friends extends React.Component {
  state = {
    results: [],
    inputValue: '',
  }

  requestFollow = (followeeId) => {
    adapter.requestFollow(this.props.userId, followeeId, this.props.token)
  }

  componentDidMount() {
    this.search('')
  }

  search = (value) => {
    adapter.search(this.props.userId, value, this.props.token)
      .then(data => this.setState({ results: Array.isArray(data) ? data : [] }))
      .catch(() => this.setState({ results: [] }))
  }

  handleInputChange = (e, value, reason) => {
    this.setState({ inputValue: value })
    if (reason === 'input') this.search(value)
  }

  handleSelect = (e, user) => {
    if (!user || typeof user === 'string') return
    this.props.setViewingUser(user)
    this.props.history.push('/profile')
    this.setState({ inputValue: '' })
  }

  render() {
    const { baseUrl } = this.props
    return (
      <Autocomplete
        sx={{ width: '100%', maxWidth: 360 }}
        size='small'
        options={this.state.results}
        filterOptions={(x) => x}
        getOptionLabel={(option) => (typeof option === 'string' ? option : option.displayname || '')}
        isOptionEqualToValue={(a, b) => a.id === b.id}
        inputValue={this.state.inputValue}
        onInputChange={this.handleInputChange}
        onChange={this.handleSelect}
        value={null}
        blurOnSelect
        forcePopupIcon={false}
        clearOnBlur
        noOptionsText='No users found'
        renderOption={(props, option) => (
          <Box component='li' {...props} key={option.id} sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <Avatar
              src={option.avatar && option.avatar.url ? avatarUrl(baseUrl + option.avatar.url, 28) : undefined}
              sx={{ width: 28, height: 28 }}
            >
              {option.displayname && option.displayname[0]}
            </Avatar>
            <Typography variant='body2'>{option.displayname}</Typography>
          </Box>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder='Search users'
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <InputAdornment position='start'>
                  <Search fontSize='small' sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
              sx: { borderRadius: 999, bgcolor: 'rgba(22,21,29,0.04)', '& fieldset': { borderColor: 'transparent' } },
            }}
          />
        )}
      />
    )
  }
}
export default withRouter(Friends)
