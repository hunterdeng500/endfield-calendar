"use strict";
// Export the calendar's actual bands rather than capturing the narrow on-screen viewport.
(() => {
  const btn = document.querySelector("#saveImage");
  if (!btn) return;
  const px = 84, rail = 116, pad = 24, header = 104, versionH = 36, dateH = 48;
  const font = '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
  const iso = i => days[i].toISOString().slice(0,10);
  const makeFont = (size, weight = 500) => weight + " " + size + "px " + font;
  function lines(ctx, text, width, size, weight = 500) {
    ctx.font = makeFont(size, weight);
    const out = []; let line = "";
    for (const char of String(text)) {
      if (line && ctx.measureText(line + char).width > width) {
        out.push(line); line = char;
      } else line += char;
    }
    if (line) out.push(line);
    return out;
  }
  function drawText(ctx, str, x, y, size, color, weight = 500) {
    ctx.font = makeFont(size, weight); ctx.fillStyle = color;
    ctx.textBaseline = "top"; ctx.fillText(str, x, y);
  }
  function fill(ctx, color, x, y, w, h) {
    ctx.fillStyle = color; ctx.fillRect(x,y,w,h);
  }
  function buildImage() {
    // Export only civil dates on or after today in the UTC+8 server timezone.
    const first = Math.max(0, indexToday);
    if (first >= dayCount) return null;
    const end = Math.min(dayCount, first + 30);
    const count = end - first, contentW = count * px, width = pad * 2 + rail + contentW;
    const canvas = document.createElement("canvas");
    const c = canvas.getContext("2d");
    if (!c) throw Error("当前浏览器无法生成图片");
    const sections = tracks.slice(1).map((rows, idx) => ({
      name: names[idx + 1],
      rows: rows.map(row => row.filter(b => b[1] + 1 < end && b[2] + 1 > first && (b[8] !== 2 || (b[2] >= first && b[2] < end)))
        .map(raw => {
          const [id, left, right, title, sub, color, tag] = visualBand(raw);
          const l = Math.max(first,left + 1), r = Math.min(end,right + 1);
          const w = Math.max(8,(r-l)*px - 5);
          const fontSize = w < 100 ? 13 : w < 180 ? 15 : 18;
          const titleLines = lines(c,title,Math.max(5,w-12),fontSize,700);
          const detailLines = w >= 150 ? lines(c,sub,w-16,13) : [];
          return {id,l,w,color,fontSize,titleLines,detailLines,height: 16 + titleLines.length*(fontSize+3) + detailLines.length*17};
        })).filter(row => row.length)
        .map(row => ({bands:row,height:Math.max(60,...row.map(b=>b.height))}))
    })).filter(s=>s.rows.length);
    const info = ["code","inbox","carry","scratch","mini","more"].map(id=>db[id]).filter(Boolean);
    const showInfo = end > originShift && first < dayCount;
    const contentH = sections.reduce((sum,s)=>sum+s.rows.reduce((n,r)=>n+r.height+7,0)+14,0);
    const infoH = showInfo ? 110 : 0;
    const height = header + versionH + dateH + contentH + infoH + 52;
    canvas.width = width; canvas.height = height;
    const x0 = pad + rail, gridTop = header + versionH + dateH;
    fill(c,"#f2f4f7",0,0,width,height);
    fill(c,"#171e29",0,0,width,header);
    fill(c,"#ffe222",pad,22,8,56);
    drawText(c,"明日方舟：终末地 · 活动时间轴",pad+23,22,29,"#fff",700);
    drawText(c,iso(first)+" — "+iso(end-1)+"  /  国服 UTC+8  /  "+count+" 天",pad+23,63,17,"#fce377",600);
    drawText(c,"非官方整理",width-151,31,18,"#b4bfcb",600);
    fill(c,"#283344",pad,header,rail,versionH);
    drawText(c,"版本",pad+17,header+8,17,"#fff",700);
    for (let i=0; i<historyVersions.length; i++) {
      const v=historyVersions[i], a=Math.max(first,Math.floor(dateIndex(v.start)));
      const next=historyVersions[i+1], z=Math.min(end,next?Math.floor(dateIndex(next.start)):dayCount);
      if(z<=a)continue;
      const x=x0+(a-first)*px,w=(z-a)*px;
      fill(c,i%2?"#394a61":"#283344",x,header,w,versionH);
      fill(c,"#ffe222",x,header,3,versionH);
      const label=lines(c,"V"+v.label,w-14,15,700)[0];
      drawText(c,label,x+8,header+9,15,"#fff",700);
    }
    fill(c,"#fff",pad,header+versionH,rail,dateH);
    drawText(c,"日期",pad+17,header+versionH+13,17,"#23262b",700);
    for(let i=first;i<end;i++){
      const x=x0+(i-first)*px,d=days[i],weekend=[0,6].includes(d.getUTCDay());
      const bg=i===indexToday?"#ffe222":weekend?"#e9edf2":"#fff";
      fill(c,bg,x,header+versionH,px,dateH);
      fill(c,weekend?"#edf0f4":"#fff",x,gridTop,px,contentH);
      fill(c,versionDays.has(i)?"#d6b715":"#dce0e5",x,header+versionH,versionDays.has(i)?2:1,dateH+contentH);
      drawText(c,fmt(i),x+12,header+versionH+4,17,"#21252a",700);
      drawText(c,i===indexToday?"今天":"周"+"日一二三四五六"[d.getUTCDay()],x+12,header+versionH+25,13,"#545b66");
    }
    let y=gridTop;
    for(const sec of sections){
      const h=sec.rows.reduce((n,r)=>n+r.height+7,0)+14;
      fill(c,"#e4e8ee",pad,y,rail,h);
      drawText(c,sec.name,pad+17,y+12,20,"#242c36",700);
      y+=7;
      for(const row of sec.rows){
        for(const band of row.bands){
          const x=x0+(band.l-first)*px+2,w=band.w;
          const [base,accent]=palettes[band.color],g=c.createLinearGradient(x,y,x+w,y);
          g.addColorStop(0,base);g.addColorStop(1,"#1c2635");
          c.fillStyle=g;c.fillRect(x,y,w,row.height);
          fill(c,accent,x,y,3,row.height);
          c.save();c.beginPath();c.rect(x+3,y,w-3,row.height);c.clip();
          let ty=y+8;
          for(const line of band.titleLines){drawText(c,line,x+7,ty,band.fontSize,"#fff",700);ty+=band.fontSize+3;}
          for(const line of band.detailLines){drawText(c,line,x+7,ty,13,"#dde5ef");ty+=17;}
          c.restore();
        }
        y+=row.height+7;
      }
      y+=7;fill(c,"#bec8d2",pad,y-1,width-pad*2,1);
    }
    if(showInfo){
      drawText(c,"补充信息与待定活动",pad,y+10,17,"#202733",700);
      const cellW=(width-pad*2)/3;
      info.forEach((e,i)=>{
        const cx=pad+(i%3)*cellW,cy=y+36+Math.floor(i/3)*33;
        drawText(c,e.title+" · "+e.date,cx+6,cy,14,"#495361",500);
      });
      y+=infoH;
    }
    drawText(c,"说明：版本线按日期显示，明确的结束时刻以活动说明为准；仅标开启节点的项目不代表活动持续到色条末端。",pad,y+12,14,"#5b6573");
    // Add a signature to the exported image, without covering the calendar.
    c.save();
    c.textAlign = "right";
    drawText(c,"@hunter",width-pad,y+8,32,"#475569",700);
    c.restore();
    return {canvas, filename:"终末地活动时间轴_"+iso(first)+"_"+iso(end-1)+".png"};
  }
  btn.addEventListener("click",async()=>{
    if(btn.disabled)return;
    btn.disabled=true;
    try {
      // Wait for web-font fallback and allow time for the button to repaint.
      if(document.fonts?.ready)await document.fonts.ready;
      const result=buildImage();
      if (!result) { alert("当前日历尚未收录今天及之后的日程，请等待更新。"); return; }
      const {canvas,filename}=result;
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
      if(!blob)throw Error("图片生成失败");
      const url=URL.createObjectURL(blob),a=document.createElement("a");
      a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60_000);
    } catch(err) {
      console.error(err);alert("下载长图失败，请重试。");
    } finally {btn.disabled=false;}
  });
})();
