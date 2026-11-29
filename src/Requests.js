import React from 'react'
import { Badge, Box, Button, IconButton, Popover, Stack, Typography } from '@mui/material'
import { PersonAdd } from '@mui/icons-material'
import adapter from './Adapter'

// Follow requests waiting on the current user. Not currently shown in the nav.
class Requests extends React.Component {
  state = {
    requesting: [],
    anchor: null,
  }

  acceptRequest = (followerId) => {
    adapter.acceptFollow(this.props.userId, followerId, this.props.token)
    const requesting = this.state.requesting.map(user =>
      user.id === followerId ? { ...user, accepted: true } : user
    )
    this.setState({ requesting })
  }

  componentDidMount() {
    adapter.getRequests(this.props.userId, this.props.token).then(
      requests => this.setState({ requesting: Array.isArray(requests) ? requests : [] })
    )
  }

  render() {
    const pending = this.state.requesting.filter(user => !user.accepted).length
    return (
      <>
        <IconButton onClick={(e) => this.setState({ anchor: e.currentTarget })} aria-label='Follow requests'>
          <Badge badgeContent={pending} color='secondary'>
            <PersonAdd />
          </Badge>
        </IconButton>
        <Popover
          open={Boolean(this.state.anchor)}
          anchorEl={this.state.anchor}
          onClose={() => this.setState({ anchor: null })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Box sx={{ p: 2, minWidth: 260 }}>
            <Typography variant='subtitle2' sx={{ mb: 1 }}>Follow requests</Typography>
            {this.state.requesting.length === 0 ? (
              <Typography variant='body2' color='text.secondary'>No requests right now.</Typography>
            ) : this.state.requesting.map(user =>
              <Stack key={user.id} direction='row' alignItems='center' justifyContent='space-between' spacing={2} sx={{ py: 0.5 }}>
                <Typography variant='body2'>{user.displayname}</Typography>
                <Button size='small' variant={user.accepted ? 'text' : 'contained'} disabled={user.accepted} onClick={() => this.acceptRequest(user.id)}>
                  {user.accepted ? 'Accepted' : 'Accept'}
                </Button>
              </Stack>
            )}
          </Box>
        </Popover>
      </>
    )
  }
}
export default Requests
