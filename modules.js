const {john, peter} = require('./4-names');
const sayHi = require('./5-utils');
const data = require('./6-alternative.flavor')
require('./7-hand-grenade')
sayHi('susan');
sayHi(john);
sayHi(peter);

console.log(user)

// method returns the system uptime in seconds
console.log(`The System Uptime is ${os.uptime()} seconds`)

const currentOS = {
    name:os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMeme: os.freemem(),
}
console.log(currentOS)