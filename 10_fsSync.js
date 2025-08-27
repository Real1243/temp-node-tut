const {readFileSync} = require('fs');
const {writeFileSync} = require('fs');
console.log('Start!!');

const first = readFileSync('./content/first.txt','utf8');
const second = readFileSync('./content/second.txt','utf8');
console.log(first, second);

writeFileSync('./content/result-sync.txt', 'here is the result: ' + first + ', ' + second, {flag: 'a'});
// flag: 'a' means append, if not present it will overwrite the file
console.log('Done with this task');
console.log('Starting the next one');