import { hydrate, mount } from 'svelte'
import './app.css'
import App from './App.svelte'

const target = document.getElementById('app')!
export default (target.firstChild ? hydrate : mount)(App, { target })
