const fs = require('fs');

// writable stream
const writeStream = fs.createWriteStream('output.txt');
writeStream.write("Hello Stream");
writeStream.end();

// readable stream
const readStream = fs.createReadStream('output.txt');

readStream.on('data', chunk => {
  console.log(chunk.toString());
});