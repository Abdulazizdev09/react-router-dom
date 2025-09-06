import { Box, Container, Typography } from '@mui/material'
import React from 'react'

function App() {
  return (
    <Container sx={{ background: "tomato" }}>
      <Typography variant='h2'>Hello</Typography>
      <Box sx={{ p: 1, m: 1 }}>BOX</Box>
    </Container>
  )
}

export default App