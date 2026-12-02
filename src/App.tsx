import { useEffect } from 'react'
import { StudioPage } from './components/StudioPage'

function App() {
  useEffect(() => {
    document.getElementById('boot-fallback')?.remove()
  }, [])

  return <>
    <main className="cinematic-site" id="main-content">
      <StudioPage />
    </main>
  </>
}

export default App
