import { NextResponse } from "next/server";
import { getHelloMessage, createHelloGreeting } from "@/lib/hello";
export async function GET() {
	// return NextResponse.json({message: 'Hello, Next.js from API!'});
	// убрали жесткое сообщение и вместо него используем функцию из общего модуля,
	// которая возвращает объект с сообщением, и это сообщение мы отправляем в ответе на GET запрос

	const data = getHelloMessage()
	return NextResponse.json(data);
	// если функция getHelloMessage была бы асинхронной,
	// то нужно было бы использовать await перед вызовом функции,
	// чтобы дождаться выполнения функции и получения данных,
	// прежде чем отправлять ответ на GET запрос.

}



export async function POST(req) {
	// const data = await req.json();
	// const {name} = data;
	//return NextResponse.json({message: `Hello, ${name}, from API post request!`});
	const {name} = await req.json();
	const greeting = createHelloGreeting(name);
	return NextResponse.json(greeting);
}
