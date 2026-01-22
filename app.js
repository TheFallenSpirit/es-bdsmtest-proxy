import fastify from 'fastify';

const app = fastify();

app.get('/:code', async (request, reply) => {
    if (request.headers['authorization'] !== process.env.KEY) return reply.send({ error: true });
    if (!request.params.code) return reply.send({ error: true });

    const data = new URLSearchParams();
    data.set('rauth[rid]', request.params.code);
    data.set('uauth[authsig]', process.env.AUTHSIG ?? '');

    const result = await fetch('https://bdsmtest.org/ajax/getresult', {
        method: 'POST',
        body: data
    }).catch(() => {});

    if (!result?.ok) return reply.send({ error: true });
    const json = await result.json();

    reply.send({ error: false, data: json });
});

app.listen({ port: 3000, host: '0.0.0.0' })
.then((host) => console.log(`Listening on ${host}.`));
