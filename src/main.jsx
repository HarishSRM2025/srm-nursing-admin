import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

const nativeFetch = window.fetch.bind(window)
window.fetch = (input, init = {}) => {
  const requestUrl = typeof input === 'string' || input instanceof URL ? input : input.url
  const isApiRequest = new URL(requestUrl, window.location.href).pathname.startsWith('/api/') || String(requestUrl).includes('/api/')
  if (!isApiRequest) return nativeFetch(input, init)

  const method = (init.method || (input instanceof Request ? input.method : 'GET')).toUpperCase()
  const headers = new Headers(input instanceof Request ? input.headers : undefined)
  new Headers(init.headers || {}).forEach((value, name) => headers.set(name, value))
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const csrfToken = sessionStorage.getItem('srm_admin_csrf')
    if (csrfToken) headers.set('X-CSRF-Token', csrfToken)
  }
  return nativeFetch(input, { ...init, headers, credentials: 'include' })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
