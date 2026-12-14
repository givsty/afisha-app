import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FavoritesContext } from '../context/FavoritesContext'
import { memo } from 'react'
import { Button, Card, CardContent, Typography } from '@mui/material'
function EventCard({ id }) {
    const { eventList, isFavoriteToggle } = useContext(FavoritesContext)
    const event = eventList.find(item => item.id === id)
    const { showToast } = useContext(FavoritesContext)
    if (!event) return null

    const {
        title,
        date,
        location,
        category,
        description,
        isFavorite
    } = event

    return (
        <Card
            component="article"
            variant="outlined"
        >
            <CardContent>
                <Link
                    to={`/events/${id}`}
                    style={{ display: 'block' }}
                >
                    <Typography
                        component="h2"
                        variant="h6"
                    >
                        {title}
                    </Typography>
                    <Typography variant="body2">{category}</Typography>
                    <Typography variant="body2">{date} · {location}</Typography>
                    <Typography variant="body2">{description}</Typography>
                </Link>

                <Button
                    type="button"
                    variant={isFavorite ? 'outlined' : 'contained'}
                    color={isFavorite ? 'secondary' : 'primary'}
                    onClick={() => {
                        isFavoriteToggle(id)
                        showToast(isFavorite ? 'Удалено из избранного' : 'Добавлено в избранное')
                    }}
                    sx={{ mt: 2 }}
                >
                    {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                </Button>

                {isFavorite && (
                    <Typography
                        variant="body2"
                        sx={{ mt: 1 }}
                    >
                        В избранном
                    </Typography>
                )}
            </CardContent>
        </Card>
    )
}

export default memo(EventCard)
