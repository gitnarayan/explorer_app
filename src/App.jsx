import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar.jsx'
import FileView from './components/FileView.jsx'
import Toolbar from './components/Toolbar.jsx'






function App() {
  return (
    <> 
    <Toolbar/>
    <div className="App">
      <Sidebar />
      <FileView />
      {/* <div>test</div> */}
    </div>
     </>
  )
}

export default App
