export default function FavoriteFilter({
    selectedSort,
    sortEvents,
    sortOptions,
}) {

    return (
        <select 
            value={selectedSort}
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
