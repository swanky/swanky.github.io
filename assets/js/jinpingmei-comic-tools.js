'use strict';
// Render only on request. No reader data or text is sent to a QR service.
function setupComicCard(byId){
  const maker=byId('card-maker'),canvas=byId('card'),status=byId('card-status');
  const save=byId('save-card'),send=byId('send-card'),words=byId('card-words');
  const size=byId('card-size');
  let selected,version=0,objectURL;
  function clear(){
    version++;
    if(objectURL)URL.revokeObjectURL(objectURL);
    objectURL=null;
    canvas.hidden=save.hidden=send.hidden=true;
    save.removeAttribute('href');send.onclick=null;
    status.textContent='';
  }
  async function draw(){
    clear();
    if(!maker.open)return;
    const ticket=version;
    const {src,url,line,label,mark}=selected;
    status.textContent='正在排版…';
    try {
      const image=new Image();
      image.crossOrigin='anonymous';image.src=src;
      const [{default:qrcode}]=await Promise.all([
        import('../vendor/qrcode-generator/2.0.4/qrcode.mjs'),
        image.decode(),document.fonts.load('600 40px "Comic TC Serif"'),
        document.fonts.load('500 28px "Comic TC Sans"')
      ]);
      if(ticket!==version)return;
      const qr=qrcode(0,'M');
      qr.addData(url);qr.make();
      const height=Number(size.value);
      canvas.width=1080;canvas.height=height;
      const ctx=canvas.getContext('2d');
      const ink='#28241e',paper='#f5f0e6',red='#862f26';
      const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
      const type=(s,x,y,font,color=ink)=>{
        ctx.font=font;ctx.fillStyle=color;ctx.fillText(s,x,y);
      };
      rect(0,0,1080,height,paper);
      const tall=height>1080,top=tall?200:46,bottom=height-(tall?205:46);
      rect(54,top,8,46,red);
      type('金瓶梅詞話漫畫',82,top+38,'700 43px "Comic TC Serif"',red);
      ctx.textAlign='right';
      type(label,1026,top+35,'500 28px "Comic TC Sans"');
      ctx.textAlign='left';
      const text=words.checked?line:'';
      const fontSize=tall?43:text.length>75?29:text.length>38?34:40;
      const font='600 '+fontSize+'px "Comic TC Serif"';
      ctx.font=font;
      const lines=[];
      for(const part of text.split('\n')){
        let row='';
        for(const char of part){
          if(row&&ctx.measureText(row+char).width>710){
            if('，。！？、：；」』）'.includes(char)){row+=char;lines.push(row);row='';continue;}
            lines.push(row);row='';
          }
          row+=char;
        }
        if(row)lines.push(row);
      }
      const leading=Math.round(fontSize*1.42);
      const footer=bottom-Math.max(190,leading*lines.length+54);
      const y=top+76,h=footer-y-32;
      const scale=Math.min(972/image.naturalWidth,h/image.naturalHeight);
      const w=image.naturalWidth*scale,imgH=image.naturalHeight*scale;
      // Preserve the full composition, including the sides of panoramic panels.
      rect(54,y,972,h,ink);
      ctx.drawImage(image,(1080-w)/2,y+(h-imgH)/2,w,imgH);
      lines.forEach((s,i)=>type(s,54,footer+fontSize+i*leading,font));
      type('史旺基工作室　·　掃碼讀這一格',54,bottom-10,'500 26px "Comic TC Sans"',red);
      const count=qr.getModuleCount(),unit=Math.floor(202/(count+8)),side=unit*(count+8);
      rect(1026-side,bottom-side,side,side,'#fff');
      for(let r=0;r<count;r++)for(let c=0;c<count;c++){
        if(qr.isDark(r,c))rect(1026-side+(4+c)*unit,bottom-side+(4+r)*unit,unit,unit,'#000');
      }
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.95));
      if(ticket!==version)return;
      if(!blob)throw Error('encode');
      const name='jinpingmei-'+mark.n+'-'+mark.page+'-'+mark.panel+'-'+height+'.jpg';
      objectURL=URL.createObjectURL(blob);
      save.href=objectURL;save.download=name;
      save.hidden=canvas.hidden=false;
      status.textContent='掃描右下角，就能從這一格開始讀。';
      maker.scrollIntoView({block:'nearest',behavior:'instant'});
      if(navigator.canShare&&navigator.share&&window.File){
        const files=[new File([blob],name,{type:blob.type})];
        if(navigator.canShare({files})){
          send.hidden=false;
          send.onclick=async()=>{
            try {await navigator.share({files});}
            catch(error){if(error.name!=='AbortError')status.textContent='請先下載圖片，再分享給朋友。';}
          };
        }
      }
    } catch {
      if(ticket===version)status.textContent='圖片暫時無法製作，請重試或先複製連結。';
    }
  }
  maker.ontoggle=draw;size.onchange=draw;words.onchange=draw;
  byId('sharing').addEventListener('close',()=>{maker.open=false;clear();});
  return panel=>{
    clear();selected=panel;
    words.checked=Boolean(panel.line);words.disabled=!panel.line;
    maker.open=false;
  };
}
