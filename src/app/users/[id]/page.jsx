import { notFound } from "next/navigation";

/**
 * ФУНКЦИЯ ПОЛУЧЕНИЯ ДАННЫХ (Data Fetching)
 * @param {string} id - уникальный номер пользователя из URL
 */
async function getUser(id) {
    // Используем шаблонную строку `` и ${} для вставки ID в адрес запроса
    const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
            // 'no-cache' сообщает Next.js, что данные нужно запрашивать каждый раз заново,
            // не сохраняя их в памяти сервера (важно для динамических данных).
            cache: 'no-cache',
        },
    );

	if(res.status === 404) notFound();
    // Если сервер ответил ошибкой (например, 404, если юзера с таким ID нет)
    if (!res.ok) throw new Error('Failed to fetch user');

    return res.json();
}

/**
 * КОМПОНЕНТ СТРАНИЦЫ (Dynamic Server Component)
 * Принимает объект props, из которого мы деструктурируем { params }.
 */
const UsersPage = async ({ params }) => {
    /**
     * ЛОВУШКА NEXT.JS 15:
     * В новых версиях 'params' — это Promise (обещание).
     * Даже если у учителя в видео по-другому, в современной разработке
     * мы ОБЯЗАТЕЛЬНО пишем 'await params', чтобы извлечь ID.
     */
    const { id } = await params;

    // Вызов нашей асинхронной функции. Ждем данные юзера перед рендерингом.
    const user = await getUser(id);

    return (
        <section className="content">
            <h2 className="section-title">User ID: {user.id}</h2>

            <div className="card card--user-details">
                {/* Каждую пару оборачиваем в div для переноса строки */}
                <div className="detail-item">
                    <span className="muted">Name: </span>
                    <span>{user.name}</span>
                </div>

                <div className="detail-item">
                    <span className="muted">Username: </span>
                    <span>{user.username}</span>
                </div>

                <div className="detail-item">
                    <span className="muted">Email: </span>
                    <span>{user.email}</span>
                </div>

                <div className="detail-item">
                    <span className="muted">Phone: </span>
                    <span>{user.phone}</span>
                </div>

                <div className="detail-item">
                    <span className="muted">Company: </span>
                    <span>{user.company?.name}</span>
                </div>

                <div className="detail-item">
                    <span className="muted">Address: </span>
                    <span>
                        {user.address?.city}, {user.address?.street},{' '}
                        {user.address?.suite}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default UsersPage;
