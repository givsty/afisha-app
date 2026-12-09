import OrganizationCard from "./OrganizationCard"

export default function OrganizationList({organizers}) {
    return (
        <div className="organization-block">
            <h2>Организаторы</h2>
            {organizers.map(value => <OrganizationCard value={value} key={value.id}/>)}
        </div>
    )
}

