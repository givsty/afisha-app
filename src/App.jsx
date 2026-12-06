import EventList from './components/EventList'
import { events } from './data/events'

function App() {
    const countEvents = events.length
    return (
        <>  
            {countEvents ? ( 
                <>
                    <h1>Afisha - ближайшие мероприятия - {countEvents}</h1>
                    <EventList events={events} />
                </>) 
                : 
                <h1>Нет мероприятий</h1>}
        </>
    )
}

export default App
