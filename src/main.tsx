import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {compileTimeline} from './schema';
import './style.css';
const sample={schemaVersion:1,title:'Village demo',output:{width:1280,height:720,fps:24},seed:42,scenes:[{id:'s1',durationFrames:120,environment:'village_night',characters:[],camera:[{frame:0,position:[0,2,5],target:[0,1,0]}],actions:[],dialogues:[],audio:[]}]};
function App(){const [value,setValue]=useState(JSON.stringify(sample,null,2));const [result,setResult]=useState('');return <main><h1>3D Video Studio</h1><p>Foundation preview — JSON validation only. Rendering is not implemented yet.</p><input type="file" accept=".json,application/json" onChange={async e=>{const f=e.target.files?.[0];if(f)setValue(await f.text())}}/><textarea aria-label="Project JSON" value={value} onChange={e=>setValue(e.target.value)}/><button onClick={()=>{try{const p=compileTimeline(JSON.parse(value));setResult('Valid structure: '+p.totalFrames+' frames, '+p.durationSeconds+' seconds. Asset preflight pending.')}catch(e){setResult(String(e))}}}>Validate JSON</button><pre role="status">{result}</pre></main>}
createRoot(document.getElementById('root')!).render(<App/>);
