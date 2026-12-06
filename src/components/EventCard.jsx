export default function EventCard ({ title, date, location, category, description }) {
    return (
        <div className="event-card">
            <h2>{title}</h2>
            <p>{category}</p>
            <span>{date}</span>
            <span>{location}</span>
            <span>{description}</span>
        </div>
    )
}