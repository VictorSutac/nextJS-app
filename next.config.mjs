/** @type {import('next').NextConfig} */
const nextConfig = {
    /* config options here */

	// таким способом позволяем Next.js знать, что
	// мы хотим использовать веб-камеру
    images: {
        // domains: ['webcademy.ru'], - не безопасный способо (устаревший)
        //
		//   (новый способ)
        //   remotePatterns — это современный способ защиты.
        //   Мы явно говорим Next.js, что доверяем сайту webcademy.ru
        //   и разрешаем брать оттуда картинки только по протоколу HTTPS.
        remotePatterns: [
            {
                protocol: 'https', // Разрешаем только защищенное соединение
                hostname: 'webcademy.ru', // Только с этого сайта
                // port: '',            // (Опционально) можно указать конкретный порт
                // pathname: '/assets/**', // (Опционально) можно разрешить только конкретную папку
            },
        ],
    },
};

export default nextConfig;
