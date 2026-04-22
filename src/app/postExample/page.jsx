import { headers } from 'next/headers';
import { createHelloGreeting } from '@/lib/hello';
// async function makePostRequest() {
//     const baseURL = process.env.NEXT_URL || 'http://localhost:3000';
//     const res = await fetch(`${process.env.NEXT_URL}/api/hello`, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//             name: 'Viktor Shutak',
//         }),
//     });

//     if (!res.ok) throw new Error('Ошибка API');
//     const data = await res.json();
//     return data;
// }

// const PostExpample = async () => {
//     const { message } = await makePostRequest();

const PostExpample = () => {
    const { message } = createHelloGreeting('Viktor Shutak');
    return (
        <section className="content">
            <h2 className="section-title">Post request</h2>

            {/* <pre className="pre">
                <code className="code">
                    {`const res = await fetch(\`\${process.env.NEXT_URL}/api/hello\`, {
  			method: 'POST',
  			headers: {'Content-Type': 'application/json',},
  			body: JSON.stringify({name: 'Viktor Shutak',}),
			});`}
                </code>
            </pre> */}

            {message && <p>{message}</p>}
        </section>
    );
};

export default PostExpample;
