import EventCard from './EventCard'
import FavoriteFilter from './FavoriteFilter'

export default function EventList ({events, isFavoriteToggle, sortEvents,sortOptions}) {
    return (
        <div className="event-block">
            <>
                <FavoriteFilter sortEvents={sortEvents} sortOptions={sortOptions}/>
                {events.map((event) => <EventCard
                    key={event.id}
                    {...event}
                    isFavoriteToggle={isFavoriteToggle}
                />)}
            </>
        </div>
    )
}