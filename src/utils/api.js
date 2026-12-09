export async function getUsers() {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/error');
    if (!response.ok) {
        throw new Error('Не удалось загрузить организаторов')
    }

    return response.json()
}
  