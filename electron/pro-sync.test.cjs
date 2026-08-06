const assert=require('assert'),fs=require('fs'),os=require('os'),path=require('path');
const s=require('./pro-sync.cjs');const root=fs.mkdtempSync(path.join(os.tmpdir(),'secab-sync-'));const l=s.layoutFrom(root);
const r={id:'1',uuid:'u1',codeGdo:'GDO1',updatedAt:new Date().toISOString(),syncState:{version:2}};
const w=s.writeOutbound(l,[r]);assert.equal(w[0].version,3);const inbound=path.join(l.inbound,path.basename(w[0].file));fs.copyFileSync(w[0].file,inbound);const old=new Date(Date.now()-5000);fs.utimesSync(inbound,old,old);const x=s.scan(l);assert.equal(x.incoming[0].uuid,'u1');assert.equal(x.incoming[0].version,3);console.log('RC71 pro sync OK');
