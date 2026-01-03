import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux';
import {store} from './app/store.js';
import './index.css'
import "./styles.css"
import App from './App.jsx'
// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>,
)
