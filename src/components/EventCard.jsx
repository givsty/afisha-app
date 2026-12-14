import { memo, useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { FavoritesContext } from '../context/FavoritesContext'
import { Button, Card, CardContent, Typography, DialogActions, DialogTitle, Dialog } from '@mui/material'

function EventCard({ id }) {
    const {
        eventList,
        isFavoriteToggle,
        showToast,
    } = useContext(FavoritesContext)
    const [toggleModalOpen, setToggleModalOpen] = useState(false)
    const event = eventList.find(item => item.id === id)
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
        <>
            <Dialog
                open={toggleModalOpen}
                onClose={() => setToggleModalOpen(false)}
            >
                <DialogTitle>Убрать из избранного?</DialogTitle>
                <DialogActions>
                    <Button
                        autoFocus
                        onClick={() => setToggleModalOpen(false)}
                    >
                        Отмена
                    </Button>
                    <Button
                        onClick={() => {
                            setToggleModalOpen(false)
                            isFavoriteToggle(id)
                            showToast('Удалено из избранного')
                        }}
                    >
                        Да
                    </Button>
                </DialogActions>
            </Dialog>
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
                            if (isFavorite) {
                                setToggleModalOpen(true)
                                return
                            }
                            isFavoriteToggle(id)
                            showToast('Добавлено в избранное')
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
        </>
    )
}

export default memo(EventCard)
