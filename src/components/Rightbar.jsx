import { Avatar, AvatarGroup, ImageList, ImageListItem, Typography } from '@mui/material'
import Box from '@mui/material/Box'
import React from 'react'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';

const Rightbar = () => {
  return (
<Box flex={2}  sx={{display:{xs: "none", sm: "block"}}}>
  <Box position={"sticky"} width={380}>
    <Typography variant='h6' fontWeight={100}>Online Friends</Typography>
    <AvatarGroup max={7}>
  <Avatar alt="Remy Sharp" src="https://t3.ftcdn.net/jpg/01/97/11/76/360_F_197117649_MYVpw74AYw4FmgDGC1tyM7G1xMavIShU.jpg" />
  <Avatar alt="Travis Howard" src="https://img.freepik.com/free-photo/close-up-portrait-handsome-smiling-young-man-white-t-shirt-blurry-outdoor-nature_176420-6305.jpg?semt=ais_hybrid&w=740&q=80" />
  <Avatar alt="Cindy Baker" src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?cs=srgb&dl=pexels-italo-melo-881954-2379004.jpg&fm=jpg" />
  <Avatar alt="Agnes Walker" src="https://i.pinimg.com/736x/9a/21/2b/9a212b50601e724a3bc5bc3881a6c006.jpg" />
  <Avatar alt="Trevor Henderson" src="https://img.freepik.com/free-photo/portrait-handsome-smiling-stylish-hipster-lambersexual-model-sexy-man-dressed-tshirt-jeans-fashion-male-isolated-blue-wall-studio_158538-26731.jpg?semt=ais_hybrid&w=740&q=80" />
  <Avatar alt="Cindy Baker" src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?cs=srgb&dl=pexels-italo-melo-881954-2379004.jpg&fm=jpg" />
  <Avatar alt="Agnes Walker" src="https://i.pinimg.com/736x/9a/21/2b/9a212b50601e724a3bc5bc3881a6c006.jpg" />
  <Avatar alt="Trevor Henderson" src="" />
  <Avatar alt="Cindy Baker" src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?cs=srgb&dl=pexels-italo-melo-881954-2379004.jpg&fm=jpg" />
  <Avatar alt="Agnes Walker" src="https://i.pinimg.com/736x/9a/21/2b/9a212b50601e724a3bc5bc3881a6c006.jpg" />
  <Avatar alt="Trevor Henderson" src="https://img.freepik.com/free-photo/portrait-handsome-smiling-stylish-hipster-lambersexual-model-sexy-man-dressed-tshirt-jeans-fashion-male-isolated-blue-wall-studio_158538-26731.jpg?semt=ais_hybrid&w=740&q=80" />
</AvatarGroup>
<Typography variant='h6' fontWeight={100} mt={2} mb={2}>Latest Photos</Typography>
<ImageList cols={3} rowHeight={100} gap={5}>
  <ImageListItem>
      <img src='https://lh3.googleusercontent.com/SVjHnzqF8Fvx4NUgJOExvhAbJYQ7RYuDAFylE22ayWQ74LGEHnnb1ekhC8LpgdkblMPrh8-KEAeOR8BK3400sWtohXpzaSDTjSg=e365-pa-nu-s0' alt=''/>
  </ImageListItem>
  <ImageListItem>
      <img src='https://images.pexels.com/photos/1557652/pexels-photo-1557652.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500' alt=''/>
  </ImageListItem>
  <ImageListItem>
      <img src='https://render.fineartamerica.com/images/rendered/medium/print/6/8/break/images-medium-5/awesome-solitude-bess-hamiti.jpg' alt=''/>
  </ImageListItem>
  <ImageListItem>
      <img src='https://posterjack.ca/cdn/shop/articles/Tips_for_Taking_Photos_at_the_Beach_55dd7d25-11df-4acf-844f-a5b4ebeff4df.jpg?v=1738158629&width=1500' alt=''/>
  </ImageListItem>
  <ImageListItem>
      <img src='https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp' alt=''/>
  </ImageListItem>
  <ImageListItem>
      <img src='https://media.istockphoto.com/id/1550071750/photo/green-tea-tree-leaves-camellia-sinensis-in-organic-farm-sunlight-fresh-young-tender-bud.jpg?s=612x612&w=0&k=20&c=RC_xD5DY5qPH_hpqeOY1g1pM6bJgGJSssWYjVIvvoLw=' alt=''/>
  </ImageListItem>
  <ImageListItem>
      <img src='https://png.pngtree.com/thumb_back/fh260/background/20240522/pngtree-abstract-cloudy-background-beautiful-natural-streaks-of-sky-and-clouds-red-image_15684333.jpg' alt=''/>
  </ImageListItem>
  <ImageListItem>
      <img src='https://imgv3.fotor.com/images/blog-cover-image/a-shadow-of-a-boy-carrying-the-camera-with-red-sky-behind.jpg' alt=''/>
  </ImageListItem>
  <ImageListItem>
      <img src='https://www.befunky.com/images/wp/wp-2025-09-Color-Accent-Featured-A.png?auto=avif,webp&format=jpg&width=1136&crop=16:9' alt=''/>
  </ImageListItem>
</ImageList>
<Typography variant='h6' fontWeight={100} mt={2} mb={2}> Latest conversation</Typography>
<List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        </ListItemAvatar>
        <ListItemText
          primary="Brunch this weekend?"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                sx={{ color: 'text.primary', display: 'inline' }}
              >
                Ali Connors
              </Typography>
              {" — I'll be in your neighborhood doing errands this…"}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        </ListItemAvatar>
        <ListItemText
          primary="Summer BBQ"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                sx={{ color: 'text.primary', display: 'inline' }}
              >
                to Scott, Alex, Jennifer
              </Typography>
              {" — Wish I could come, but I'm out of town this…"}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
        </ListItemAvatar>
        <ListItemText
          primary="Oui Oui"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                sx={{ color: 'text.primary', display: 'inline' }}
              >
                Sandra Adams
              </Typography>
              {' — Do you have Paris recommendations? Have you ever…'}
            </React.Fragment>
          }
        />
      </ListItem>
    </List>
  </Box>
</Box>  )
}

export default Rightbar