import { useParams } from "react-router-dom"
import EventCard from "../components/EventCard"

export default function EventDetails({ events }) {
    const { id } = useParams()
    const event = events.find(item => String(item.id) === id)

    if (!event) return <h1>Мероприятие не найдено</h1>

    return (
        <EventCard id={event.id} />
    )
}
