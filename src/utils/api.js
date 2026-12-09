export async function getUsers() {
    const response = await fetch('https://jsonplaceholder.typicode.com/user');
    if (!response.ok) {
        throw new Error('Не удалось загрузить организаторов')
    }

    return response.json()
}
  