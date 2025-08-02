// const fs = require('fs');
// const zlib = require('zlib'); // compressing library

// const gzip = zlib.createGzip();
// const readStream = fs.createReadStream('example.txt', 'utf8');
// const writeStream = fs.createWriteStream('output.txt');

// // readStream.on('data', (chunk) => {
// //     writeStream.write(chunk);
// // })
// readStream.pipe(gzip).pipe(writeStream);