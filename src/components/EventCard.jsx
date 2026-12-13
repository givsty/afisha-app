import '../styles/event.css'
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
                <h2>{title}</h2>
                <p>{category}</p>
                <span>{date}</span>
                <span>{location}</span>
                <span>{description}</span>
                <button onClick={() => isFavoriteToggle(id)}>{!isFavorite ? "Добавить в избранное" : "Убрать из избранного"}</button>
                {isFavorite && 'В избранном'}
            </div>
        </div>
    )
}