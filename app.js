"use strict";
const {units,relations,sources,stats,groups}=KNOWLEDGE;
const byId=Object.fromEntries(units.map(x=>[x.id,x]));
const src=Object.fromEntries(sources.map(x=>[x.id,x]));
const $=id=>document.getElementById(id);
let current="fair";
function el(tag,value,parent,cls){const e=document.createElement(tag);if(value)e.textContent=value;if(cls)e.className=cls;if(parent)parent.append(e);return e;}
function href(parent,label,url){const a=el("a",label,parent);a.href=url;return a;}
function cite(parent,refs){const list=el("ul","",parent,"sub");for(const ref of refs){const s=src[ref.source], li=el("li","",list);if(s.url==="—")el("span",s.title,li);else href(li,s.title,s.url);el("span","｜"+ref.locator+"。"+s.limit,li);}}
function button(parent,label,id){const b=el("button",label,parent);b.type="button";b.onclick=()=>{current=id;render();};return b;}
function graph(parent,u,edges){
 const ns="http://www.w3.org/2000/svg";
 const xs=(name,at={},p)=>{const e=document.createElementNS(ns,name);for(const [k,v] of Object.entries(at))e.setAttribute(k,v);if(p)p.append(e);return e;};
 const wrap=el("div","",parent,"svgwrap"), svg=xs("svg",{viewBox:"0 0 530 357",role:"group","aria-label":u.title+"的一跳关系图"},wrap);
 const items=[...new Set(edges.map(r=>r.subject===u.id?r.object:r.subject))];
 const places=items.map((id,i)=>[id,i%2===0?110:420,(i%2===0?Math.floor(i/2):Math.floor((i-1)/2))*Math.min(68,280/Math.ceil(items.length/2))+41]);
 const trim=s=>Array.from(s).length>10?Array.from(s).slice(0,10).join("")+"…":s;
 for(const [id,x,y] of places){const inferred=edges.filter(r=>r.subject===id||r.object===id).every(r=>r.kind!=="事实");xs("line",{x1:265,y1:178,x2:x,y2:y,class:inferred?"dashed":""},svg);}
 const node=(id,x,y,focus)=>{const a=focus?svg:xs("a",{href:"#"+id,"aria-label":byId[id].title},svg);
 if(!focus)a.onclick=e=>{e.preventDefault();current=id;render();};
 xs("rect",{x:x-68,y:y-17,width:136,height:34,rx:7,class:focus?"focus":""},a);
 xs("text",{x,y:y+5},a).textContent=trim(byId[id].title);
 xs("title",{},a).textContent=byId[id].title;};
 node(u.id,265,178,true);for(const args of places)node(...args,false);
}
function render(){
 const needle=$("q").value.trim().toLowerCase(),type=$("type").value,group=$("group").value;
 const filtered=units.filter(u=>(!type||u.type===type)&&(!group||u.group===group)&&
 [u.id,u.title,u.summary,u.date,...u.evidence.map(e=>e.locator+" "+src[e.source].title)].join(" ").toLowerCase().includes(needle));
 $("list").replaceChildren();el("span",filtered.length?"":"无匹配知识元", $("list"));
 $("count").textContent=filtered.length+" 项结果";
 for(const u of filtered){const b=button($("list"),u.title,u.id);b.setAttribute("aria-current",u.id===current?"true":"false");el("div",u.type+" · "+groups[u.group],b,"sub");}
 const u=byId[current], d=$("detail");d.replaceChildren();
 el("p",u.type+" · "+u.date+" · "+groups[u.group],d,"sub");el("h2",u.title,d);el("p",u.summary,d);cite(d,u.evidence);
 const edges=relations.filter(r=>r.subject===u.id||r.object===u.id);
 el("h3","一跳关系 · "+edges.length,d);el("p","实线：事实；虚线：目录线索或研究解释。方向与出处见图下条目。",d,"sub");graph(d,u,edges);
 for(const r of edges){const p=el("div","",d,"edge");const other=r.subject===u.id?r.object:r.subject;
 el("span","［"+r.kind+"］"+(r.subject===u.id?"→ ":"← ")+r.predicate+" ",p);button(p,byId[other].title,other);el("p",r.limit,p,"sub");cite(p,r.evidence);}
}
for(const type of Object.keys(stats.types)){const o=el("option",type,$("type"));o.value=type;}
for(const [key,title] of Object.entries(groups)){const o=el("option",title,$("group"));o.value=key;}
const filter=()=>{render();const first=$("list").querySelector("button");if(first&&!$("list").querySelector('[aria-current="true"]'))first.click();};
$("q").addEventListener("input",filter);$("type").addEventListener("change",filter);$("group").addEventListener("change",filter);
$("stats").textContent=stats.units+" 个知识元 · "+stats.relations+" 条关系 · "+stats.sources+" 项来源";render();
