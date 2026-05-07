# Node.js Event Loop Streams Demo

A small Node.js demo project to explore the event loop, file streams, timers, setImmediate, and blocking CPU tasks.

## Features

- Uses `fs.createReadStream()` to read a file as a stream
- Demonstrates stream events: `open`, `data`, `end`, and `close`
- Uses `setTimeout()` and `setImmediate()`
- Simulates blocking CPU work with a loop
- Logs timestamps to compare the execution order

## Technologies

- Node.js
- JavaScript
- File Streams
- Event Loop

## How to run

```bash
node index.js