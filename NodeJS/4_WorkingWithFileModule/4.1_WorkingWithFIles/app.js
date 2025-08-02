const fs = require('fs')

// create a file
// fs.writeFile('example.txt', 'Hello, World!', (err) =>{
//     if(err) {
//         console.log(err)
//     }else {
//         console.log('File created')
//         fs.readFile('./example.txt','utf8', (err, data) =>{ // if we don't put an encoding type , 
//         // it will return a buffer, buffer is not a string, 
//         // it stores data in binary format
//             if(err) {
//                 console.log(err)
//             }else{
//                 console.log(data)
//             }
//         });
//     }
// });

// rename file

// fs.rename('example.txt', 'example2.txt', (err) =>{
//     if(err) 
//         console.log(err);
//     else
//         console.log('File renamed')
// });

// append to file

// fs.appendFile('example2.txt', '\nThis is an appended text.', (err) =>{
//     if(err)
//         console.log(err);
//     else
//         console.log('Text appended to file')
// });


// delete file
fs.unlink('example2.txt', (err) =>{
    if(err)
        console.log(err);
    else
        console.log('File deleted')
});