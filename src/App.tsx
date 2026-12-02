import { useEffect } from 'react'
import { CinematicSequence } from './components/CinematicSequence'
import { StudioPage } from './components/StudioPage'

function App() {
  useEffect(() => {
    document.getElementById('boot-fallback')?.remove()
  }, [])

  return <>
    <CinematicSequence />
    <main className="cinematic-site" id="main-content">
      <StudioPage />
    </main>
  </>
}

export default App
