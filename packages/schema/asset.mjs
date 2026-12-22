import {z} from 'zod';
import {aliases} from './project.mjs';
const common={id:z.string().regex(/^[a-z][a-z0-9_-]{1,63}$/),name:z.string().trim().min(1).max(100)};
export const Asset=z.discriminatedUnion('kind',[
z.object({...common,kind:z.literal('character'),voiceAlias:z.enum(aliases),code:z.string().min(1).max(50000)}).strict(),
z.object({...common,kind:z.literal('voice'),voiceAlias:z.enum(aliases)}).strict(),
...['bgm','sfx'].map(kind=>z.object({...common,kind:z.literal(kind),code:z.string().min(1).max(50000)}).strict())
]);