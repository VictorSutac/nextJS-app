import Image from 'next/image';

const AboutPAge = () => {
    return (
        <section className="content">
            <h2 className="section-title">About</h2>
            <p>
                Здесь мы что то расскажем о продукте, о компании, о команде, о
                том как мы работаем и т.д.
            </p>
            <Image
                src="/dodge-400-200.jpg"
                alt="dodg" // Описание картинки (если она не загрузится или для слепых людей)
                width={400} // Ширина в пикселях (нужна Next.js, чтобы забронировать место на экране)
                height={200} // Высота в пикселях (чтобы верстка не "прыгала" при загрузке)
                priority // "Приоритет": картинка загрузится самой первой (важно для главных фото)
            />
            <br />
            <br />

            <Image
                src="https://webcademy.ru/blog/wp-content/uploads/2023/07/Travel-X-Cover-870x400.jpg"
                alt="dodg"
                width={435}
                height={200}
				priority
				// в next.config.mjs указываем, что мы хотим использовать веб-камеру
				// иначе не прогрузит и выдаст ошибку
            />
        </section>
    );
};

export default AboutPAge;
