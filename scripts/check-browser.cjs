// 可选的浏览器回归。使用隔离的 Chromium 上下文和示例时间，不读写已有收藏。
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const site=process.argv[2]||'http://127.0.0.1:58637/';
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce',
    permissions:['clipboard-read','clipboard-write']});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const first=s=>page.locator(s).first(),click=s=>first(s).click(),read=s=>first(s).innerText();
  const select=(s,n)=>first(s).selectOption(String(n));
  const load=async()=>{await page.goto(site);await first('#pick').waitFor()};
  const stamp=async(...parts)=>{
   const ids=['year','month','day','hour','minute'];
   for(const [i,x] of parts.entries())await select('#'+ids[i],x);
  };
  const single=async()=>{await click('#form .primary');await first('.verse').waitFor()};
  const joint=async()=>{await click('#vForm .primary');await first('#meeting').waitFor();await click('#meeting > summary');await click('.cycles > summary')};
  const favorite=()=>click('[data-action=favorite]');
  await load();
  await stamp(1998,4,10,9,30);
  await click('#pick');await click('[data-play=liuyao]');
  await stamp(2026,2,4,4,2);
  for(const [i,n] of [7,7,7,9,8,8].entries())await select('#yao label:nth-child('+(i+1)+') select',n);
  await single();await click('[data-side="1"]');
  await click('.artDetail > summary');
  assert.match(await read('.artDetail h3'),/寅月/);
  await click('.toJoint');await joint();
  assert.equal(await read('#meeting [aria-pressed=true]'),'交后');
  assert.match(await read('.cycles tbody'),/庚寅/);
  await click('.cycles [data-action=options]');
  await page.fill('#vAt','2036-05-15T12:45');await click('#vForm .primary');
  await click('#reading .leftTools [data-action=joint]');
  assert.equal(await first('#vFollow').isChecked(),false);
  await joint();
  assert.match(await read('.periodHeader+p'),/2036-05-15 12:45/);
  await click('#reading [data-action=copy]');
  await page.waitForFunction(()=>navigator.clipboard.readText().then(s=>s.includes('系统拟作')));
  const verse=await page.evaluate(()=>navigator.clipboard.readText());
  assert(verse.replace(/\r/g,'').includes(await read('blockquote')));assert.doesNotMatch(verse,/生辰|解意|总批|白话|逐句|排盘输入|2036-05-15/);
  await click('details:has(> .chartInput) > summary');
  await click('#reading [data-action=copyChart]');
  await page.waitForFunction(()=>navigator.clipboard.readText().then(s=>s.includes('排盘输入')));
  const copied=await page.evaluate(()=>navigator.clipboard.readText());
  for(const word of ['1998-04-10','09:30','2026-02-04','04:02','立春后','7、7、7、9、8、8','2036-05-15','12:45'])assert(copied.includes(word),word);

  await load();
  await stamp(1996,1,1,6,37);await page.check('#unknown');await single();
  await click('#reading [data-action=home]');await page.uncheck('#unknown');
  assert.equal(await first('#hour').inputValue(),'6');assert.equal(await first('#minute').inputValue(),'37');
  await single();await click('.cycles > summary');await click('.cycles [data-action=options]');
  await page.fill('#vAt','1990-01-01T00:00');await click('#vForm .primary');
  if(!await first('.calendarCodes').isVisible())await click('.cycles > summary');
  await first('.calendarCodes').waitFor();
  assert.equal(await page.locator('.periodRead,.readThread').count(),0);

  await favorite();await click('[data-action=askDetail]');
  await click('[name=caseId][value="0"]');await click('#inquiry [type=submit]');
  await first('.selfReport').waitFor();await favorite();await click('[data-action=history]');
  await first('[data-wipe]').waitFor();assert.equal(await page.locator('[data-load]').count(),2);
  await click('[data-wipe]');assert.equal(await page.locator('[data-load]').count(),1);
  await click('[data-load="0"]');await favorite();assert.equal(await read('#favorite'),'收藏');
  assert.deepEqual(errors,[]);
  console.log('通过 · 单门转会判、独立参看、导出、时分恢复、出生前行运、收藏合并');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
