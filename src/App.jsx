import { useState } from 'react'
import EventList from './components/EventList'
import { events } from './data/events'
import './App.css'

function App() {
    const [eventList, setEventList] = useState(events)
    const [sortCategoryEventList, setSortCategoryEventList] = useState(events)
    const countEvents = eventList.length
    const categories = [...new Set(sortCategoryEventList.map(event => event.category))]

    const sortOptions = [
        {value : 'all', label: 'Все'},
        {value : 'favorite', label: 'Избранное'},
        ...categories.map(category => ({ value: category, label: category }))
    ]

    const isFavoriteToggle = (id) => {
        setEventList(eventList.map(event => event.id === id ? {...event, isFavorite: !event.isFavorite}: event))
    }

    const sortEvents = (sort) => {
        setEventList([...eventList].filter(e => e.category === sort))
    }

    return (
        <div className="container">
            <div className="content">
                {countEvents ? ( 
                    <>  
                        <h1>Afisha - ближайшие мероприятия - {countEvents}</h1> 
                        <EventList events={eventList} isFavoriteToggle={isFavoriteToggle} sortEvents={sortEvents} sortOptions={sortOptions}/>
                    </>) 
                    : 
                    <h1>Нет мероприятий</h1>}
            </div>
        </div>  
    )
}

export default App
