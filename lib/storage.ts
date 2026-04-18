import path from 'path';

export function getDataDir(): string {
  return process.env.DATA_DIR || path.join(process.cwd(), 'data');
}

export function getLockDir(): string {
  return path.join(getDataDir(), '_locks');
}
