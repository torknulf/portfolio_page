import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import punkIcon from './assets/PunkIcon.png'
import sammerGuy from './assets/Sammer_Guy.png'
import earfbound from './assets/eatfbound.jpg'
import './App.css'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import ResponsiveAppBar from './ResponsiveAppBar'
import BoxSx from './BoxSx'
import StandardImageList from './ImageList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <> 

    
    <div class = "header-navbar" >
    <ResponsiveAppBar/>
    </div>

    <img src={earfbound} class="background_img"  />
    
    <div>
      
   

   <Box sx = {{marginTop: '42vh', height: '10vh', justifyContent: 'center', display: 'flex', alignContent: 'center', alignItems: 'center'}}>
     
     <Link href="https://vite.dev" target = "_blank">
      <img src={viteLogo} className="logo" alt="Vite logo" />
     </Link>
     
     <Link href="https://react.dev" target = "_blank">

      <img src={reactLogo} className="logo react" alt="React logo" />
     </Link>

    
   </Box>

    <Box class = "centered" sx = {{height: '20vh', marginBottom: '5vh'}}>

      <h1>Vite + React</h1>    
    


   </Box>
      
        <p class = "centered" >
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>

      <p class = "centered" >
        Click on the Vite and React logos to learn more
      </p>

    </div>


<BoxSx>
  <Box justifyContent = "center">
   <img src={sammerGuy}  />

      <p class = "centered" >
        There he is
      </p>
  </Box>


</BoxSx>


    </>
  )



  
}

export default App
