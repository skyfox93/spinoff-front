import React from 'react'
import Avatar from 'react-avatar-edit'
import { Avatar as MuiAvatar, Box, Stack, Typography } from '@mui/material'

// Wraps react-avatar-edit with a label and a round preview of the crop.
const AvatarPicker = ({ preview, onCrop, onClose, label = 'Profile picture' }) => (
  <Box>
    <Typography variant='subtitle2' sx={{ mb: 1 }}>{label}</Typography>
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems='center'>
      <Box
        sx={{
          borderRadius: 2, overflow: 'hidden', border: '1px dashed', borderColor: 'divider',
          bgcolor: 'rgba(22,21,29,0.02)', '& label': { fontFamily: 'inherit !important', fontSize: '14px !important' },
        }}
      >
        <Avatar
          label='Click to choose a photo'
          width={260}
          height={160}
          imageWidth={260}
          onCrop={onCrop}
          onClose={onClose}
        />
      </Box>
      <MuiAvatar src={preview || undefined} sx={{ width: 80, height: 80 }} />
    </Stack>
  </Box>
)

export default AvatarPicker
