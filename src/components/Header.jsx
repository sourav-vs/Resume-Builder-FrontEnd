import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Logo from '../assets/logo.png'
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';

function Header() {
  const about="sdfjgsijgdbfgighiufghisdfhgiusehruighui"
  return (
    <>
      <Box sx={{ flexGrow: 1,position: 'fixed',width:'100%',top:"0" }}>
        <AppBar position="static" sx={{ backgroundColor: 'black' }}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <img src={Logo} alt="" width={'50px'} />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
             <Link className='text-light text-decoration-none fw-bold' to={'/'}> rBuilder</Link>
            </Typography>
            <Tooltip title={about}>
              <Button sx={{fontWeight:'bold'}} color="inherit">About US</Button>
            </Tooltip>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  )
}

export default Header