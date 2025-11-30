import React from 'react'
import { TopBar } from './components/layout/TopBar'
import { Sidebar } from './components/layout/Sidebar'
import { MapView } from './components/map/MapView'

const App: React.FC = () => {
  return (
    <div className="flex h-screen flex-col bg-slate-950 text-slate-100">
      <TopBar />
      <main className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar />
        <section className="flex-1">
          <MapView />
        </section>
      </main>
    </div>
  )
}

export default App
