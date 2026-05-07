const fs = require('fs');

// ===============================
// a) Funktion logWithTime
// ===============================
function logWithTime(logText, counter) {
  const time = new Date().toLocaleTimeString();
  console.log(`${time} | ${logText} | Counter: ${counter}`);
}

// ===============================
// b) Funktion immediateFunction
// ===============================
function immediateFunction(counter) {
  logWithTime("Immediate", counter);
}

// ===============================
// c) Funktion timeOutFunction
// ===============================
function timeOutFunction(counter) {
  logWithTime("Timeout", counter);
}

// ===============================
// d) Funktion doHeavy (simuliert Rechenlast)
// ===============================
function doHeavy() {
  console.log("do heavy...")
  let x = 0;
  for (let i = 0; i < 1e9; i++) {  
    x += i;
  }
  return x;
}

// ===============================
// e) Funktion readFile(fileName, counter)
// ===============================
function readFile(fileName, counter) {
  const stream = fs.createReadStream(fileName, { encoding: 'utf8' });
  let dataEventCount = 0;
console.log("Reading stream ...")
  stream.on('open', () => {
    doHeavy();
    logWithTime('Open', counter);
  });

  stream.on('data', chunk => {
    doHeavy();
    dataEventCount++;
    logWithTime('Data', counter);

    if (dataEventCount % 3 === 0) {
      setImmediate(() => immediateFunction(counter));
    }
  });

  stream.on('end', () => {
    doHeavy();
    logWithTime('End', counter);
  });

  stream.on('close', () => {
    doHeavy();
    logWithTime('Close', counter);
  });
}

// ===============================
// f) Ablauf im Skript
// ===============================

// Timeout-Events simulieren
setTimeout(() => timeOutFunction(1), 100);   // nach 100ms
setTimeout(() => timeOutFunction(2), 3000);  // nach 3s

// Dateioperationen aufrufen
const filePath = __filename; 
readFile(filePath, 1);
readFile(filePath, 2);
readFile(filePath, 3);
readFile(filePath, 4);
readFile(filePath, 5);
