const {chromium}=require('/tmp/velmora-browser/node_modules/playwright');
const fs=require('fs');
const path=require('path');
(async()=>{
const root=path.resolve(__dirname,'..');
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const results=[];const errors=[];
const page=await browser.newPage({viewport:{width:1440,height:1000}});
page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure().errorText));
await page.goto('file://'+root+'/index.html');
for(const [width,height] of [[1440,1000],[1024,900],[768,1024],[390,844],[320,740]]){
 await page.setViewportSize({width,height});await page.screenshot({path:root+`/qa/${width}.png`,fullPage:true});
 results.push({viewport:`${width}x${height}`,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth)});
}
await page.setViewportSize({width:1440,height:1000});
await page.getByRole('link',{name:'Plan your next workshop'}).first().click();
await page.waitForTimeout(700);
results.push({cta:await page.evaluate(()=>location.hash==='#planner')});
await page.locator('#seats').fill('12');await page.locator('#price').fill('50');await page.locator('#duration').selectOption('180');await page.locator('#start').fill('23:30');
await page.getByRole('button',{name:'Update my plan'}).click();
results.push({calculation:{clay:await page.locator('#result-clay').innerText(),revenue:await page.locator('#result-revenue').innerText(),end:await page.locator('#end-note').innerText()}});
await page.locator('#workshop-name').fill('<img src=x onerror=alert(1)>');await page.getByRole('button',{name:'Update my plan'}).click();
results.push({textSafe:await page.locator('#result-name img').count()===0});
const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Download studio sheet'}).click();const download=await dl;await download.saveAs(root+'/qa/downloaded-sheet.txt');
results.push({download:download.suggestedFilename(),downloadCorrect:fs.readFileSync(root+'/qa/downloaded-sheet.txt','utf8').includes('£600')});
await page.locator('#seats').fill('0');await page.getByRole('button',{name:'Update my plan'}).click();results.push({invalidSeatsRejected:await page.locator('#seats').evaluate(el=>!el.validity.valid)});
await page.locator('#seats').fill('8');await page.locator('#workshop-name').fill('  ');await page.getByRole('button',{name:'Update my plan'}).click();results.push({blankNameRejected:await page.locator('#workshop-name').evaluate(el=>!el.validity.valid)});
for(const detail of await page.locator('details').all()){await detail.locator('summary').click();if(!await detail.getAttribute('open') && await detail.getAttribute('open')!== '')throw Error('FAQ failed');await detail.locator('summary').click();}
results.push({faq:'All four open and close'});
await page.reload();await page.keyboard.press('Tab');results.push({keyboardFirstFocus:await page.evaluate(()=>document.activeElement.textContent),focusOutline:await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle)});
await page.keyboard.press('Enter');results.push({skipLink:await page.evaluate(()=>location.hash==='#main')});
await page.locator('summary').first().focus();await page.keyboard.press('Enter');results.push({keyboardFaq:await page.locator('details').first().evaluate(el=>el.open)});await page.keyboard.press('Space');
await page.emulateMedia({reducedMotion:'reduce'});results.push({reducedMotion:await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)});
await page.setViewportSize({width:720,height:500});results.push({equivalent200PercentReflow:await page.evaluate(()=>document.documentElement.scrollWidth===document.documentElement.clientWidth)});
const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.goto('file://'+root+'/index.html');results.push({noJS:{heading:await nojs.locator('h1').innerText(),notice:await nojs.locator('noscript').innerText(),disabled:await nojs.getByRole('button',{name:'Update my plan'}).isDisabled()}});await nojs.screenshot({path:root+'/qa/no-js.png',fullPage:true});
results.push({errors});fs.writeFileSync(root+'/qa/results.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
