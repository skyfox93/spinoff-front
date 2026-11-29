import React, { useEffect, useState } from 'react'
import { Alert, CircularProgress, Snackbar } from '@mui/material'
import { subscribe } from './apiStatus'

// Shows a notice while API requests are slow, which almost always means the
// backend dyno is waking up from sleep.
const BackendStatus = () => {
  const [reconnecting, setReconnecting] = useState(false)
  useEffect(() => subscribe(setReconnecting), [])

  return (
    <Snackbar open={reconnecting} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
      <Alert
        severity='info'
        variant='filled'
        icon={<CircularProgress size={18} color='inherit' />}
        sx={{ alignItems: 'center', boxShadow: 6 }}
      >
        Reconnecting to the server… this can take 10 - 15 seconds.
      </Alert>
    </Snackbar>
  )
}

export default BackendStatus
