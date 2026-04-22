'use client';

async function getMessageFromAPI(params) {
    const res = await fetch(`api/hello`); // в клиентских компонентах можем делать запросы не указывая полный путь url
return res.json();
}
const ButtonGetRequest = () => {
    const clickHandler = async () => {
        const { message } = await getMessageFromAPI();
        alert(message);
    };

    return (
        <button onClick={clickHandler} className="btn btn-ghost">
            Make Get request (client)
        </button>
    );
};

export default ButtonGetRequest;

// сделали компонет клиентский и подключили к серверным.
// как пример с кнопкой отрисовали что нам нужно
