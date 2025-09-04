import React from "react"; 
import { useState } from "react";
import { Stack, Box, createTheme, ThemeProvider } from "@mui/material";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Feed from "./components/Feed";
import Rightbar from "./components/Rightbar";
import Add from "./components/Add";

const App = () => {

   

  const [mode, setMode] = useState("light")

  const darkTheme = createTheme ({
    palette: {
      mode: mode
    }
  })



return (

  // MUI

   <ThemeProvider theme={darkTheme}>
  

  <Box bgcolor="background.default" color="text.primary">

  <Navbar />

    <Stack direction="row" spacing={2} justifyContent="space-between">

  <Sidebar setMode={setMode} mode={mode}/>
  <Feed />
  <Rightbar />

    </Stack>
    <Add />
  </Box>

  </ThemeProvider>

);
};




export default App;