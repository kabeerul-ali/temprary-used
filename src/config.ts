import 'dotenv/config';
import { z } from 'zod';
export const config = z.object({
 HOST:z.enum(['127.0.0.1','localhost']).default('127.0.0.1'),
 PORT:z.coerce.number().int().min(1).max(65535).default(4310),
 FFMPEG_PATH:z.string().default('ffmpeg'), FFPROBE_PATH:z.string().default('ffprobe'),
 CHROMIUM_PATH:z.string().default(''), ASSETS_DIR:z.string().default('./assets'),
 OUTPUT_DIR:z.string().default('./outputs'), TEMP_DIR:z.string().default('./temp'),
 RENDER_QUALITY:z.enum(['low','medium','high']).default('low'),
 MAX_CONCURRENT_JOBS:z.coerce.number().int().min(1).max(4).default(1)
}).parse(process.env);
