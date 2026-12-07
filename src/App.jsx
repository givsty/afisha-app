import { useState } from 'react'
import EventList from './components/EventList'
import { events } from './data/events'
import './App.css'

function App() {
    const [eventList, setEventList] = useState(events)
    const [selectedSort, setSelectedSort] = useState('all')
    const categories = [...new Set(events.map(event => event.category))]
    
    const sortEvents = (sort) => setSelectedSort(sort)

    const sortOptions = [
        {value : 'all', label: 'Все'},
        {value : 'favorite', label: 'Избранное'},
        ...categories.map(category => ({ value: category, label: category }))
    ]

    const isFavoriteToggle = (id) => {
        setEventList(eventList.map(event => event.id === id ? {...event, isFavorite: !event.isFavorite}: event))
    }

    const currentEvents = eventList.filter(event =>{
        if(selectedSort === 'all') return true
        if(selectedSort === 'favorite') return event.isFavorite === true
        return event.category === selectedSort
    }) 

    return (
        <div className="container">
            <div className="content">
                <>  
                    <h1>Afisha - ближайшие мероприятия - {currentEvents.length}</h1> 
                    {currentEvents ?  <EventList
                        events={currentEvents}
                        isFavoriteToggle={isFavoriteToggle}
                        sortEvents={sortEvents}
                        sortOptions={sortOptions}
                    /> : <h2>Нет мероприятий</h2>}
                   
                </>
            </div>
        </div>  
    )
}

export default App
