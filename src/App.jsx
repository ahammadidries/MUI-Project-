import Box from "@mui/material/Box"
import Rightbar from "./components/Rightbar"
import Feed from "./components/Feed"
import Sidebar from "./components/Sidebar"
import Stack from "@mui/material/Stack"
import Navbar from "./components/Navbar"
import Add from "./components/Add"


function App() {
  return (
    <>
   <Box>
    <Navbar/>
      <Stack direction={"row"} spacing={2} justifyContent={"space-between"} >
        <Sidebar/>
        <Feed/>
        <Rightbar/>
      </Stack>
    </Box>
    <Add/>
    </>
  )
}

export default App
