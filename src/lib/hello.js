export function getHelloMessage(params) {
    // тут любая логика/запрос к БД/внешнему API
    //  и т.д., которая возвращает сообщение для GET запроса

    return { message: 'Hello, Next.js from shared module!' };
}

// export async function getHelloMessage(params) {
// 	return { message: 'Hello, Next.js from shared module!' };
// }


export function createHelloGreeting(name) {
	return {message: `Hello, ${name}, from shared module post request!`}
}
