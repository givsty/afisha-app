import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FavoritesContext } from '../context/FavoritesContext'
import { memo } from 'react'
import '../styles/event.css'

function EventCard({ id }) {
    const { eventList, isFavoriteToggle } = useContext(FavoritesContext)
    const event = eventList.find(item => item.id === id)

    if (!event) return null

    const {
        title,
        date,
        location,
        category,
        description,
        isFavorite
    } = event

    return (
        <div className="event-card">
            <div className="wrapper">
                <Link to={`/events/${id}`}>
                    <h2>{title}</h2>
                    <p>{category}</p>
                    <span>{date}</span>
                    <span>{location}</span>
                    <span>{description}</span>
                </Link>
                <button onClick={() => isFavoriteToggle(id)}>
                    {!isFavorite ? "Добавить в избранное" : "Убрать из избранного"}
                </button>
                {isFavorite && 'В избранном'}
            </div>
        </div>
    )
}

export default memo(EventCard)