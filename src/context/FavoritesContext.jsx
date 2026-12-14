/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useState } from 'react'
import { events } from '../data/events'
import { Snackbar } from '@mui/material'

export const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
    const [eventList, setEventList] = useState(events)
    const [toast, setToast] = useState({ id: 0, message: '', open: false })

    const showToast = (message) => {
        setToast(previous => ({
            id: previous.id + 1,
            message,
            open: true,
        }))
    }
    
    const isFavoriteToggle = useCallback((id) => {
        setEventList(previousEvents =>
            previousEvents.map(event =>
                event.id === id
                    ? { ...event, isFavorite: !event.isFavorite }
                    : event
            )
        )
    }, [])

    const value = { eventList, isFavoriteToggle, addEvent, showToast }
    
    function addEvent(newEvent) {
        setEventList(previousEvents => [...previousEvents, newEvent])
    }

    return (
        <FavoritesContext.Provider value={value}>
            {children}
            <Snackbar
                key={toast.id}
                open={toast.open}
                message={toast.message}
                autoHideDuration={3000}
                onClose={(_, reason) => {
                    if (reason === 'clickaway') return
                    setToast(previous => ({ ...previous, open: false }))
                }}
            />
        </FavoritesContext.Provider>
    )
}

