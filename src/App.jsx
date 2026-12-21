import React from 'react'
import Header from './component/Header'
import Main from './component/Main'
import Footer from './component/Footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-base-200/40">
      <Header />
      <main className="flex-1">
        <Main />
      </main>
      <Footer />
    </div>
  )
}

export default App
