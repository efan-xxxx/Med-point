const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.MED_POINT_BROWSER_PATH?{executablePath:process.env.MED_POINT_BROWSER_PATH}:{})});
 try{
  const context=await browser.newContext({viewport:{width:1440,height:1024},permissions:['clipboard-read','clipboard-write']});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));const requests=[];page.on('request',r=>requests.push(r.url()));
  await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
  assert.equal(await page.locator('#bodyMap [data-region]').count(),24);assert.equal(await page.locator('#copy').isDisabled(),true);
  if(process.env.MED_POINT_SCREENSHOTS)await page.screenshot({path:path.join(__dirname,'desktop.png'),fullPage:true});
  await page.locator('[data-region="front-左-shoulder"]').click();assert.match(await page.locator('#summary').innerText(),/左肩部/);
  await page.getByRole('button',{name:'NRS 0 分',exact:true}).click();assert.match(await page.locator('#summary').innerText(),/0\/10/);
  await page.getByRole('button',{name:'NRS 0 分',exact:true}).click();assert.match(await page.locator('#summary').innerText(),/NRS）：未填写/);
  await page.getByRole('button',{name:'NRS 8 分',exact:true}).click();await page.getByRole('button',{name:'刺痛 / 锐痛',exact:true}).click();await page.locator('#field-onset').selectOption('近期（数天）');await page.locator('#notes').fill('测试记录 <script>无执行</script>');
  await page.getByRole('button',{name:'背面',exact:true}).click();assert.equal(await page.locator('#bodyMap [data-region]').count(),25);await page.locator('[data-region="back-lower-back"]').click();
  await page.getByRole('button',{name:'NRS 4 分',exact:true}).click();assert.match(await page.locator('#summary').innerText(),/左肩部[\s\S]*8\/10[\s\S]*下背部[\s\S]*4\/10/);
  await page.getByRole('button',{name:'编辑左肩部',exact:true}).click();assert.equal(await page.getByRole('button',{name:'NRS 8 分',exact:true}).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('#notes').inputValue(),'测试记录 <script>无执行</script>');
  await page.locator('#copy').click();const clip=await page.evaluate(()=>navigator.clipboard.readText());assert.match(clip,/本工具仅用于症状记录/);assert.match(clip,/左肩部/);
  if(process.env.MED_POINT_SCREENSHOTS)await page.screenshot({path:path.join(__dirname,'desktop-filled.png'),fullPage:true});
  await page.getByRole('button',{name:'移除左肩部',exact:true}).click();assert.doesNotMatch(await page.locator('#summary').innerText(),/左肩部/);
  page.once('dialog',d=>d.accept());await page.locator('#reset').click();assert.equal(await page.locator('#copy').isDisabled(),true);assert.equal(await page.locator('#count').innerText(),'已选 0 个部位');
  await page.setViewportSize({width:390,height:844});if(process.env.MED_POINT_SCREENSHOTS)await page.screenshot({path:path.join(__dirname,'mobile.png'),fullPage:true});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.deepEqual(errors,[]);assert.equal(requests.filter(x=>x.startsWith('http')).length,0);
  console.log('PASS: body maps, selection, 0 vs unset, individual records, fields, cross-view, copy, remove, reset, mobile width, no network requests, no page errors.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});