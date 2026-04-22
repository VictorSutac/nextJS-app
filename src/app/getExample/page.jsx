import ButtonGetRequest from '@/components/ButtonGetRequest';
import { getHelloMessage } from '@/lib/hello';

// пример
// export const dynamic = 'force-dynamic';
// переводим страницу из статической в динамическую,
// чтобы при каждом запросе выполнялся код внутри компонента
// и получал актуальные данные с API, а не кэшированные
// эта настройка влияет на всю страницу, и все компоненты внутри
// нее будут выполняться при каждом запросе,
// если нужно, чтобы только определенные компоненты выполнялись
//  при каждом запросе, а остальные были статическими,
// то можно использовать функцию fetch с опцией { cache: 'no-store' }
// внутри этих компонентов,
// чтобы отключить кэширование для конкретных запросов и получать
// актуальные данные с API при каждом запросе.

// async function getMessageFromAPI(params) {
//     const res = await fetch(`${process.env.NEXT_URL}/api/hello`);
//     return res.json();
// }

// юзаем getHelloMessage из общего модуля, который возвращает сообщение для GET запроса,
// и это сообщение мы отображаем на странице, вместо того, чтобы делать запрос к API
// и получать данные оттуда, таким образом мы демонстрируем использование общего модуля
// для получения данных, которые могут быть использованы в разных местах приложения,
// без необходимости повторять код для получения этих данных в каждом месте.

const GetExample = () => {
    // const GetExample = async () => {
    // const { message } = await getMessageFromAPI();
    const { message } = getHelloMessage();
    return (
        <section className="content">
            <h2 className="section-title">Get request</h2>
            {message && <p>{message}</p>}
            <ButtonGetRequest />
        </section>
    );
};

export default GetExample;
