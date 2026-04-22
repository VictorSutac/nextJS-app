import Button from "@/components/Button";

export const metadata = {
	title: "Next JS tutorial",
	description: "This is my first Next JS project",
	keywords:" next js, react, javascript, web development",
};
// metadata можно прописать таким образом для каждой страницы,
// чтобы улучшить SEO и предоставить информацию
// о странице для поисковых систем и браузеров.

export default function Home() {
  return (
    <section className="content" >
     <h1>Изучаем Next JS</h1>
	 <p>Это мой первый проект на Next JS</p>
	 <Button />
    </section>
  );
};
