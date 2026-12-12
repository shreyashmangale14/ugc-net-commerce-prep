// usage: node check.js <unitId>   (run from app/)
global.window=global;global.UNITS=[];
for(const f of ['p1_notes','p1_notes_b','p2_notes_a','p2_notes_b','extra_core','audio_p1a']) require(process.cwd()+'/data/'+f+'.js');
const uid=process.argv[2]; require(process.cwd()+'/data/x_'+uid+'.js');
const u=UNITS.find(x=>x.id===uid); let bad=0;
u.sections.forEach((s,i)=>{const k=uid+':'+i,e=EXTRA[k],a=AUDIO[k];
 const m=[]; if(!e||!e.ex.length)m.push('no examples'); if(!e||!e.w.length)m.push('no words'); if(!a||!a.en||!a.hi)m.push('no audio');
 if(a&&a.hi&&!/[ऀ-ॿ]/.test(a.hi))m.push('hi not Devanagari');
 console.log((m.length?'✗':'✓'),k,s.isNew?'[NEW]':'',s.h,m.join(', '),a?`en:${a.en.split(/\s+/).length}w hi:${a.hi.split(/\s+/).length}w`:''); if(m.length)bad++;});
console.log(bad?bad+' problems':'ALL OK', u.sections.length,'sections');
