export default function OrganizationCard({ value }) {
    return (
        <article>  
            <p>{value.name}</p>
            <p>{value.email}</p>
        </article>
    )
}

