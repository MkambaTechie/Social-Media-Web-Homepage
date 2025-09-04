import React, { useState } from 'react' 
import { Fab, Tooltip, Typography, Modal, Box, styled, Avatar, TextField, Stack } from '@mui/material'
// import{ AddIcon} from '@mui/material'
import { Button, ButtonGroup } from 'react-bootstrap';
import { DateRange, EmojiEmotions, Image, PersonAdd, PostAdd, VideoCameraBack } from '@mui/icons-material';
import AVI3 from "/src/assets/mimi.png"

const StyledModal = styled(Modal) ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
});

const UserBox = styled(Box) ({
    display: "flex",
    alignItems: "center",
    gap: "10px"
})

const Add = () => {
    const [open, setOpen] = useState(false)


  return (
     <>
     <Tooltip
     onClick={e => setOpen(true)}
     title="Delete" sx={{position: "fixed", bottom: 20, left:{xs:"calc(50% - 25px)", md: 30}}}>
        <Fab color='primary' aria-label='add'>
            <PostAdd />

        </Fab>

     </Tooltip>

     <StyledModal
     open={open}
     onClose={e => setOpen(false)}
     aria-labelledby="modal-modal-title"
     aria-describedby="modal-modal-title"
     >

        <Box width={400} height={280} bgcolor="background.default" p={3} borderRadius={5}>
          <Typography variant='h6' color="gray" textAlign="center">Create Post</Typography>

          <UserBox>
          <Avatar src={AVI3} sx={{width: 30, height: 30}} /> 
          <Typography fontWeight={500} variant='span' color="text.primary">Athuman Mkamba</Typography>
          </UserBox>

          <TextField 
          sx={{width: '100%'}}
          id="standard-multiline-static"
          multiline
          rows={3}
          placeholder="What's your thought ?"
          variant="standard"

           />

           <Stack direction='row' gap='1' mt={2} mb={3}>
            <EmojiEmotions color="primary"/>
            <Image color="secondary"/>
            <VideoCameraBack color="success"/>
            <PersonAdd color="error"/>

           </Stack>

           <ButtonGroup
           fullWidth
            color="text.primary"
           variant="contained"
           aria-label='outlined primary button group'
           >
            <Button>Post</Button>
            <Button sx={{width: "100px"}}>
               
                <DateRange />
            </Button>
           </ButtonGroup>

        </Box>

     </StyledModal>





     </>
  )
}

export default Add