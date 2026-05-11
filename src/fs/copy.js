import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const copy = async () => {
    const sourceDir = path.join(__dirname, 'files');
    const destDir = path.join(__dirname, 'files_copy');

    try {
        await fs.access(sourceDir);
        await fs.access(destDir);
        throw new Error('FS operation failed');
    } catch (err) {
        if (err.code === 'ENOENT') {
            await fs.cp(sourceDir, destDir, { recursive: true });
            console.log('Folder copied');
        } else {
            throw new Error('FS operation failed');
        }
    }
};

await copy();