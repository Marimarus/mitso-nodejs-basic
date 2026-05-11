import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const spawnChildProcess = async (args) => {
    const scriptPath = path.join(__dirname, 'script.js');
    const child = spawn('node', [scriptPath, ...args], { stdio: 'inherit' });

    child.on('error', () => {
        console.error('FS operation failed');
    });
};

await spawnChildProcess(['arg1', 'arg2', 'arg3']);