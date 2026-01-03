import Sidebar from './components/Sidebar.jsx'
import FileView from './components/FileView.jsx'
import Toolbar from './components/Toolbar.jsx'
import './App.css'

function App() {
  return (
    <div className="App">
      <Toolbar />
      <div className="app-content">
        <Sidebar />
        <FileView />
      </div>
    </div>
  )
}

export default App
