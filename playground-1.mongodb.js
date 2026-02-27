/* global use, db */
// Playground de MongoDB
// Para desactivar esta plantilla ve a Configuración | MongoDB | Usar plantilla predeterminada para Playground.
// Asegúrate de estar conectado para habilitar autocompletado y ejecutar el playground.
// Usa Ctrl+Space dentro de un snippet o una cadena para activar sugerencias.
// El resultado del último comando ejecutado se muestra en el panel de resultados.
// Por defecto se devolverán los primeros 20 documentos con un cursor.
// Usa 'console.log()' para imprimir en la salida de depuración.
// Para más documentación sobre playgrounds consulta
// https://www.mongodb.com/docs/mongodb-vscode/playgrounds/

// Selecciona la base de datos a usar.
use('mongodbVSCodePlaygroundDB');

// Inserta algunos documentos en la colección sales.
db.getCollection('sales').insertMany([
  { 'item': 'abc', 'price': 10, 'quantity': 2, 'date': new Date('2014-03-01T08:00:00Z') },
  { 'item': 'jkl', 'price': 20, 'quantity': 1, 'date': new Date('2014-03-01T09:00:00Z') },
  { 'item': 'xyz', 'price': 5, 'quantity': 10, 'date': new Date('2014-03-15T09:00:00Z') },
  { 'item': 'xyz', 'price': 5, 'quantity': 20, 'date': new Date('2014-04-04T11:21:39.736Z') },
  { 'item': 'abc', 'price': 10, 'quantity': 10, 'date': new Date('2014-04-04T21:23:13.331Z') },
  { 'item': 'def', 'price': 7.5, 'quantity': 5, 'date': new Date('2015-06-04T05:08:13Z') },
  { 'item': 'def', 'price': 7.5, 'quantity': 10, 'date': new Date('2015-09-10T08:43:00Z') },
  { 'item': 'abc', 'price': 10, 'quantity': 5, 'date': new Date('2016-02-06T20:20:13Z') },
]);

// Ejecuta una consulta para ver ventas del 4 de abril de 2014.
const salesOnApril4th = db.getCollection('sales').find({
  date: { $gte: new Date('2014-04-04'), $lt: new Date('2014-04-05') }
}).count();

// Imprime un mensaje en la ventana de salida.
console.log(`${salesOnApril4th} ventas ocurrieron en 2014.`);

// Aquí ejecutamos una agregación y abrimos un cursor a los resultados.
// Usa '.toArray()' para agotar el cursor y devolver todo el conjunto de resultados.
// Puedes usar '.hasNext()/.next()' para iterar página por página.
db.getCollection('sales').aggregate([
  // Encuentra todas las ventas que ocurrieron en 2014.
  { $match: { date: { $gte: new Date('2014-01-01'), $lt: new Date('2015-01-01') } } },
  // Agrupa el total de ventas por producto.
  { $group: { _id: '$item', totalSaleAmount: { $sum: { $multiply: [ '$price', '$quantity' ] } } } }
]);
