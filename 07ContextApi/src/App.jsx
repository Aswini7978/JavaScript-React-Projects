import UserContextProvider from "./Context/UserContextProvider"
import Login from "./Components/Login"
import Profile from "./Components/Profile"


function App() {
  

  return (
    <UserContextProvider>
    <h1 className='p-4 bg-green-700 '>React ContextApi</h1>  
    <Login/>
    <Profile/>
    </UserContextProvider>
  )
}

export default App
