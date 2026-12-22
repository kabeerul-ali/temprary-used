import {Asset} from '../../packages/schema/asset.mjs';
export function installAssets(app,db){
db.exec('CREATE TABLE IF NOT EXISTS assets(id TEXT PRIMARY KEY, kind TEXT NOT NULL, payload TEXT NOT NULL)');
app.get('/api/assets',(req,res)=>res.json(db.prepare('SELECT payload FROM assets ORDER BY id').all().map(r=>JSON.parse(r.payload))));
app.put('/api/assets/:id',(req,res)=>{const p=Asset.safeParse(req.body);if(!p.success||p.data.id!==req.params.id)return res.status(400).json({error:'Invalid asset',issues:p.success?[]:p.error.issues});db.prepare('INSERT INTO assets VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET kind=excluded.kind,payload=excluded.payload').run(p.data.id,p.data.kind,JSON.stringify(p.data));res.json(p.data);});
app.delete('/api/assets/:id',(req,res)=>{res.json({deleted:db.prepare('DELETE FROM assets WHERE id=?').run(req.params.id).changes>0});});
}