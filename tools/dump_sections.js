global.window=global;global.UNITS=[];
for(const f of ['p1_notes','p1_notes_b','p2_notes_a','p2_notes_b']) require(process.cwd()+'/data/'+f+'.js');
const ids=process.argv.slice(2);
for(const u of UNITS){ if(!ids.includes(u.id))continue; console.log('######',u.id,u.title);
u.sections.forEach((s,i)=>console.log(`\n== ${u.id}:${i} ${s.h}\n`+s.html.replace(/<\/(p|li|tr|h3|h4|div)>/g,'\n').replace(/<(td|th)[^>]*>/g,' | ').replace(/<[^>]+>/g,'').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n')))}
