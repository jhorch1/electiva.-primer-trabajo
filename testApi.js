// Prueba básica automática para la API DevLocker v1
// Uso: node testApi.js

const fetch = global.fetch || require('node-fetch');
const baseUrl = 'http://localhost:5000';

// start the server
require('./src/server');

async function main() {
  console.log('Esperando 2s a que el servidor arranque...');
  await new Promise((r) => setTimeout(r, 2000));

  try {
    // registrar usuario A
    let res = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'UserA', email: 'usera@example.com', password: 'password1' }),
    });
    console.log('Estado registro A', res.status);

    // login A
    res = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'usera@example.com', password: 'password1' }),
    });
    const dataA = await res.json();
    const tokenA = dataA.token;
    console.log('Estado login A', res.status, 'longitud token', tokenA && tokenA.length);

    // registrar usuario B
    res = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'UserB', email: 'userb@example.com', password: 'password2' }),
    });
    console.log('Estado registro B', res.status);

    // login B
    res = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'userb@example.com', password: 'password2' }),
    });
    const dataB = await res.json();
    const tokenB = dataB.token;
    console.log('Estado login B', res.status, 'longitud token', tokenB && tokenB.length);

    // usuario A crea snippet
    res = await fetch(`${baseUrl}/api/v1/snippets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tokenA },
      body: JSON.stringify({ title: 'Test', language: 'javascript', code: 'console.log(1);' }),
    });
    const snippet = await res.json();
    console.log('Estado creación snippet', res.status, 'cuerpo', snippet);
    const snippetId = snippet.snippet?._id;
    if (!snippetId) throw new Error('Snippet no creado');

    // usuario B intenta borrar el snippet
    res = await fetch(`${baseUrl}/api/v1/snippets/${snippetId}`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer ' + tokenB },
    });
    console.log('Estado borrado por B', res.status);
    const bodyB = await res.json();
    console.log('Respuesta:', bodyB);

    // verificar que el snippet sigue existiendo solicitándolo como usuario A
    res = await fetch(`${baseUrl}/api/v1/snippets/${snippetId}`, {
      method: 'GET',
      headers: { Authorization: 'Bearer ' + tokenA },
    });
    console.log('Estado obtención tras intento', res.status);
    const after = await res.json();
    console.log('¿Snippet todavía existe?', after.snippet ? true : false);

    process.exit(0);
  } catch (err) {
    console.error('Prueba falló', err);
    process.exit(1);
  }
}

main();
