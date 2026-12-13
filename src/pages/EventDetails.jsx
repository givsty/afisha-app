import { useParams } from "react-router-dom"

export default function EventDetails({ events }) {
    const { id } = useParams()
    const event = events.find(item => String(item.id) === id)

    if (!event) return <h1>Мероприятие не найдено</h1>

    return (
        <article>
            <h1>{event.title}</h1>
            <p>{event.date} · {event.location}</p>
            <p>{event.description}</p>
        </article>
    )
}