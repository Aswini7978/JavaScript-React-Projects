import { useEffect, useState } from "react"

function App() {
  const [ipAddress, setIpAddress] = useState("")

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_APP_URL

    fetch(apiUrl)
      .then((response) => response.text())
      .then((data) => {
        setIpAddress(data)
      })
      

  }, [])

  return (
    <>
      <h1>Welcome to Your App</h1>
      <h2>{ipAddress}</h2>
    </>
  )
}

export default App