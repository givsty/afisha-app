import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import theme from './theme/theme.js'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <StrictMode>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <App /> 
            </ThemeProvider>
        </StrictMode>
    </BrowserRouter>
)
