/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useState } from 'react'
import { events } from '../data/events'

export const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
    const [eventList, setEventList] = useState(events)

    const isFavoriteToggle = useCallback((id) => {
        setEventList(previousEvents =>
            previousEvents.map(event =>
                event.id === id
                    ? { ...event, isFavorite: !event.isFavorite }
                    : event
            )
        )
    }, [])

    function addEvent(newEvent) {
        setEventList(previousEvents => [...previousEvents, newEvent])
    }

    const value = { eventList, isFavoriteToggle, addEvent }

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    )
}

