import { useContext } from 'react'
import EventList from '../components/EventList'
import { FavoritesContext } from '../context/FavoritesContext'

export default function Favorites() {
    const { eventList } = useContext(FavoritesContext)
    const favoriteEvents = eventList.filter(event => event.isFavorite === true)

    return (
        <div>
            <h1>Избранное</h1>
            {favoriteEvents.length > 0 ? (
                <EventList events={favoriteEvents} />
            ) : (
                <p>Избранных пока нет</p>
            )}
        </div>
    )
}
