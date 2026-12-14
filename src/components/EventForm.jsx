import '../styles/event.css'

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
                <input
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
                <input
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
                <input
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
                <input
                    id="event-category"
                    name="category"
                    onChange={addEvents}
                    type="text"
                    value={eventValue.category}
                />
            </label>
            <label htmlFor="event-description">
                Описание
                <input
                    id="event-description"
                    name="description"
                    onChange={addEvents}
                    type="text"
                    value={eventValue.description}
                />
            </label>
            <button>Добавить</button>
        </form>
    )
}
