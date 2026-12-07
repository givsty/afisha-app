import EventCard from './EventCard'
import FavoriteFilter from './FavoriteFilter'

export default function EventList ({events, isFavoriteToggle, sortEvents, sortOptions}) {
    return (
        <div className="event-block">
            <FavoriteFilter sortEvents={sortEvents} sortOptions={sortOptions}/>
            {events.length === 0 ? (
                <h2>Нет мероприятий по этому фильтру</h2>
            ) : (
                events.map(event => (
                    <EventCard
                        key={event.id}
                        {...event}
                        isFavoriteToggle={isFavoriteToggle}
                    />
                ))
            )}
        </div>
    )
}
