export default function FavoriteFilter ({ sortEvents, sortOptions }) {

    return (
        <select 
            defaultValue='Сортировка по'
            onChange={e => sortEvents(e.target.value)}
        >   
            {sortOptions.map(({ value, label }) =>
                <option
                    value={value}
                    key={value}
                >
                    {label}
                </option>
            )}
        </select>
    )
}
