import { CinematicSequence } from './components/CinematicSequence'
import { StudioPage } from './components/StudioPage'

function App() {
  return <>
    <CinematicSequence />
    <main className="cinematic-site" id="main-content">
      <StudioPage />
    </main>
  </>
}

export default App
