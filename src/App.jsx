import { useContext, useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import { FavoritesContext, FavoritesProvider } from './context/FavoritesContext'
import { events } from './data/events'
import { validateForm } from './utils/validation'
import { getUsers } from './utils/api'
import './App.css'
import Home from './pages/Home'
import EventDetails from './pages/EventDetails'
import Favorites from './pages/Favorites'
import { AppBar, Toolbar, Typography } from '@mui/material'

function AppContent() {
    const {
        eventList,
        addEvent,
        showToast
    } = useContext(FavoritesContext)
    const [isLoadingOrganizers, setIsLoadingOrganizers] = useState(true)
    const [errorsApi, setErrorsApi] = useState('')
    const [organizers, setOrganizers] = useState([])
    const [selectedSort, setSelectedSort] = useState('all')
    const [errors, setErrors] = useState({})
    const [requestAttempt, setRequestAttempt] = useState(0)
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
            .catch(error => setErrorsApi(error.message))
            .finally(()=> setIsLoadingOrganizers(false))
    }, [requestAttempt])

    const sortOptions = [
        {value : 'all', label: 'Все'},
        {value : 'favorite', label: 'Избранное'},
        {value: 'test', label: 'Тест'},
        ...categories.map(category => ({ value: category, label: category }))
    ]

    const addEvents = (event) => {
        const { name, value } = event.target

        setEventValue(previous => ({
            ...previous,
            [name]: value,
        }))
        event.preventDefault()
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
        addEvent(newEvent)
        showToast('Мероприятие добавлено')
        setEventValue(initialEventValue)
    }

    const retryResponse = () => {
        setErrorsApi('')
        setIsLoadingOrganizers(true)
        setRequestAttempt(attempt => attempt + 1)
    }

    return (
        <>
            <AppBar
                position="fixed"
                className="mui-fixed"
            >
                <Toolbar
                    component="nav"
                    aria-label="Основная навигация"
                    sx={{
                        gap: 3,
                        '& a[href]:focus-visible': { outlineColor: 'currentColor' },
                    }}
                >
                    <Typography
                        component={Link}
                        to='/'
                        color='inherit'
                    >
                        Главная
                    </Typography>
                    <Typography
                        component={Link}
                        to='/favorites'
                        color='inherit'
                    >
                        Избранное
                    </Typography>
                </Toolbar>
            </AppBar>
            <Toolbar aria-hidden="true" />
            <main className="container">
                <Routes>
                    <Route
                        path="/"
                        element={
                            <Home
                                selectedSort={selectedSort}
                                errors={errors}
                                eventValue={eventValue}
                                handleSubmit={handleSubmit}
                                addEvents={addEvents}
                                sortEvents={sortEvents}
                                sortOptions={sortOptions}
                                retryResponse={retryResponse}
                                organizers={organizers}
                                isLoadingOrganizers={isLoadingOrganizers}
                                errorsApi={errorsApi}
                            />
                        }
                    />
                    <Route
                        path="/events/:id"
                        element={<EventDetails events={eventList} />}
                    />
                    <Route
                        path="/favorites"
                        element={<Favorites />}
                    />
                </Routes>
            </main>
        </>
    )
}

export default function App() {
    useEffect(() => {
        const page = document.documentElement
        const handlePointerDown = () => page.setAttribute('data-pointer-focus', '')
        const handleKeyDown = event => {
            if (event.key === 'Tab') {
                page.removeAttribute('data-pointer-focus')
            }
        }

        document.addEventListener('pointerdown', handlePointerDown, true)
        document.addEventListener('keydown', handleKeyDown, true)
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown, true)
            document.removeEventListener('keydown', handleKeyDown, true)
            page.removeAttribute('data-pointer-focus')
        }
    }, [])

    return (
        <FavoritesProvider>
            <AppContent />
        </FavoritesProvider>
    )
}
