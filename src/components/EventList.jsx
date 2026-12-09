import EventCard from './EventCard'
import EventForm from './EventForm'
import FavoriteFilter from './FavoriteFilter'

export default function EventList ({events, isFavoriteToggle, sortEvents, sortOptions, eventValue, addEvents, handleSubmit, errors}) {
    return (
        <div className="event-block">
            <EventForm
                errors={errors}
                eventValue={eventValue}
                addEvents={addEvents}
                handleSubmit={handleSubmit}
            />
            <FavoriteFilter
                sortEvents={sortEvents}
                sortOptions={sortOptions}
            />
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
