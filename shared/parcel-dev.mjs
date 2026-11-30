// Parcel v3 can bypass its Node launcher, so record startup before invoking it.
console.log('Benchmark Start Time:', Date.now());
await import('parcel/bin/parcel');
