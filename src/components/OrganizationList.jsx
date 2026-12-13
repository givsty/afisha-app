import OrganizationCard from "./OrganizationCard"

export default function OrganizationList({
    organizers,
    isLoadingOrganizers,
    errorsApi,
    retryResponse
}) {
    return (
        <div className="organization-block">
            <h2>Организаторы</h2>
            {isLoadingOrganizers ? 'Загрузка...' : errorsApi ?
                <>
                    <h3>
                        {errorsApi}
                    </h3> 
                    <button onClick={retryResponse}>Повторить</button>
                </> :
                organizers.map(value => (
                    <OrganizationCard
                        value={value}
                        key={value.id}
                    />
                ))}
        </div>
    )
}

