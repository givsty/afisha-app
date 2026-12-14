import { useContext, useMemo } from 'react'
import EventList from '../components/EventList'
import EventForm from '../components/EventForm'
import FavoriteFilter from '../components/FavoriteFilter'
import OrganizationList from '../components/OrganizationList'
import { FavoritesContext } from '../context/FavoritesContext'

export default function Home({
    selectedSort,
    errors,
    eventValue,
    handleSubmit,
    addEvents,
    sortEvents,
    sortOptions,
    retryResponse,
    organizers,
    isLoadingOrganizers,
    errorsApi,
}) {
    const { eventList } = useContext(FavoritesContext)
    const currentEvents = useMemo(() =>
        eventList.filter(event => {
            if (selectedSort === 'all') return true
            if (selectedSort === 'favorite') return event.isFavorite === true
            return event.category === selectedSort
        }), [eventList, selectedSort])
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
                                selectedSort={selectedSort}
                                sortEvents={sortEvents}
                                sortOptions={sortOptions}
                            />
                        </div>
                        <EventList events={currentEvents} />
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
