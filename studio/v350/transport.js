(() => {
  'use strict';
  const initial = window.STUDIO_DEFAULTS.initial;
  const panel = document.createElement('section');
  panel.id='st-landing'; panel.className='st-landing';
  document.body.append(panel);
  let mode, rev, ticket, access, sent=false;
  const encoder=new TextEncoder();
  function child(tag,value){
    const el=document.createElement(tag);
    if(value)el.textContent=value;
    panel.append(el);return el;
  }
  function button(title,fn){const b=child('button',title);b.type='button';b.onclick=fn;return b}
  function message(title,body){
    panel.hidden=false;panel.replaceChildren();
    child('h1',title);child('p',body);
  }
  function base64(bytes){
    let result='';
    for(let i=0;i<bytes.length;i+=16384)result+=String.fromCharCode(...bytes.subarray(i,i+16384));
    return btoa(result);
  }
  async function inflate(data){
    if(!/^[\w-]{1,2000}$/.test(data))throw Error();
    const bytes=Uint8Array.from(atob(data.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
    const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
    const parts=[];let length=0;
    while(true){
      const {value,done}=await reader.read();
      if(done)break;
      if((length+=value.byteLength)>320000){await reader.cancel();throw Error()}
      parts.push(value);
    }
    return JSON.parse(await new Blob(parts).text());
  }
  function open(packet,channel){
    if(channel!=='file'&& !/^[\w-]{43}$/.test(packet.rev||''))throw Error('Повторите подключение на магнитоле.');
    if(channel==='telegram'&& (packet.format!=='panorama.studio/1'||!/^[\w-]{24}$/.test(packet.ticket||'')))
      throw Error('Откройте исходный файл Panorama-Studio.json.');
    let layout=packet.layout;
    if(packet.compact===true){
      layout={...initial,...layout};
      for(const field of ['tiles','links'])layout[field]=layout[field].map((entry,i)=>{
        const ref=initial[field][i];
        return ref&&ref.kind===entry.kind?{...ref,...entry}:entry;
      });
    }
    mode=channel;rev=packet.rev;ticket=packet.ticket;
    window.openStudio(layout,{mode,apps:Array.isArray(packet.apps)?packet.apps:[],width:packet.width||2000,height:packet.height||1200});
    panel.hidden=true;
  }
  function pickFile(hint){
    message('Panorama · Редактор',hint);
    const file=child('input');file.type='file';file.accept='.json,application/json,text/plain';
    file.onchange=async()=>{
      const f=file.files[0];if(!f)return;
      try{
        if(f.size>2300000)throw Error();
        const data=JSON.parse(await f.text());
        if(data.format==='panorama.studio/1')open(data,'telegram');
        else open({layout:data.layout||data},'file');
      }catch(e){pickFile('Файл не подошёл. Выберите исходный JSON из чата Panorama.')}
    };
    button('Попробовать на примере',()=>open({layout:initial},'file'));
  }
  function exportFile(json,name,viaBot){
    const file=new File([json],name,{type:'application/json'});
    const url=URL.createObjectURL(file);
    panel.classList.add('output');
    message(viaBot?'Верните файл боту':'Сохраните макет',viaBot?
      'Отправьте этот файл без переименования в тот же личный чат с ботом. На магнитоле выберите «Проверить изменения» и просмотрите макет.':
      'Сохраните JSON через «Файлы». Его можно снова открыть в этом редакторе.');
    if(navigator.canShare?.({files:[file]}))button('Поделиться файлом',async()=>{
      try{await navigator.share({files:[file]})}
      catch(e){if(e.name!=='AbortError')child('p','Сохраните файл и прикрепите его в чате вручную.')}
    });
    const a=child('a','Скачать JSON');a.href=url;a.download=name;
    button('Вернуться к макету',()=>{panel.hidden=true;panel.classList.remove('output');URL.revokeObjectURL(url)});
  }
  async function api(path,secret,body){
    const headers={Authorization:'Bearer '+secret};
    if(body)headers['Content-Type']='application/json';
    let res;
    try{res=await fetch('/api/'+path,{method:body?'POST':'GET',body,headers,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'same-origin'})}
    catch(e){throw Error('Нет соединения. Убедитесь, что оба устройства в одной сети и Panorama открыта.')}
    const data=await res.json();
    if(!res.ok)throw Error(data.error||'Откройте новый QR на магнитоле.');
    return data;
  }
  window.submitStudio=async(layout,photo)=>{
    if(sent)throw Error('Заявка уже отправлена. Откройте новый макет с магнитолы.');
    const packet={layout,rev};
    if(encoder.encode(JSON.stringify(layout)).length>130000)throw Error('Макет слишком большой. Сократите число виджетов.');
    if(photo){
      if(photo.size>1572864)throw Error('Выберите фото поменьше.');
      packet.photo=base64(new Uint8Array(await photo.arrayBuffer()));
    }
    if(mode==='wifi'){
      const reply=await api('apply',access,JSON.stringify(packet));
      if(!reply.ok)throw Error('Проверьте запрос на магнитоле.');
      sent=true;
      return 'На магнитоле нажмите «Посмотреть», затем «Применить».';
    }
    if(mode==='file'){
      exportFile(JSON.stringify(photo?packet:layout),'Panorama.json',false);
      return 'Макет готов к сохранению';
    }
    packet.format='panorama.studio/1';packet.ticket=ticket;
    const json=JSON.stringify(packet);
    const web=window.Telegram?.WebApp;
    if(!photo&&web&&web.platform&&web.platform!=='unknown'){
      const prefix='P350.'+ticket+'.';
      let payload=prefix+'J'+json;
      if(encoder.encode(payload).length>4096&&window.CompressionStream){
        const stream=new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
        const data=new Uint8Array(await new Response(stream).arrayBuffer());
        payload=prefix+'G'+base64(data).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
      }
      if(encoder.encode(payload).length<=4096){
        try{web.sendData(payload);sent=true;return 'Проверьте изменения на магнитоле.'}catch(e){/* offer document instead */}
      }
    }
    exportFile(json,'Panorama-Edit-'+ticket.slice(0,8)+'.json',true);
    return 'Макет готов для отправки в чат';
  };
  async function start(){
    const params=new URLSearchParams((window.__PANORAMA_HASH||location.hash).slice(1));
    delete window.__PANORAMA_HASH;
    if(location.hash)history.replaceState(null,'',location.pathname);
    const wifi=params.get('wifi'),data=params.get('p');
    if(wifi&&location.protocol==='http:'&&/^[\w-]{43}$/.test(wifi)){
      message('Подключение к Panorama','Нажмите «Подключить» на магнитоле в течение минуты. Держите эту вкладку открытой.');
      try{
        access=(await api('pair',wifi,'{}')).token;
        open(await api('layout',access),'wifi');
      }catch(e){message('Подключение прервано',e.message+' Откройте новый QR на магнитоле.')}
      return;
    }
    const app=window.Telegram?.WebApp;
    if(app){app.ready();app.expand()}
    if(data&&data!=='file'&&window.DecompressionStream){
      try{open(await inflate(data),'telegram');return}catch(e){/* legacy iOS, invalid or truncated hash */}
    }
    pickFile(data?'Сохраните Panorama-Studio.json из чата с ботом в «Файлы» и выберите его здесь.':
      'Выберите макет из чата с ботом или откройте пример. Для работы по Wi-Fi отсканируйте QR с экрана магнитолы.');
  }
  start().catch(()=>message('Ошибка загрузки','Откройте редактор заново из Panorama.'));
})();
