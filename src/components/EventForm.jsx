import '../styles/event.css'
import { Button, Input} from '@mui/material'
export default function EventForm({
    eventValue,
    addEvents,
    handleSubmit,
    errors
}) {
    return (
        <form
            onSubmit={handleSubmit}
            className="form"
        >
            <label htmlFor="event-title">
                Заголовок
                <Input
                    id="event-title"
                    name="title"
                    onChange={addEvents}
                    type="text"
                    value={eventValue.title}
                />
            </label>
            {errors.title && (
                <p>
                    {errors.title}
                </p>
            )}
            <label htmlFor="event-date">
                Дата
                <Input
                    id="event-date"
                    name="date"
                    onChange={addEvents}
                    type="text"
                    value={eventValue.date}
                />
            </label>
            {errors.date && (
                <p>
                    {errors.date}
                </p>
            )}
            <label htmlFor="event-location">
                Локация
                <Input
                    id="event-location"
                    name="location"
                    onChange={addEvents}
                    type="text"
                    value={eventValue.location}
                />
            </label>
            {errors.location && (
                <p>
                    {errors.location}
                </p>
            )}
            <label htmlFor="event-category">
                Категория
                <Input
                    id="event-category"
                    name="category"
                    onChange={addEvents}
                    type="text"
                    value={eventValue.category}
                />
            </label>
            <label htmlFor="event-description">
                Описание
                <Input
                    id="event-description"
                    name="description"
                    onChange={addEvents}
                    type="text"
                    value={eventValue.description}
                />
            </label>
            <Button
                variant={'contained'}
                color={'primary'}
                type="submit"
                sx={{ mt: 2 }}
            >
                Добавить
            </Button>
        </form>
    )
}
