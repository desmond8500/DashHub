// One conditional write keeps the catalog and all its tasks consistent.
async function kintoRequest(config, body) {
  const credentials = new TextEncoder().encode(config.user + ':' + config.token)
  const headers = {Authorization:'Basic '+btoa(String.fromCharCode(...credentials))}
  const collection = config.url + '/buckets/default/collections/dashhub'
  const url = collection + '/records/catalog'
  const options = {headers, redirect:'error', cache:'no-store', credentials:'omit'}
  const request = (path, opts={}) => fetch(path, {...options,...opts,signal:AbortSignal.timeout(12000)})
  let response
  if(body){
    const {rev,apps}=JSON.parse(body)
    headers['Content-Type']='application/json'
    if(rev===null) headers['If-None-Match']='*'
    else headers['If-Match']='"'+rev+'"'
    response=await request(url,{method:'PUT',body:JSON.stringify({data:{apps}})})
  }else{
    response=await request(url)
    if(response.status===404){
      const check=await request(collection)
      if(check.status===404){
        const created=await request(collection,{method:"PUT",headers:{...headers,"If-None-Match":"*","Content-Type":"application/json"},body:JSON.stringify({data:{}})})
        if(!created.ok)throw Error(String(created.status))
        return {rev:null,apps:null}
      }
      if(!check.ok)throw Error(String(check.status))
      return {rev:null,apps:null}
    }
  }
  if(!response.ok)throw Error(String(response.status))
  const {data}=await response.json()
  if(!Number.isSafeInteger(data?.last_modified)||!Array.isArray(data.apps))throw Error('invalid')
  return {rev:data.last_modified,apps:data.apps}
}

// Reconcile by stable ID. A delete against an edit requires a user decision.
function mergeCatalog(base,local,remote){
  const conflict=Symbol()
  function mergeRows(before,left,right,apps){
    const [b,l,r]=[before,left,right].map(rows=>new Map(rows.map(x=>[x.id,x])))
    const output=[]
    for(const id of new Set([...l.keys(),...r.keys()])){
      const old=b.get(id),mine=l.get(id),theirs=r.get(id)
      let value
      if(same(mine,theirs)||same(old,theirs))value=mine
      else if(same(old,mine))value=theirs
      else if(apps&&old&&mine&&theirs){
        const {tasks:a=[],...x}=old,{tasks:c=[],...y}=mine,{tasks:d=[],...z}=theirs
        if(!same(x,y)&&!same(x,z)&&!same(y,z))throw conflict
        value={...(same(x,y)?z:y),tasks:mergeRows(a,c,d,false)}
      }else throw conflict
      if(value)output.push(value)
    }
    return output
  }
  try{return mergeRows(base,local,remote,true)}
  catch(e){if(e!==conflict)throw e;return null}
}
