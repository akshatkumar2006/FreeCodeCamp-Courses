const fs = require('fs');
// read data in chuncks
const readStream = fs.createReadStream('example.txt', 'utf-8');
const writeStream = fs.createWriteStream('output.txt');
readStream.on('data', (chunks)=>{
    // console.log(chunks);
    writeStream.write(chunks)
})
