import { useEffect, useState } from 'react'
import EventList from './components/EventList'
import EventForm from './components/EventForm'
import FavoriteFilter from './components/FavoriteFilter'
import { events } from './data/events'
import { validateForm } from './utils/validation'
import { getUsers } from './utils/api'
import './App.css'
import OrganizationList from './components/OrganizationList'

function App() {
    const [eventList, setEventList] = useState(events)
    const [organizers, setOrganizers] = useState([])
    const [selectedSort, setSelectedSort] = useState('all')
    const [errors, setErrors] = useState({})
    const initialEventValue = {
        id: 0,
        title: '',
        date: '',
        location: '',
        category: '',
        description: '',
        isFavorite: false,
    }
    const [eventValue, setEventValue] = useState(initialEventValue)
    const categories = [...new Set(events.map(event => event.category))]
    
    const sortEvents = (sort) => setSelectedSort(sort)

    useEffect(() => {
        getUsers()
            .then(users => setOrganizers(users))
            .catch(error => console.log(error.message))
    }, [])

    const sortOptions = [
        {value : 'all', label: 'Все'},
        {value : 'favorite', label: 'Избранное'},
        {value: 'test', label: 'Тест'},
        ...categories.map(category => ({ value: category, label: category }))
    ]

    const isFavoriteToggle = (id) => {
        setEventList(eventList.map(event => event.id === id ? {...event, isFavorite: !event.isFavorite}: event))
    }

    const addEvents = (e) => {
        const {name, value} = e.target

        setEventValue(previous => ({
            ...previous,
            [name]: value,
        }))
        e.preventDefault()
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        const currentErrors = validateForm(eventValue)
        const title = eventValue.title.trim()
        setErrors(currentErrors)

        if (Object.keys(currentErrors).length > 0) return

        if (title === '' || eventValue <= 3) return
        const newEvent = {
            ...eventValue,
            title,
            id: crypto.randomUUID(),
        }
        setEventList([...eventList, newEvent])
        setEventValue(initialEventValue)
    }

    const currentEvents = eventList.filter(event =>{
        if(selectedSort === 'all') return true
        if(selectedSort === 'favorite') return event.isFavorite === true
        return event.category === selectedSort
    }) 

    return (
        <div className="container">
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
                                <FavoriteFilter sortEvents={sortEvents} sortOptions={sortOptions} />
                            </div>
                            <EventList
                                events={currentEvents}
                                isFavoriteToggle={isFavoriteToggle}
                            />
                            <OrganizationList organizers={organizers}/>
                        </div>
                    </>
                ) : (
                    <h1>Нет мероприятий</h1>
                )}
            </div>
        </div>  
    )
}

export default App
