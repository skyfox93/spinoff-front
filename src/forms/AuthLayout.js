import React from 'react'
import { Box, Container, Paper, Stack, Typography } from '@mui/material'
import { AutoAwesome, CallSplit, PhotoCamera } from '@mui/icons-material'

const steps = [
  { icon: <PhotoCamera />, text: 'You post photos' },
  { icon: <AutoAwesome />, text: 'Your friends edit copies, called spinoffs' },
  { icon: <CallSplit />, text: 'Those copies show up on your profile' },
]

// Two-column page used by sign in and sign up: a pitch on the left, the form on the right.
const AuthLayout = ({ title, subtitle, children }) => (
  <Container maxWidth='lg' sx={{ py: { xs: 4, md: 8 } }}>
    <Box sx={{ display: 'grid', gap: { xs: 4, md: 6 }, gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' }, alignItems: 'start' }}>
      <Box sx={{ pt: { md: 6 }, position: { md: 'sticky' }, top: { md: 120 } }}>
        <Typography
          variant='h2'
          component='p'
          sx={{
            fontSize: { xs: 40, md: 56 },
            lineHeight: 1.05,
            mb: 2,
            background: 'linear-gradient(135deg, #5b4cf5 0%, #ff5c8a 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Welcome to Spinoff
        </Typography>
        <Typography variant='h6' component='p' color='text.secondary' sx={{ fontWeight: 400, mb: 4 }}>
          A photo feed where your friends remix what you share.
        </Typography>
        <Stack spacing={2}>
          {steps.map((step, i) => (
            <Stack key={i} direction='row' spacing={2} alignItems='center'>
              <Box
                sx={{
                  width: 40, height: 40, borderRadius: '12px', display: 'grid', placeItems: 'center',
                  bgcolor: 'rgba(91,76,245,0.1)', color: 'primary.main', flexShrink: 0,
                }}
              >
                {step.icon}
              </Box>
              <Typography sx={{ fontWeight: 500 }}>{step.text}</Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
      <Paper variant='outlined' sx={{ p: { xs: 3, sm: 5 }, boxShadow: '0 12px 40px rgba(16,24,40,0.08)' }}>
        <Typography variant='h4' component='h1'>{title}</Typography>
        {subtitle ? <Typography color='text.secondary' sx={{ mt: 0.5 }}>{subtitle}</Typography> : null}
        <Box sx={{ mt: 3 }}>{children}</Box>
      </Paper>
    </Box>
  </Container>
)

export default AuthLayout
