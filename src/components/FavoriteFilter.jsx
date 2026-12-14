import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'

export default function FavoriteFilter({
    selectedSort,
    sortEvents,
    sortOptions,
}) {
    return (
        <FormControl
            fullWidth
            size="small"
        >
            <InputLabel id="event-filter-label">Фильтр мероприятий</InputLabel>
            <Select
                id="event-filter"
                labelId="event-filter-label"
                label="Фильтр мероприятий"
                value={selectedSort}
                onChange={event => sortEvents(event.target.value)}
            >
                {sortOptions.map(({ value, label }) => (
                    <MenuItem
                        key={value}
                        value={value}
                    >
                        {label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    )
}
