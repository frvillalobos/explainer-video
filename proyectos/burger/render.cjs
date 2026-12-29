// cuatro navegadores en paralelo, cada uno captura un tramo
const {chromium}=require('playwright'),{spawn}=require('child_process');const D=+process.argv[2],F=Math.round(D*30),N=4;
(async()=>{const t0=Date.now();await Promise.all([...Array(N)].map(async(_,k)=>{const a=Math.floor(F*k/N),b=Math.floor(F*(k+1)/N);const br=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});const p=await br.newPage({viewport:{width:1080,height:1920}});await p.goto('http://127.0.0.1:4173/proyectos/burger/index.html?aspect=9:16&capture=1',{waitUntil:'networkidle'});
const f=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p',`/tmp/seg${k}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=a;i<b;i++){await p.evaluate(t=>window.seekTo(t),i/30);const s=await p.screenshot({type:'jpeg',quality:95});if(!f.stdin.write(s))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r));await br.close()}));console.log(F,'cuadros',(Date.now()-t0)/1000,'s')})()
