 import React from 'react'
 import { List, AvatarGroup, Avatar,  Box, Typography, ImageList, ImageListItem, ListItem, ListItemAvatar, ListItemText, Divider } from '@mui/material'
 import Image from "/src/assets/work5.png"
 import Image1 from "/src/assets/work6.png"
 import Image2 from "/src/assets/work7.png"
 import AVI from "/src/assets/seller-01.png"
 import AVI1 from "/src/assets/seller-02.png"
 import AVI2 from "/src/assets/seller-03.png"
 import AVI3 from "/src/assets/mimi.png"
 
 const Rightbar = () => {
   return (
    <Box flex={2} p={2} sx={{display: {xs: "none", sm: "block"}}}>
       <Box position="fixed">
        <Typography variant='h6' fontWeight={100}>Online Friends</Typography>

        <AvatarGroup max={4}>


        <Avatar src={AVI} sx={{bgcolor: "red"}} aria-label='recipe'></Avatar>
        <Avatar src={AVI1} sx={{bgcolor: "green"}} aria-label='recipe'></Avatar>
        <Avatar src={AVI2} sx={{bgcolor: "blue"}} aria-label='recipe'></Avatar> 
        <Avatar sx={{bgcolor: "red"}} aria-label='recipe'>AM</Avatar> 
        <Avatar  />   
        </AvatarGroup>

        <Typography variant='h6' fontWeight={100} mt={2} mb={2}>Latest Photos</Typography>

        <ImageList cols={3} rowHeight={100} gap={5}>
          <ImageListItem>
          <img src={Image}  alt='work7' /> 
          </ImageListItem>

          <ImageListItem>
          <img src={Image1} alt='work5' /> 
          </ImageListItem>

          <ImageListItem>
          <img src={Image2} alt='work4' /> 
          </ImageListItem>

        </ImageList>

        <Typography variant='h6' fontWeight={100} mt={2}>Latest Conversations</Typography>

        <List sx={{width: '100%', maxWidth: 360, bgcolor: 'background.paper'}}>
          <ListItem alignItems='flex-start'>
            <ListItemAvatar>
            <Avatar src={AVI2} sx={{bgcolor: "red"}} aria-label='avi'></Avatar> 
            </ListItemAvatar>
            <ListItemText
            primary='How are you Buddha?'
            secondary={
              <React.Fragment>
              <Typography
              sx={{display: 'inline'}}
              component="span"
              variant='body2' 
              color="text.primary"
              >
                to Athuman,  Mkamba
              </Typography>
              {"- Is Coding easy ?"}

              </React.Fragment>
            }
            >
               
            </ListItemText>

          </ListItem>
          <Divider variant='inset' component="li"  />

          <ListItem alignItems='flex-start'>
            <ListItemAvatar>
            <Avatar src={AVI1} sx={{bgcolor: "green"}} aria-label='avi'></Avatar> 
            </ListItemAvatar>
            <ListItemText
            primary='Hello Bros'
            secondary={
              <React.Fragment>
              <Typography
              sx={{display: 'inline'}}
              component="span"
              variant='body2' 
              color="text.primary"
              >
                to Athuman,  Mkamba
              </Typography>
              {"- I want to start coding"}

              </React.Fragment>
            }
            >
               
            </ListItemText>

          </ListItem>

          <Divider variant='inset' component="li"  />

          <ListItem alignItems='flex-start'>
            <ListItemAvatar>
            <Avatar src={AVI3} sx={{bgcolor: "red"}} aria-label='recipe'>AM</Avatar> 
            </ListItemAvatar>
            <ListItemText
            primary='Hey Budda'
            secondary={
              <React.Fragment>
              <Typography
              sx={{display: 'inline'}}
              component="span"
              variant='body2' 
              color="text.primary"
              >
                to Athuman,  Mkamba,
              </Typography>
              {"- Help me roadmap for frontend journey"}

              </React.Fragment>
            }
            >
               
            </ListItemText>

          </ListItem>


        </List>

       </Box>
    </Box>
   )
 }
 
 export default Rightbar