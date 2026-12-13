import EventList from '../components/EventList'
import EventForm from '../components/EventForm'
import FavoriteFilter from '../components/FavoriteFilter'
import OrganizationList from '../components/OrganizationList'

export default function Home({
    eventList,
    currentEvents,
    errors,
    eventValue,
    handleSubmit,
    addEvents,
    sortEvents,
    sortOptions,
    isFavoriteToggle,
    retryResponse,
    organizers,
    isLoadingOrganizers,
    errorsApi,
}) {
    return (
        <div className="content">
            {eventList.length > 0 ? (
                <>
                    <h1>Afisha - ближайшие мероприятия - {currentEvents.length}</h1>
                    <p>Показано: {currentEvents.length} из {eventList.length}</p>
                    <div className="wrapper-content">
                        <div className="event-controls">
                            <EventForm
                                errors={errors}
                                eventValue={eventValue}
                                handleSubmit={handleSubmit}
                                addEvents={addEvents}
                            />
                            <FavoriteFilter
                                sortEvents={sortEvents}
                                sortOptions={sortOptions}
                            />
                        </div>
                        <EventList
                            events={currentEvents}
                            isFavoriteToggle={isFavoriteToggle}
                        />
                        <OrganizationList
                            retryResponse={retryResponse}
                            organizers={organizers}
                            isLoadingOrganizers={isLoadingOrganizers}
                            errorsApi={errorsApi}
                        />
                    </div>
                </>
            ) : (
                <h1>Нет мероприятий</h1>
            )}
        </div>
    )
}
