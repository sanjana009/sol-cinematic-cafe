import { lazy, Suspense, useEffect } from 'react'
import { StudioPage } from './components/StudioPage'

const CinematicSequence = lazy(() => import('./components/CinematicSequence').then(({ CinematicSequence }) => ({ default: CinematicSequence })))

function App() {
  const isPhone = window.matchMedia('(max-width: 760px)').matches

  useEffect(() => {
    document.getElementById('boot-fallback')?.remove()
  }, [])

  return <>
    {!isPhone && <Suspense fallback={null}><CinematicSequence /></Suspense>}
    <main className="cinematic-site" id="main-content">
      <StudioPage />
    </main>
  </>
}

export default App
