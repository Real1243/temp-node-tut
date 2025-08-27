// const os = require('os');
// const username = os.userInfo().username;
// console.log(`Hello, ${username}! Welcome to the Node.js application.`);
// console.log(`Your home directory is: ${os.homedir()}`);
// console.log(`Your system uptime is: ${os.uptime()} seconds.`);


// const currentOS = {
//     name : os.type(),
//     release : os.release(),
//     totalMem : os.totalmem(),
//     freeMem : os.freemem()};
// console.log(currentOS);

const path = require('path');
console.log(path.sep);

const filePath = path.join('/content','subFolder','test.txt');
console.log(filePath);

const base = path.basename(filePath);
console.log(base);

const absolute = path.resolve(__dirname,'content','subFolder','test.txt');
console.log(absolute);






