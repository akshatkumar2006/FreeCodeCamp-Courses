const EventEmitter = require('events');
const eventEmitter = new EventEmitter();

eventEmitter.on('tutorial', (num1, num2)=>{ // we need to emit the event first
    console.log('Tutorial Event Fired');
    console.log(num1 + num2);
    
});

eventEmitter.emit('tutorial', 10, 20); // emit the event with arguments

// custom objects that utilizes event
class Person extends EventEmitter {
    constructor(name) {
        super();
        this._name = name;
    }

    get name() {
        return this._name;
    }
}

let p1 = new Person('Akshat');
let p2 = new Person('Rahul');
p1.on('name', ()=>{
    console.log('My name is : ' + p1.name);
});
p2.on('name', ()=>{
    console.log('My name is : ' + p2.name);
});

// synchronous execution because of event emitter
p1.emit('name');
p2.emit('name');