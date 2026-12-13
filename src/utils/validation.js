export const validateForm = (eventValue) => {
    const {title, location} = eventValue
    const nextErrors = {}

    if (title.trim().length <= 3) {
        nextErrors.title = 'Введите название длиннее 3 символов'
    }
    
    if (!eventValue.date.trim()) {
        nextErrors.date = 'Укажите дату'
    }
    
    if (!location) {
        nextErrors.location = 'Укажите место'
    }

    return nextErrors
}
