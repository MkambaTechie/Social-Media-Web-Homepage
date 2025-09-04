import React, { useState } from 'react'
import { AppBar, Avatar, Badge, InputBase, MenuItem, styled, Toolbar, Typography, Menu } from '@mui/material'
import { Earbuds, Mail, Notifications } from '@mui/icons-material';
import AVI from "/src/assets/mimi.png"
 
 
 

const StyledToolbar = styled(Toolbar) ({
  display: "flex",
  justifyContent: "space-between",
});

const Search = styled("div") (({theme}) => ({
  backgroundColor: "white",
  padding: "0 10px",
  borderRadius: theme.shape.borderRadius,
  width: "40%"
}));

const Icons = styled("Box") (({theme}) => ({
   display: "none", alignItems:"center",  gap:"28px" , [theme.breakpoints.up("sm")] : {
    display: "flex"
   }
}));

const UserBox = styled("Box") (({theme}) => ({
  display: "flex", alignItems:"center",  gap:"10px" , [theme.breakpoints.up("sm")] : {
    display: "none"
    }
}));

const Navbar = () => {
const [open, setOpen] = useState(false)

  return (
     <AppBar position='sticky'>
      <StyledToolbar> 
        <Typography variant='h6' sx={{display: {xs: "none", sm: "block"}}}>MKAMBA TECH</Typography>

        <Earbuds bgcolor='white 'sx={{display: {xs: "block", sm: "none"}}} /> 

        <Search><InputBase placeholder='search...' /></Search>
        <Icons> 
          <Badge badgeContent={4} color='error'>
            <Mail />
            
          </Badge>

          <Badge badgeContent={2} color='error'>
            <Notifications />
            
          </Badge>

          <Avatar sx={{width:30, height:30}} src={AVI}  onClick={e => setOpen(true)} />
        </Icons>

        <UserBox onClick={e => setOpen(true)}>
          <Avatar sx={{width:30, height:30}} src={AVI}  />

          <Typography variant='span'>Mkamba A</Typography>
        </UserBox>


      </StyledToolbar>

      <Menu
      id="demo-positioned-menu"
      aria-labelledby="demo-positioned-button"
      open={open}
      onClose={(e) => setOpen(false)} 
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}

        transformrOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      >
        <MenuItem>Profile</MenuItem>
         <MenuItem>My account</MenuItem>
          <MenuItem>Logout</MenuItem>

      </Menu>
     </AppBar>
  )
}

export default Navbar 