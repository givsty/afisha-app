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
            <input 
                name="title"
                onChange={addEvents}
                type="text"
                value={eventValue.title}
                placeholder="Заголовок"
            />
            {errors.title && (
                <p>
                    {errors.title}
                </p>
            )}
            <input 
                name="date"
                onChange={addEvents}
                type="text"
                value={eventValue.date}
                placeholder="Дата"
            />
            {errors.date && (
                <p>
                    {errors.date}
                </p>
            )}
            <input 
                name="location"
                onChange={addEvents}
                type="text"
                value={eventValue.location}
                placeholder="Локация"
            />
            {errors.location && (
                <p>
                    {errors.location}
                </p>
            )}
            <input 
                name="category"
                onChange={addEvents}
                type="text"
                value={eventValue.category}
                placeholder="Категория"
            />
            <input 
                name="description"
                onChange={addEvents}
                type="text"
                value={eventValue.description}
                placeholder="Описание"
            />
            <button>Добавить</button>
        </form>
    )
}
