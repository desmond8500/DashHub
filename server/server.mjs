import http from 'node:http'
import fs from 'node:fs'
import {randomBytes} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
if(!fs.existsSync('.key'))fs.writeFileSync('.key',randomBytes(24).toString('hex'),{mode:0o600})
const key=fs.readFileSync('.key','utf8').trim()
if(!key)throw Error('Clé vide')
let state=fs.existsSync('data.json')?JSON.parse(fs.readFileSync('data.json')):{rev:null,apps:null}
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 const end=(status,data)=>{res.writeHead(status);res.end(JSON.stringify(data))}
 if(req.url!='/sync')return end(404)
 res.setHeader('Access-Control-Allow-Origin','*')
 res.setHeader('Access-Control-Allow-Headers','Authorization, Content-Type')
 res.setHeader('Access-Control-Allow-Methods','GET, POST')
 if(req.method==='OPTIONS')return end(204)
 if(req.headers.authorization!=='Bearer '+key)return end(401)
 if(req.method==='GET')return end(200,state)
 if(req.method!=='POST')return end(405)
 try{
 let body=''
 req.setEncoding('utf8')
 for await(const chunk of req){body+=chunk;if(body.length>2000000)return end(413)}
 const {rev,apps}=JSON.parse(body)
 if(rev!==state.rev)return end(409)
 if(!Array.isArray(apps)||!apps.every(a=>typeof a.name==='string'&&['repo','site','release'].every(k=>!a[k]||/^https?:\/\//i.test(a[k]))))return end(400)
 const next={rev:randomBytes(16).toString('hex'),apps}
 fs.writeFileSync('next.tmp',JSON.stringify(next),{mode:0o600})
 if(state.rev)fs.copyFileSync('data.json','previous.json')
 fs.renameSync('next.tmp','data.json')
 state=next;end(200,state)
 }catch{end(500)}
}).listen(process.env.PORT||3000,process.env.HOST||'127.0.0.1')
