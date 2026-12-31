browser.action.onClicked.addListener(async()=>{
 const url=browser.runtime.getURL("index.html")
 const tab=(await browser.tabs.query({currentWindow:true})).find(t=>t.url===url)
 if(tab) await browser.tabs.update(tab.id,{active:true})
 else await browser.tabs.create({url})
})
