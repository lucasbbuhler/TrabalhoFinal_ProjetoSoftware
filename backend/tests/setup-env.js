import { config } from 'dotenv';
import fs from 'node:fs';

if (fs.existsSync('.env'))       config({ path: '.env', quiet: true });
if (fs.existsSync('.env.test'))  config({ path: '.env.test', override: true, quiet: true });

process.env.NODE_ENV = 'test';
