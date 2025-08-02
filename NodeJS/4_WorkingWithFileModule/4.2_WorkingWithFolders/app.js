const fs = require('fs');
fs.mkdir('tutorial', (err) =>{
    if(err) {
        console.log(err);
    } else {
        // console.log('Directory created successfully');
        // fs.rm('tutorail', (err) =>{
        //     if(err) 
        //         console.log(err);
        //     else
        //         console.log('Directory deleted successfully');
        // });

        fs.writeFile('./tutorial/example.txt', 'Hello, World!', (err) =>{
            if(err)
                console.log(err);
            else
                console.log('File created successfully');
        });
    }
});