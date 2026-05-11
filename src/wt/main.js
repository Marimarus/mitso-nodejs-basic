import { Worker } from 'worker_threads';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const performCalculations = async () => {
    const numCores = os.cpus().length;
    const results = new Array(numCores);

    const promises = [];

    for (let i = 0; i < numCores; i++) {
        const worker = new Worker(path.join(__dirname, 'worker.js'));
        const startNumber = 10 + i;

        const promise = new Promise((resolve) => {
            worker.on('message', (result) => {
                results[i] = { status: 'resolved', data: result };
                resolve();
            });
            worker.on('error', () => {
                results[i] = { status: 'error', data: null };
                resolve();
            });
        });

        worker.postMessage(startNumber);
        promises.push(promise);
    }

    await Promise.all(promises);
    console.log(results);
    process.exit(0);
};

await performCalculations();