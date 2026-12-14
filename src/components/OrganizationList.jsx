import OrganizationCard from "./OrganizationCard"
import Skeleton from '@mui/material/Skeleton'

export default function OrganizationList({
    organizers,
    isLoadingOrganizers,
    errorsApi,
    retryResponse
}) {
    return (
        <div className="organization-block">
            <h2>Организаторы</h2>
            {isLoadingOrganizers ? Array.from([80, 65, 75]).map((element)=>
                <Skeleton 
                    key={element}
                    variant="text"
                    width={element}
                    aria-hidden="true"
                />
            ) : errorsApi ?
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

