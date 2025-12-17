import { Box } from '@chakra-ui/react'
import React from 'react'
import Navbar from './Component/Navbar'
import Mainarea from './Component/Mainarea/Mainarea'
import Section from './Component/Section/Section'
import Secondsection from './Component/Secondsection/Secondsection'

const App = () => {
  return (
    <Box>
     <Navbar />
     <Mainarea />
     <Section />
     <Secondsection />

    </Box>
  )
}

export default App