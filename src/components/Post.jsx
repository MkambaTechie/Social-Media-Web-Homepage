import React from 'react'
import { Card, CardHeader, IconButton, Avatar, CardMedia, CardContent, Typography, CardActions, Checkbox } from '@mui/material'
import { Favorite, FavoriteBorder, MoreVert, Share } from '@mui/icons-material';
import Image from "/src/assets/work1.png"

const Post = () => {
    return (
     
            <Card sx={{margin: 5}}>
                <CardHeader
                avatar = {
                <Avatar image={Image} sx={{bgcolor: "red"}} aria-label='recipe'>AM</Avatar> 
                }

                action = {
                    <IconButton aria-label='settings'>
                        <MoreVert />
                    </IconButton>
                }

                title="Chemicals preservation"
                subbheader="January 01, 2025"

                
                
                />

                <CardMedia 
                component = "img"
                height="194" 
                image={Image} 
                alt='pp'
                />

                <CardContent>
                    <Typography variant='body2' color='text.secondary'>
                        Lorem ipsum dolor sit amet consectetur, 
                        adipisicing elit. Quas, qui voluptatum fugit repellat numquam officia esse architecto autem similique, 
                        culpa voluptatibus voluptates nesciunt consequatur reiciendis aperiam pariatur rerum. Quos, doloremque.
                    </Typography>
                    
                    </CardContent> 

                     <CardActions disableSpacing>
                              <IconButton aria-label='add to favorites'>
                              <Checkbox icon={<FavoriteBorder />} checkedIcon={<Favorite sx={{color:"red"}} />} />
                              </IconButton>
                    
                              <IconButton aria-label='share'>
                              <Share />
                              </IconButton>
                              
                    
                            </CardActions>





            </Card>


 
    );
};

export default Post;