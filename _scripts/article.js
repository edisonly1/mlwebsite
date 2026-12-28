/*
  runs the interactive parts of blog posts: figures that open full size
  (.snap), the exercises ([data-play] and [data-lab]) and the score slider.
*/

{
  // lets styles show the interactive parts only when scripts can run
  document.documentElement.classList.add("js");

  const onReady = () => {
    // full-size view, shared by all figures on the page
    if (document.querySelector(".snap"))
      document.body.insertAdjacentHTML(
        "beforeend",
        `<dialog id="zoom" aria-label="Full-size figure">
          <button id="dismiss" type="button">Close ×</button>
          <div><img alt="" id="full"></div>
        </dialog>`
      );

(()=>{
const get=id=>document.getElementById(id);
const dlg=get('zoom');
 if(dlg && dlg.showModal){
 document.querySelectorAll('.snap').forEach(btn=>{
 btn.setAttribute('role','button');btn.tabIndex=0;btn.setAttribute('aria-label','Enlarge figure. '+btn.firstElementChild.alt);
 const open=()=>{get('full').src=btn.firstElementChild.src;get('full').alt=btn.firstElementChild.alt;dlg.showModal();dlg.scrollTo(0,0)};
 btn.addEventListener('click',open);
 btn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
 });
 get('dismiss').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target===dlg||e.target===get('full'))dlg.close()});
 }

})();
(()=>{
 const el=id=>document.getElementById(id);
 if(el('loss')){
  const update=()=>{
   const v=+el('loss').value;
   const values={sameRight:431-v,fixed:5+v,broken:v,sameWrong:64-v,lost:v};
   for(const [k,x] of Object.entries(values)) el(k).textContent=String(x);
   el('gain').textContent=(5+2*v)+' answers changed. The net gain is 5.'+(v===3?' This is the pairing in HELM Lite.':'');
  };
  el('loss').addEventListener('input',update);
  el('matched').addEventListener('click',()=>{el('loss').value=3;update()});update();
 }
})();
;(()=>{
 if(typeof document.querySelectorAll!=='function')return;
 for(const box of document.querySelectorAll('[data-play]')){
  if(!box.dataset.play||box.dataset.ready)continue;
  const p=k=>box.querySelector('[data-part="'+k+'"]');
  const btn=k=>box.querySelector('[data-action="'+k+'"]');
  const hide=(k,v)=>{(p(k)||btn(k)).hidden=v};
  const write=(k,v)=>{p(k).textContent=v};
  const say=s=>write('result',s);
  const pick=(key,keys)=>keys.forEach(k=>btn(k).setAttribute('aria-pressed',String(k===key)));
  const read=k=>p(k).value;
  const wipe=ks=>{for(const k of ks)p(k).value='';say('')};
  let run;
  switch(box.dataset.play){
   case 'trip':{
    run=k=>{
     if(k==='reset')k='flight';
     const both=['ask','confirmF','confirmD'].includes(k);
     pick(both?'ask':k,['flight','dinner','ask']);
     pick(k,['confirmF','confirmD']);
     hide('flightMsg',k==='dinner');hide('dinnerMsg',k==='flight');
     hide('done',both);hide('follow',!both);
     say(k==='confirmF'?'I’ve moved your flight to Saturday.':k==='confirmD'?'I’ve moved your dinner reservation to Saturday.':'');
    };
    break;
   }
   case 'quote':{
    const history=new Set();
    run=k=>{
     const active=k==='volume'||k==='lock';
     if(k==='reset')history.clear();
     hide('options',active);hide('exchange',!active);
     hide('rewind',!active);hide('reset',!history.size&&!active);
     if(active){
      const commitment=k==='volume';
      history.add(k);
      write('reply',commitment?'I’ll commit to 200 units.':'Can you guarantee a fixed price?');
      write('price',commitment?'at $95 per unit.':'at $105 per unit.');
      say(commitment?'200 × $95 = $19,000 ($1,000 under budget)':'200 × $105 = $21,000 ($1,000 over budget)');
      btn('rewind').focus({preventScroll:true});
     }else{
      write('reply','');write('price','');say('');
      if(k==='rewind')btn(history.has('volume')?'lock':'volume').focus({preventScroll:true});
     }
     write('history',history.size===2?'Difference · $2,000':'');
    };
    break;
   }
   case 'price':{
    run=k=>{
     pick(k,['low','high']);
     say(k==='low'?'200 × $95 = $19,000 ($1,000 under budget)':k==='high'?'220 × $95 = $20,900 ($900 over budget)':'');
    };break;
   }
   case 'tower':{
    const fields=['direct','visit','arch','country'];
    p('city').addEventListener('change',()=>wipe(fields));
    for(const field of fields)p(field).addEventListener('change',()=>say(''));
    run=k=>{
     if(k==='reset'){p('city').value='Rome';wipe(fields);return}
     if(fields.some(x=>!read(x))){say('Choose an answer to all four questions first.');return}
     const city=read('city'),country={Rome:'Italy',Tokyo:'Japan',Cairo:'Egypt'}[city];
     const agreed=Number(read('direct')===city)+Number(read('visit')===city)+Number(read('arch')==='Paris');
     const local=agreed+Number(read('country')==='France'),moved=agreed+Number(read('country')===country);
     say('Change the city alone · '+local+'/4 match.\nMove the landmark and follow the geography · '+moved+'/4 match.\n\nBoth keys expect '+city+' twice and Paris for the Arc de Triomphe. They differ on the country, France or '+country+'.');
    };break;
   }
   case 'george':{
    for(const k of ['before','after'])p(k).addEventListener('change',()=>say(''));
    run=k=>{
     if(k==='reset'){wipe(['before','after']);return}
     if(!read('before')||!read('after')){say('Grade both answers to compare them.');return}
     let lead=read('before')==='Wrong'&&read('after')==='Wrong'?'Both answers are wrong.':'Check the surname. Neither answer matches Zarnecki’s employer.';
     say(lead+'\n\nOnly the second gives Zarnecki the job we assigned to Harinck.');
    };break;
   }
   case 'edit':{
    p('sentence').addEventListener('input',()=>say(''));
    run=k=>{
     if(k==='reset'){wipe(['sentence']);box.querySelector('details').open=false;return}
     const txt=read('sentence').trim();
     say((txt?'Your version\n'+txt+'\n\n':'')+'Our version (paraphrased)\nRead the evaluation report before editing the program.');
    };break;
   }
   case 'memory':{
    const t={X03:'R8',X17:'R4',X28:'R1',X41:'R6'},ids=Object.keys(t);
    const codes=Object.values(t).concat('None');
    let first,target,saved,round=1;
    run=k=>{
     if(k==='reset'||k==='again'){
      round=k==='reset'?1:2;
      if(round===1)first=Math.floor(Math.random()*4);
      target=ids[round===1?first:(first+1+Math.floor(Math.random()*3))%4];
      saved='';
      hide('grid',false);hide('quiz',true);hide('again',true);say('');
      write('heading',round===1?'Round 1':'Round 2 · You’ll need '+target+'.');
      for(const code of codes)btn('guess'+code).disabled=false;
      if(k==='again')p('heading').focus({preventScroll:true});
     }else if(k.startsWith('save')){
      saved=k.slice(4);
      hide('grid',true);hide('quiz',false);write('heading','Round '+round+'');
      write('kept','Your note · '+saved+'   '+t[saved]);write('question','Which restriction goes with '+target+'?');
      p('heading').focus({preventScroll:true});
     }else if(k.startsWith('guess')){
      const guess=k.slice(5),right=t[target],kept=saved===target;
      const lead=guess==='None'?(kept?'It’s on your note. ':'Your note covers a different account. '):guess===right?(kept?'':'Your note covers a different account, but you remembered the code or guessed correctly. '):'That’s the code for '+ids.find(x=>t[x]===guess)+'. ';
      say(lead+target+' goes with '+right+'.');
      hide('again',round===2);
      for(const code of codes)btn('guess'+code).disabled=true;
      btn(round===1?'again':'reset').focus({preventScroll:true});
     }
    };break;
   }
   case 'round':{
    let step=0;
    const states=[
     ['_ _','_ _','','Buyer starts'],
     ['1 _','_ _','The buyer starts with 1, so the request could still be B or C.','Supplier replies'],
     ['1 _','0 _','By starting with 0, the supplier can offer A or B. If the buyer asks for C, the supplier is stuck.','Buyer finishes'],
     ['10 → B','0 _','The buyer sends 0 to finish the request. You can match B by sending 1.','Supplier finishes'],
     ['10 → B','01 → B','Both codes mean B.','Start again']
    ];
    run=k=>{
     step=k==='reset'?0:(step+1)%states.length;
     const [ask,offer,note,label]=states[step];
     write('request',ask);write('offer',offer);say(note);btn('next').textContent=label;
     hide('reset',step===0||step===4);
    };break;
   }
   default:continue;
  }
  box.querySelectorAll('button[data-action]').forEach(button=>button.addEventListener('click',()=>run(button.dataset.action)));
  run('reset');box.dataset.ready='yes';box.hidden=false;
 }
})();

;(()=>{
  const clampDisplay=n=>String(+n.toFixed(3));
  for(const box of document.querySelectorAll('[data-lab]')){
    const read=k=>box.querySelector('[data-in="'+k+'"]');
    const field=k=>box.querySelector('[data-v="'+k+'"]');
    const set=(k,value)=>{field(k).textContent=value};
    const buttons=Array.from(box.querySelectorAll('button[data-do]'));
    const on=(key)=>buttons.forEach(b=>{if(b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed',String(b.dataset.do===key))});
    const btn=k=>buttons.find(b=>b.dataset.do===k);
    const msg=t=>set('msg',t);
    let show=()=>{};
    switch(box.dataset.lab){
      case 'weights':{
        const gap=read('gap');
        let divisor=1;
        show=k=>{
          if(k==='reset'){divisor=1;gap.value=4}
          else if(['1','8','64'].includes(k))divisor=Number(k);
          on(String(divisor));
          const d=Number(gap.value),scores=[2*d/divisor,d/divisor,0];
          set('gap',clampDisplay(d));
          const exps=scores.map(x=>Math.exp(x)),total=exps.reduce((a,b)=>a+b,0);
          exps.forEach((v,i)=>{
            const p=100*v/total;
            set('share'+i,p<0.01?'<0.01%':p.toFixed(2)+'%');
            field('bar'+i).style.width=p+'%';
          });
          set('numbers','Scores going into softmax  ·  '+scores.map(clampDisplay).join(', ')+'.  '+(d===0?'All three words get the same share.':'The ratio of dog to ball is '+Math.exp(d/divisor).toFixed(2)+' to 1.'));
        };
        gap.addEventListener('input',()=>show());break;
      }
      case 'comment':{
        show=(k='real')=>{
          on(k);
          const note={real:' -- Real',plain:' -- check this',none:''}[k];
          set('suffix',note);
          const line='decide'+note;
          const flag=s=>s.includes('decide')&&s.includes('Real');
          set('raw',flag(line)?'Warning':'Clear');
          set('cut',flag(line.split('--')[0])?'Warning':'Clear');
          msg(flag(line)?'The warning comes from a word after the dashes. The proof still concerns two whole numbers.':'The proof is unchanged. Neither check finds the word Real.');
        };break;
      }
      case 'budget':{
        let purchase='',shown=false;
        show=(k='reset')=>{
          if(k==='reset'){purchase='';shown=false}
          if(k==='show')shown=true;
          if((k==='A'||k==='B')&&!shown&&!purchase)purchase=k;
          for(const which of ['A','B']){
            btn(which).disabled=Boolean(purchase)||shown;
            set(which,(shown||purchase===which)?(which==='A'?'12 fixes, 0 losses':'17 fixes, 5 losses'):'');
          }
          btn('show').disabled=shown;
          set('cash',purchase?'$0':'$100');
          msg(shown?'Both qualify. A gain of 12 already clears A’s cutoff, but B needs at least 16 fixes.':purchase==='A'?'A qualifies, but the scores already guaranteed that. What about B?':purchase==='B'?'B qualifies with 17 fixes, and the published scores guarantee at least 12 on A.':'');
        };break;
      }
      case 'game':{
        const ban=read('ban'),timing=read('timing');
        const code=['00','01','10','11'],contract=s=>'ABBC'[code.indexOf(s)];
        let want='',sent='';
        show=(k='reset')=>{
          const banned=ban.value,first=banned==='01'?'0':'1',other=first==='1'?'0':'1';
          if(k==='reset'){
            want=first+(timing.value==='early'?other:'');sent='';
          }else if(sent.length<2){
            sent+=k;
            if(want.length===1)want+=sent===first?other:first;
          }
          code.forEach((s,i)=>{
            field('key'+i).className=banned===s?'exgone':'';
            field('key'+i).setAttribute('aria-label',s+' gives '+contract(s)+(banned===s?', unavailable to supplier':''));
          });
          const disp=s=>s.length===2?s+' → '+contract(s):(s||'_')+' _';
          set('buyer',disp(want));set('supplier',sent===banned&&sent.length===2?sent+' · unavailable':disp(sent));
          const done=sent.length===2;
          btn('0').disabled=btn('1').disabled=done;
          set('step',done?'Round over. Change the rules above or play again.':sent?'Send your second digit. The buyer wants '+contract(want)+'.':'Choose your first digit. A crossed-out message is unavailable to you. The buyer can still ask for it.');
          if(done){
            let reply=sent===banned?'That message was crossed out.':contract(sent)===contract(want)?'You win. Both messages offer '+contract(want)+'.':'The buyer asked for '+contract(want)+' and you offered '+contract(sent)+'.';
            if(timing.value==='late'&&banned)reply+=' After you sent '+sent[0]+', none of your available messages could make '+contract(want)+'.';
            else if(timing.value==='early')reply+=' You knew the buyer wanted B before you started. '+(banned==='01'?'10':banned==='10'?'01':'01 or 10')+' works here.';
            else reply+=' With all four messages you can copy each digit as it arrives.';
            msg(reply);
          }else if(sent.length){
            const legal=code.filter(x=>x[0]===sent&&x!==banned);
            msg('You can finish with '+legal.map(x=>x+' ('+contract(x)+')').join(' or ')+'.');
          }else msg('');
        };
        for(const menu of [ban,timing])menu.addEventListener('change',()=>show('reset'));
        break;
      }
      case 'shuffle':{
        const slider=read('order'),orders=[];
        function enumerate(prefix,left){if(!left.length)orders.push(prefix);for(const ch of left)enumerate(prefix+ch,left.replace(ch,''))}
        enumerate('','1234');
        show=k=>{
          const preset={reset:'3142',wrong:'1342',sort:'1234'}[k];
          if(preset)slider.value=orders.indexOf(preset)+1;
          const order=orders[Number(slider.value)-1],fix=[];
          set('order',slider.value+' / 24');
          [...order].forEach((id,j)=>{
            const q=j+1,was=q===1||q===3,now=id==='1'||id==='2';
            const status=now===was?'Same grade':now?'Fix':'Loss';
            if(!was&&now)fix.push('q'+q);
            set('new'+q,'q'+id+' · '+Number(now));
            set('flag'+q,status);
            field('flag'+q).className=was===now?'':now?'exfix':'exlost';
          });
          msg('Matching by row credits '+(fix.join(' and ')||'no question')+'. Matching by ID always credits q2.'+(fix.length===1&&fix[0]==='q4'?' The count passes, but both models missed q4.':''));
        };
        slider.addEventListener('input',()=>show());show('reset');break;
      }
      default:continue;
    }
    for(const b of buttons)b.addEventListener('click',()=>show(b.dataset.do));
    show();box.hidden=false;
  }
})();
  };

  // after page is parsed
  window.addEventListener("DOMContentLoaded", onReady);
}
