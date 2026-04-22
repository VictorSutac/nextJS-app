// async — помечает функцию как "асинхронную"

import Link from "next/link";

//  (она вернет данные не сразу, а через время)
async function getUsers() {
    // await — говорит коду:
    // "стоп, подожди, пока fetch сгоняет на сервер и вернет ответ"
    const res = await fetch('https://jsonplaceholder.typicode.com/users', {
        // cache: 'no-cache' — запрещает Next.js сохранять данные.
        // При каждом обновлении страницы запрос будет
        // уходить на сервер заново (всегда свежие данные).
        cache: 'no-cache',
    });

    // Проверка безопасности: если сервер ответил ошибкой
    // (например, 404 или 500)
    if (!res.ok) throw new Error('Failed to fetch data');

    // .json() тоже асинхронный процесс, превращаем
    // "сырой" ответ в массив объектов JS
    return res.json();
}

/**
 * 1. КОМПОНЕНТ ЭЛЕМЕНТА (ШАБЛОН КАРТОЧКИ)
 * Принимает объект 'user' через деструктуризацию.
 * Это "чистый" компонент: он только отображает данные.
 */
const UserItem = ({ user }) => {
    return (
        <Link href={`/users/${user.id}`} className="item">
            <div>
                {/* Выводим ID и Имя. Используем фигурные скобки {} для JS-кода
                    и обратные кавычки `` для объединения текста и переменных */}
                <div className="item-title">{`${user.id}. ${user.name}`}</div>

                {/* Выводим email пользователя */}
                <div className="item-sub">{user.email}</div>
            </div>

            {/* Декоративная стрелочка. aria-hidden скрывает её от экранных дикторов,
                так как она нужна только для красоты */}
            <span aria-hidden>{'>'}</span>
        </Link>
    );
};

/**
 * 2. ГЛАВНЫЙ КОМПОНЕНТ СТРАНИЦЫ (Server Component)
 * В Next.js компоненты страниц могут быть асинхронными (async).
 * Это позволяет запрашивать данные прямо внутри функции компонента.
 */
const UsersPage = async () => {
    // Ждем (await), пока функция getUsers сходит на сервер и вернет массив данных.
    // Пока данные не придут, Next.js не начнет отрисовку этой страницы.
    const users = await getUsers();

    return (
        <section className="content">
            {/* Заголовок секции */}
            <h2 className="section-title">Users</h2>

            {/* Контейнер для списка */}
            <div className="users-list">
                {/* .map() — перебирает массив 'users'.
                    Для каждого 'user' внутри массива он создает компонент <UserItem />.

                    ВАЖНО: key={user.id} — обязателен!
                    Он помогает React быстро находить элемент в списке при обновлениях. */}
                {users.map((user) => (
                    <UserItem key={user.id} user={user} />
                ))}
            </div>
        </section>
    );
};

export default UsersPage;
