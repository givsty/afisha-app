import '../styles/event.css'
import { Link } from 'react-router-dom'
export default function EventCard ({
    title,
    date,
    location,
    category,
    description,
    isFavorite,
    id,
    isFavoriteToggle
}) {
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
