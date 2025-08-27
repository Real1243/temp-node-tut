const { readFile, writeFile } = require('fs');
console.log('Start!!');

readFile('./content/first.txt', 'utf8', (err, first) => {
  if (err) return console.error(err);
  readFile('./content/second.txt', 'utf8', (err, second) => {
    if (err) return console.error(err);
    writeFile(
      './content/result-async.txt',
      `Here is the result: ${first}, ${second}\n`,
      { flag: 'a' },
      (err) => {
        if (err) console.error(err);
        console.log('Done with this task');
      }
    );
  });
});
