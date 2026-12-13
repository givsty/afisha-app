import EventCard from './EventCard'

export default function EventList({ events }) {
    return (
        <div className="event-block">
            {events.length === 0 ? (
                <h2>Нет мероприятий по этому фильтру</h2>
            ) : (
                events.map(event => (
                    <EventCard
                        key={event.id}
                        id={event.id}
                    />
                ))
            )}
        </div>
    )
}
