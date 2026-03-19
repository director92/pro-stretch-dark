import { readFile, writeFile } from 'fs/promises';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'instructors.json');

export async function GET() {
  const data = await readFile(DATA_FILE, 'utf-8');
  return Response.json(JSON.parse(data));
}

export async function POST(request: Request) {
  const body = await request.json();
  await writeFile(DATA_FILE, JSON.stringify(body, null, 2), 'utf-8');
  return Response.json({ success: true });
}
