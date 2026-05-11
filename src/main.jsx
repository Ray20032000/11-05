import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App API="http://localhost:5000" />
    </StrictMode>,
)
