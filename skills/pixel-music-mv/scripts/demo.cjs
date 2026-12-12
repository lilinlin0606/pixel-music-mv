const fs=require('fs'),W=320,H=180,p=Buffer.alloc(W*H*3)
let seed=583
function r(n){seed=seed*16807%2147483647;return Math.floor(seed*n/2147483647)}
function box(x,y,w,h,c){x=Math.round(x);y=Math.round(y);for(let j=Math.max(0,y);j<Math.min(H,y+h);j++)for(let i=Math.max(x,0);i<Math.min(W,x+w);i++)p.writeUIntBE(parseInt(c,16),3*(j*W+i),3)}
function line(x,y,u,v,c){let n=Math.max(Math.abs(u-x),Math.abs(v-y),1);for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,1,1,c)}
function oval(x,y,w,h,c){for(let j=-h;j<=h;j++){let a=Math.round(w*Math.sqrt(1-j*j/h/h));box(x-a,y+j,a*2+1,1,c)}}
let cream='fff4cd',ink='272438'
function cloud(x,y,k){for(let i=0;i<k;i++){let a=x+r(58),b=r(15)+4;oval(a,y,b,b,cream)}box(x-8,y,78,5,cream);for(let i=0;i<18;i++)box(x+r(72)-12,y+r(8)+1,r(20)+3,2,i%2?'ffdfb0':cream)}
function bush(x,y,s){for(let j=0;j<3;j++)for(let i=0;i<18;i++)oval(x+r(s*2)-s+j,y-j*3+r(6),r(5)+2,r(4)+1,['235661','43815d','88a745'][j])}
function house(x,y,w){box(x,y,w,18,'ffefc2');box(x,y,7,18,'ba9472');box(x,y,w,3,'ca9270');for(let i=0;i<9;i++)box(x+i-4,y-i,w+8-2*i,1,i%3?'354158':'4e5970');box(x+4,y-9,w-8,1,'ecb776');for(let i=9;i<w-3;i+=8){box(x+i,y+5,5,6,ink);box(x+i+2,y+5,1,6,'d59e67')}box(x+w-9,y+6,6,12,'643f39')}
let pal={x:ink,h:'393650',b:'534763',s:'ffca87',c:'ee865e',r:'e8382e',a:'ff7333',w:'fffae2',g:'9ec2ca',n:'345087',u:'487bb0',o:'de7630',y:'ffb733',l:'ffe792'}
function sprite(x,y,rows,k=2){rows.split(' ').forEach((row,j)=>[...row].forEach((t,i)=>{if(pal[t])box(x+i*k,y+j*k,k,k,pal[t])}))}
const {sin,cos,PI}=Math, wrap=x=>((Math.round(x)%320)+320)%320;
function layer(){let q=Buffer.from(p);p.fill(0);return q}
for(let j=0;j<102;j++)box(0,j,W,1,['55b8d1','68c7d8','82d6db','9fe2dc','c5edda','ffedbe'][Math.floor(j/17)])
oval(242,44,12,12,'fffad9')
let sky=layer()
cloud(36,49,11);cloud(252,35,10);cloud(213,62,8);cloud(105,65,4)
let clouds=layer()
for(let d=0;d<3;d++)for(let x=0;x<W;x++){let y=80+d*10+7*Math.sin(x/21+d*4)+4*Math.sin(x/9)+2*Math.sin(x/4)+r(2);box(x,y,1,42,['82baba','51989a','35767a'][d])}
for(let i=0;i<26;i++)bush(i*14,104,7)
house(262,82,32);house(231,89,35);house(282,92,29);bush(312,102,12);bush(223,104,10)
for(let i=0;i<2;i++){let x=203+i*89,y=71-i*10;box(x,y,2,39,'684948');box(x-4,y+2,10,2,'674949');for(let j=0;j<89;j++)box(x+j,y+2-j/9+9*Math.sin(j/89*Math.PI),1,1,'625266')}
let hills=layer()
box(0,106,W,74,'e3a336')
for(let j=0;j<5;j++){let y=106+j*6;box(0,y,W,3,'ffd85d');for(let i=0;i<330;i++){let x=r(320),b=y+r(5);line(x,b,x+2,b-3,'bc782f');box(x+1,b-3,3,2,i%3?'ffcf48':'fff084')}}
let rice=layer()
box(0,136,W,22,'f1bd72');box(0,137,W,3,'ffde91')
for(let i=0;i<210;i++)box(r(320),138+r(17),1+r(5),1,i%2?'d38e56':'ffe19a')
let path=layer()
for(let j=0;j<3;j++){let y=153+j*10;box(0,y+3,320,10,['98a638','497c3c','23533e'][j]);for(let i=0;i<170;i++){let x=r(320),b=y+r(8);line(x,b+3,x+4,b-4,['688633','325c38','1e4541'][j]);box(x+2,b-4,4,2,['ffd150','c3ba39','739632'][j])}}
for(let i=0;i<33;i++){let x=r(320),y=156+r(24);box(x-2,y,5,1,cream);box(x,y-1,1,3,cream);box(x,y,1,1,'ff9b35')}
let grass=layer()
for(let j=0;j<143;j++){let x=15+Math.sin(j/21)*6;box(x,j,18,1,'4c3738');box(x+13,j,4,1,'8f4b34');box(x+17,j,2,1,'c3763c')}
for(let i=0;i<5;i++)line(21,85+i,71,33+i,'50373a')
for(let j=0;j<4;j++)for(let i=0;i<100;i++){let x=r(100)-15-j*3,y=r(56)-x*.48+15-j*8;oval(x,y,r(11)+3,r(8)+3,['173e41','246046','508639','91ad36'][j])}
let tree=layer()
function draw(q,dx,y0,y1,wind=false){
 for(let y=y0;y<y1;y++)for(let x=0;x<W;x++){
 let a=3*(W*y+wrap(x+Math.round(dx+(wind?2*sin(t*4+x/22)*((136-y)%6)/6:0))))
 if(q[a])p.writeUIntBE(q.readUIntBE(a,3),3*(W*y+x),3)
 }}
let t=0
function stroke(x,y,a,b,n,c){let count=Math.max(1,Math.ceil(Math.hypot(a-x,b-y)*2));for(let j=0;j<=count;j++)oval(round(x+(a-x)*j/count),round(y+(b-y)*j/count),n,n,c)}
function leg(x,y,k,h,w,c){
 stroke(x,y,k,h,w+1,ink);stroke(x,y,k,h,w,c)}

const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),round=Math.round
let t0=0,sec=0,mood=0
function flip(x,y,w,h,bg){x=round(x);y=round(y);if(x-w<0||x+w>=320)return
for(let j=y-h;j<y+4;j++)for(let i=1;i<=w;i++){let a=3*(320*j+x-i),b=a+6*i,v=p.readUIntBE(a,3);let u=p.readUIntBE(b,3);p.writeUIntBE(u===bg.readUIntBE(b,3)?bg.readUIntBE(a,3):u,a,3);p.writeUIntBE(v===bg.readUIntBE(a,3)?bg.readUIntBE(b,3):v,b,3)}}
function kid(x,y,dist=null,act='calm',look=0,rev=false){
 let bg=rev?Buffer.from(p):null;x=round(x);y=round(y);let go=dist!==null,f=go?dist*PI/24:0,u=sin(f),v=cos(f),happy=['joy','jump','hug','wave'].includes(act)
 let jump=act==='jump'?Math.max(0,sin(sec*3.8))*10:0
 oval(x,y,go?14:10,2,mood===2?'232844':'825141')
 let hip=y-14-round(jump+(go?3*u*u:0)),sx=x+(go?3:0),sy=hip-10+round(sin(t*4)*(go?.4:1))
 for(let side of [-1,1]){
 let phase=((f/(PI*2)+(side===1?0:.5))%1+1)%1
 let px=go?(phase<.37?9-48*phase:-9*cos((phase-.37)/.63*PI)):side*4
 let lift=go?Math.max(0,sin((phase-.37)/.63*PI))*8:0
 let ax=x+round(px),ay=y-3-round(lift+jump),kx=x+round(px*.47+lift*.84+1),ky=hip+6-round(lift*.56)
 let skin=side<0?'ce7950':'ffb679'
 leg(x,hip,kx,ky,2,'254165');leg(kx,ky,ax,ay,2,skin)
 box(ax-2,ay-3,5,3,cream);box(ax-3,ay-1,9,5,ink);box(ax-2,ay,7,2,'465579');box(ax-2,ay+2,7,1,cream)
 }
 box(x-7,hip-3,16,7,ink);box(x-6,hip-2,14,5,'34517a')
 let hold=['hold','catch','reach','hug','wave'].includes(act)
 let hx=sx+(hold?18:go?6+9*u:8),hy=sy+(hold?act==='hold'?4:act==='catch'?1:act==='wave'?-9+sin(t*9)*4:act==='hug'?0:-6:go?4-5*u:10)
 leg(sx+4,sy,hx,hy,2,'ffb478')
 for(let j=0;j<11;j++){let a=sx-round(j*(go?.26:0));box(a-8,sy-3+j,17,1,ink);box(a-7,sy-3+j,15,1,'9db6bf');box(a-2,sy-3+j,10,1,'fff5d6')}
 box(sx-6,sy+6,12,1,'78929e');box(sx+4,sy+2,1,2,ink)
 let ex=sx-6-(go?u*7:0),ey=sy+6-(go?3*u*u:0)
 leg(sx-5,sy,ex,ey,3,cream)
 leg(ex,ey,hold&&act!=='wave'?sx+9:ex+(go?5-u*4:2),hold?sy+5:ey+4-(go?5*u*u:0),2,'ffbc86')
 for(let i=0;i<18;i++){let Y=sy-5+sin(t*(go?10:5)-i*.34)*2+(go?0:i*.53);box(sx-6-i,Y,2,4,'a52e32');box(sx-6-i,Y,2,2,'fb4b2e')}
 box(sx-7,sy-5,16,4,'ca3033');box(sx+5,sy-3,4,6,'f6492f')
 let X=sx+(go?2:0)+round(look),Y=sy-16+round(look*2)
 oval(X,Y,15,15,'211f31');oval(X,Y-1,14,13,'292939')
 oval(X+4,Y+3,12,11,ink);oval(X+5,Y+3,10,10,'e98f68');oval(X+7,Y+3,9,9,'ffcb93')
 box(X+4,Y+11,8,2,'ffcb93')
 oval(X-5,Y+5,4,4,ink);oval(X-4,Y+5,3,3,'f6ac79');box(X-5,Y+4,2,2,'c96957')
 oval(X-5,Y-6,11,8,'262437')
 for(let i=0;i<5;i++){let a=X-5+i*4;for(let j=0;j<8-i%3;j++)box(a+j*.35,Y-7+j,5-Math.floor(j/2),1,'242235')}
 sprite(X-15,Y-17,'.....xx....x ......xx..xx .....xxxxxxx ...xxxxxxxxxxxx ..xhhhhhxxxxxxxx .xhhbbhhhhhxxxxx .xhbbhhbbhhhhxxx .xhhhhhhhhhhxxxx',2)
 box(X-15,Y-4,6,5,'292639');box(X-12,Y-2,4,8,'232235')
 let a=X+9,b=Y+3+round(look)
 let blink=t%3.14<.13||happy&&sin(t*2)>-.35
 if(blink){box(a-1,b,5,2,ink);box(a,b+(happy?-1:1),3,1,ink)}
 else{box(a,b-2,3,5,ink);box(a,b-2,1,1,cream);box(a-1,b-4,4,1,'733e35')}
 box(X+4,Y+6,5,2,'f48768');box(X+11,Y+8,4,1,ink)
 if(happy||act==='surprise'){box(X+11,Y+8,3,2,'90332f');box(X+12,Y+9,2,1,'ff7859')}
 if(rev)flip(x,y,31,65,bg)
}
function dog(x,y,d=null,rev=false){
 let bg=rev?Buffer.from(p):null;x=round(x);y=round(y);let run=d!==null,f=run?d*.18:0,u=sin(f)
 oval(x,y,11,2,mood===2?'272443':'87513b')
 let b=y-10-round(3*u*u)
 for(let i of [-1,1])for(let k of [-1,1]){
 let a=x+6*i+k*2+4*i*u,h=y-2-(run?Math.max(0,k*cos(f))*5:0)
 leg(x+i*6,b,a,h,1,k>0?'f6c371':'a85529');box(a,h,3,2,cream)}
 leg(x-8,b,x-13+sin(t*11)*3,b-9,2,'e98932')
 oval(x,b,11,6,ink);oval(x,b,10,5,'e88932');box(x-6,b+2,14,3,'ffd78c')
 let h=b-11+round(sin(t*5))
 box(x+4,b-4,9,3,'c73231')
 oval(x+9,h,9,8,ink);oval(x+9,h,8,7,'ffb543');oval(x+3,h+1+round(2*u),4,6,'9b4726')
 oval(x+15,h+3,5,3,'fff0c2');box(x+17,h,4,3,ink);box(x+12,h-2,2,3,ink);if(run)box(x+15,h+6,2,3,'ec7160')
 if(rev)flip(x,y,24,36,bg)
}

function bubble(x,y,heart){
 y+=Math.round(2*sin(t*4));box(x-13,y-10,26,20,ink);box(x-11,y-12,22,24,ink);box(x-12,y-9,24,18,cream);box(x-10,y-11,20,22,cream);box(x-4,y+10,6,4,cream)
 sprite(x-7,y-6,heart?'.rr.rr. rrrrrrr rrrrrrr .rrrrr. ..rrr.. ...r...':'...x... ...x... ...x... ...x... ....... ...x...')
}
function kite(x,y){
 let a=sin(t*3)*.2
 for(let i=0;i<42;i++)box(x-i,y+11+i*.42+sin(i*.23-t*6)*i*.11,2,2,i%10<5?'d9432b':cream)
 for(let i=-12;i<=12;i++){let w=Math.round((12-Math.abs(i))*.85);box(x-w+i*a,y+i,2*w+1,1,'842f40');if(w>1){box(x-w+i*a+1,y+i,w-1,1,i<0?'ffb633':'eb4430');box(x+i*a,y+i,w,1,i<0?'ed4631':'fff1ac')}}
}
function home(){
 box(174,56,150,80,'ffdfa4');box(174,56,150,13,'ae6141')
 for(let i=0;i<23;i++)box(158+i*1.6,58-i,165,2,i%5?'24314a':'54607b')
 box(158,58,164,4,ink);box(168,62,7,75,'743635')
 box(196,74,51,62,'953e2e');box(200,77,43,59,'3e2735')
 box(207,81,29,54,'c16738');box(212,81,24,44,'ffb347')
 box(265,80,38,36,'813934');box(268,83,32,30,'ffbd59')
 for(let i=0;i<4;i++)box(270+8*i,82,2,32,'813934')
 box(266,95,35,3,'813934')
 for(let x of [185,256]){box(x,60,1,12,ink);oval(x,77,6,9,'bb3031');oval(x,77,3,8,'ff6232');box(x-1,86,3,6,'dd4a24')}
 for(let j=0;j<3;j++)box(193-j*4,133+j*3,58+j*8,3,j%2?'764441':'ab7253')
 // grandmother waiting at the gate
 let x=219,y=136
 box(x-10,y-20,19,20,ink);box(x-10,y-28,20,22,'773d61');box(x-9,y-26,17,18,'b75a72')
 leg(x-6,y-22,x-18,y-31+sin(t*6)*3,2,'ffc68c')
 oval(x+9,y-47,7,7,ink);oval(x+9,y-47,6,6,'d4c2ab')
 oval(x,y-39,15,14,ink);oval(x,y-39,14,13,'baa9a2');oval(x-3,y-36,11,10,'ffd197')
 for(let i of [-12,-4]){box(x+i,y-38,4,2,ink);box(x+i+1,y-39,2,1,ink)}
 box(x-7,y-33,4,1,'943839')
}
function plane(x,y){line(x+1,y+9,x+31,y-1,"57688a");line(x+12,y+16,x+31,y-1,"57688a");
 sprite(x,y,'.............ww .........wwwwwg .....wwwwwwwgg. .wwwwwwwwgggg.. ...ggggggggw... .....gggwww.... ......gwww..... ......gw.......',2)
}

function crop(x,y,k=2){
 let q=Buffer.from(p);x=Math.max(0,Math.min(320-320/k,x));y=Math.max(0,Math.min(180-180/k,y))
 for(let j=15;j<159;j++)for(let i=0;i<320;i++)p.writeUIntBE(q.readUIntBE(3*(Math.floor(y+j/k)*320+Math.floor(x+i/k)),3),3*(j*320+i),3)
}
function glow(x,y,w,R,G,B){
 x=round(x);y=round(y)
 for(let j=Math.max(0,y-w);j<=Math.min(179,y+w);j++)for(let i=Math.max(0,x-w);i<=Math.min(319,x+w);i++){
 let f=Math.max(0,1-((i-x)**2+(j-y)**2)/(w*w))**3,a=3*(320*j+i)
 p[a]=Math.min(255,p[a]+R*f);p[a+1]=Math.min(255,p[a+1]+G*f);p[a+2]=Math.min(255,p[a+2]+B*f)}
}
function grade(k){
 if(!k)return
 for(let i=0;i<p.length;i+=3){let a=p[i],b=p[i+1],c=p[i+2]
 if(k===1){p[i]=Math.min(255,a*.87+b*.31+29);p[i+1]=b*.75+6;p[i+2]=c*.64+22}
 else{p[i]=a*.17+11;p[i+1]=b*.28+11;p[i+2]=c*.36+42}}
}
function base(d,k=0){
 mood=k;seed=100
 let cols=[['60b4d2','79cedc','ace3df','f9efc6'],['8a82af','e59894','ffbc76','ffe09e'],['18224d','29366c','43538f','7476a4']][k]
 for(let j=0;j<111;j++)box(0,j,320,1,cols[Math.min(3,Math.floor((j+3)/29))])
 if(k===2){for(let j=0;j<73;j++)box(r(320),r(76),1,1,sin(t*2+j)>.2?cream:'6a87b9')}
 else draw(clouds,t*1.8+d*.03,15,85)
 let x=k===1?83:238,y=k===1?63:42
 oval(x,y,k?14:10,k?14:10,'fff5c9');glow(x,y,42,64,39,12)
 if(k!==2)for(let j=0;j<3;j++){let l=wrap(t*14+j*16),v=38+8*sin(j*2+t*.5),u=2*sin(t*6+j)
 line(l-4,v-u,l,v+1,'49516a');line(l,v+1,l+4,v-u,'49516a')}
 draw(hills,d*.07,57,119);draw(rice,d*.42,101,137,true);draw(path,d,136,158);if(k===2){for(let j=58;j<159;j++)for(let i=0;i<320;i++){let a=(j*320+i)*3,f=Math.min(1,(j-58)/14);p[a]=p[a]*(1-.8*f)+9*f;p[a+1]=p[a+1]*(1-.68*f)+12*f;p[a+2]=p[a+2]*(1-.54*f)+44*f}for(let i=0;i<5;i++){let x=wrap(239+i*12-d*.07);box(x,94,4,4,"ffbe59");glow(x,96,7,78,42,9)}}
}
function river(d){
 box(0,106,320,74,mood===2?'21365a':mood===1?'876980':'5196a3');for(let j=0;j<45;j++){
 let x=wrap(j*41+sin(t+j)*7-d*.38),y=107+j
 box(x,y,8+j%15,1,mood===2?'405781':mood===1?'d98b7b':j%2?'83c7ba':'377c93')
 box((mood===1?83:238)+sin(t*3+j)*12-j*.25,y,4+j*.32,1,j%2?'ffd489':'fff5bd')}
}
function bridge(d){
 river(d)
 for(let i=0;i<15;i++){let x=i*26-round(d)%26;box(x,110,4,49,'553546');box(x,110,2,49,'a85b40');box(x-1,109,6,2,'e49656')}
 box(0,115,320,3,'8d4436');box(0,119,320,1,'ef9e56')
 box(0,141,320,10,'482f39');box(0,141,320,4,'cc7d4d')
 for(let i=0;i<35;i++)box(i*11-round(d)%11,141,1,4,'633442')
}
function leaves(d){
 seed=425
 for(let j=0;j<12;j++){let x=wrap(j*47-t*22-d),y=37+((j*29+t*10)%107)+sin(t*3+j)*4;box(x,y,3,1,'ffdf67');box(x+2,y-1,1,1,cream)}
}
function meadow(d){
 seed=33
 for(let i=0;i<68;i++){let a=wrap(i*53-d*1.6),y=160-r(11),b=a+4*sin(t*3+i)
 line(a,160,b,y,'254e40');if(i%3===0){box(b-2,y,5,1,cream);box(b,y-2,1,4,cream);box(b,y,1,1,'ffa22b')}}
}
function lights(n){
 for(let j=0;j<n;j++){
 let x=wrap(j*49+t*7+11*sin(t+j)),y=98+39*cos(t*.87+j*7.8),a=(1+sin(t*3+j))/2
 if(a>.25){glow(x,y,7,97*a,86*a,11);box(x,y,2,2,a>.6?'ffff9b':'dbc955')}}
}
function lane(d){
 box(0,129,320,40,'8d6570');for(let j=0;j<6;j++)for(let i=0;i<18;i++)box(i*23-round(d+j*11)%23,130+5*j,22,4,j%2?'bf8c76':'d89870')
 for(let i=0;i<5;i++){let a=i*102-round(d)%102-10,y=45+7*((i+Math.floor(d/102))%3)
 box(a,y,101,130-y,'efc896');box(a,y,9,130-y,'934739');box(a+31,76,32,54,'863637');box(a+34,78,26,52,'3e3043')
 for(let k=0;k<2;k++){let x=a+12+k*59;box(x,78,18,29,'682f34');box(x+2,80,14,25,'ffce68');box(x+8,80,2,25,'904335');box(x,92,17,2,'904335')}
 for(let j=0;j<22;j++)box(a-5+j,y-j,112-2*j,1,j%4?'39344b':'696079')
 for(let j=0;j<6;j++)for(let l=0;l<9;l++)box(a+5+l*10,y-4*j-2,1,2,'81758b')
 box(a+9,y+4,92,5,'c68160');box(a+9,122,21,8,'a16356');box(a+63,122,38,8,'a16356')
 box(a+28,74,38,4,'512937');box(a+31,80,2,42,'b11920');box(a+61,80,2,42,'b11920')
 for(let l=0;l<8;l++)box(a+13+l*10,y+4,4,3,'622f37')
 box(a+43,84,2,45,'5b3641');box(a+50,84,2,45,'5b3641');box(a+47,102,2,3,'d58b57')
 box(a+26,128,42,3,'65404a');box(a+25,131,44,2,'cf9771')
 box(a-3,y,107,5,'592f35');box(a+18,y+4,1,9,ink)
 oval(a+18,y+17,7,9,'ce3321');oval(a+18,y+17,4,8,'ff8241');box(a+17,y+26,2,5,'ee4e24');glow(a+18,y+17,17,90,46,10)}
}
function woods(d){
 for(let i=0;i<15;i++){let x=wrap(i*67-d*.55),y=106+i%4*7;box(x,0,4,y,i%2?'143f4a':'27575d')
 for(let j=0;j<5;j++){let h=y-15-j*22;box(x-1,h,6,2,'417060')
 for(let k=0;k<4;k++)line(x+2,h,x+12+k*3,h-11+k*5+sin(t*3+i)*2,'276252')}}
 for(let i=0;i<6;i++){let x=wrap(i*57-d*.7);bush(x,120,17)}
}
function ride(s){
 mood=2;seed=54;box(0,0,320,180,'435378')
 for(let i=0;i<22;i++){
 let x=wrap(i*16-s*10)-15,y=40+r(50);box(x,y,19,112,'212f50')
 for(let j=0;j<10;j++)for(let k=0;k<3;k++)box(x+2+k*5,y+j*8+4,3,4,r(4)?'394863':'ffc77c')}
 for(let i=0;i<55;i++){let x=wrap(i*67-s*33),y=(i*29+s*87)%130;line(x,y,x-2,y+5,'7593ae')}
 for(let i=0;i<3;i++){let x=wrap(i*113-s*62);box(x,62,2,59,ink);box(x-11,61,13,2,ink);box(x-13,63,7,2,cream);glow(x-9,64,24,145,79,25)}
 for(let x of [6,176,310]){box(x,0,9,140,ink);box(x+1,0,3,140,'56617b')}
 box(0,120,320,60,ink);box(0,120,320,4,'727993')
 for(let x of [20,92,237]){box(x,107,48,50,'182039');box(x+2,109,44,46,'39506b');box(x+4,109,40,2,'7893a0')}
 kid(128,149,null,'hold',s>7?-1:1)
 box(74,126,36,34,'263352');box(74,126,36,3,'8192ab')
 plane(143,122+sin(t*3))
 if(s>4.1)crop(78,70)
 glow(260-24*s,111,70,85,38,4)
}

function dragon(x,y){for(let s of [-1,1]){let h=2+3*Math.abs(sin(t*26));line(x,y,x+8*s,y-h,'fffcca');line(x,y,x+7*s,y+h,'fffcca')}box(x-5,y,10,2,'d53822');box(x+3,y-1,3,3,ink)}
function scare(x){
 box(x,83,4,64,'774937');box(x-26,102,55,4,'7c4936');box(x-21,101,46,8,'487891');box(x-11,104,24,22,'3f6988')
 for(let i=-10;i<14;i+=4)box(x+i,125,2,5,'ebad46')
 oval(x,90,11,10,'ffce79');oval(x,83,17,4,'bd742f');box(x-9,75,19,9,'f5af43');box(x-10,81,21,3,'a6392d')
 box(x-5,90,2,2,ink);box(x+4,90,2,2,ink);box(x-3,95,5,1,'8b5332')
}
function bee(x,y){ oval(x-2,y-4,3,3,cream);oval(x+3,y-4,3,3,cream)
 oval(x,y,5,3,ink);box(x-3,y-2,2,5,'ffb42a');box(x+1,y-2,2,5,'ffb42a')
}
function notes(x,y){
 for(let i=0;i<3;i++){let a=(t*14+i*12)%36,b=x+a*.7+i*9,c=y-a
 oval(b,c,3,2,ink);box(b+2,c-8,2,8,ink);box(b+4,c-8,4,2,ink)}
}
function nap(x){
 oval(x,142,24,3,'b07037')
 box(x-8,126,25,14,ink);box(x-6,127,21,11,'4771a7')
 box(x+12,132,12,8,ink);box(x+13,133,10,5,cream)
 box(x-9,112,20,18,ink);box(x-7,112,16,16,cream)
 box(x-11,113,21,5,'d13c2c')
 let y=102+Math.round(sin(t*3))
 oval(x,y,16,15,ink);oval(x+5,y+3,11,10,'ffcb94')
 oval(x-4,y-7,14,8,ink);oval(x-11,y,5,8,ink)
 for(let i of [9]){box(x+i,y+4,5,2,ink);box(x+i,y+7,4,2,'ef8666')}
 for(let i=0;i<2;i++){let a=x+12+i*10,b=y-25-i*11+2*sin(t*3);sprite(a,b,'xxxxx ...x. ..x.. .x... xxxxx',i+1)}
}

const shots=[]
function scene(start,title,fn){shots.push({start,title,fn})}
function run(x,y,d,pose='run',behind=false){kid(x,y,d,pose,-.4);dog(x+(behind?-43:45)+6*sin(t*2),y,d)}
function dusk(){glow(83,68,80,75,33,3)}
function yard(d=0){base(d);draw(tree,0,0,145);leaves(d);meadow(d)}
scene(0,'雨夜 · 掌心的纸飞机',ride)
scene(9.6,'晴日 · 同一个动作',s=>{
 yard();kid(128,146,null,s<3?'hold':'reach',s<3?1:-1)
 let a=ease((s-3)/4.3);plane(143+160*a,118-81*a-9*sin(a*PI))
 dog(50+ease(s/4)*120,146,s<4?120*ease(s/4):null)
 if(s<2.5)crop(78,70)
})
scene(16.8,'穿过小桥',s=>{let d=81*s;base(d);bridge(d);run(112,141,d,'reach');plane(166+24*s,58+cos(t*2)*9);if(s>3)crop(53,60)})
scene(23.12,'树下的风筝',s=>{yard();kid(107,144,null,'reach',-1);dog(65,144);line(125,114,204,55,cream);kite(204,55+sin(t*2)*2)})
scene(26.2,'奔跑的风筝',s=>{let d=s*94;base(d);run(110,145,d,'reach');line(131,113,193+12*sin(t),48+7*cos(t*2),cream);kite(193+12*sin(t),48+7*cos(t*2));meadow(d);leaves(d)})
scene(29.18,'微笑 · 和小狗对望',s=>{yard();kid(112,142,null,'joy',1);dog(164,144-9*Math.max(0,sin(t*3)),null,true);crop(62,66)})
scene(31.3,'飞上云端',s=>{base(0);let x=131+15*s,y=63-6*s;line(55,135,x,y,cream);kite(x,y);crop(x-85,5)})
scene(34.85,'田畔第一只流萤',s=>{base(0,1);draw(tree,0,0,145);kid(113,144,null,'reach',-1);dog(74,144);let x=133+6*s,y=113-s*10;glow(x,y,10,99,89,9);box(x,y,3,3,'ffff96');crop(64,66)})
scene(38,'萤火虫引路',s=>{let d=s*70;base(d,2);woods(d);grade(2);glow(115,94,98,16,44,24);run(108,145,d);lights(24)})
scene(40.88,'隔岸的家',s=>{base(0,1);river(0);dusk();for(let i=0;i<6;i++)box(238+i*12,94,4,5,'ffb841');draw(tree,0,0,146);box(0,145,320,16,'34504b');kid(91,145,null,'calm',-1);dog(136,145);lights(15);meadow(0)})
scene(46.52,'间奏 · 纸飞机离开树梢',s=>{yard();plane(13+55*s,66-24*sin(s*.66));leaves(0)})
scene(51.52,'越过水鸟和倒影',s=>{base(32*s);river(s*35);plane(59+28*s,62+sin(t*2)*13);for(let i=0;i<4;i++){let a=wrap(272-43*s+i*18),h=80+7*cos(i);line(a-6,h+4*sin(t*8),a,h,cream);line(a,h,a+5,h+4*sin(t*8),cream)}})
scene(57.5,'越过村口的屋檐',s=>{base(35*s);lane(s*33);plane(7+s*59,27+7*sin(t));leaves(s*33)})
scene(62.65,'稻草人和逆风',s=>{base(0);scare(211);plane(36+30*s,52+13*sin(s*2));leaves(0);meadow(0)})
scene(67.2,'挂在树梢',s=>{yard();plane(170-113*ease(s/3),42+5*s);dog(155,144,null,true)})
scene(70.36,'再试一次',s=>{yard();plane(57,57);let x=162-71*ease(s/3);kid(x,145,s<3?71*ease(s/3):null,'reach',-1,true);dog(x+49,145,s<3?71*ease(s/3):null,true)})
scene(74,'跳起够飞机',s=>{yard();kid(92,145,null,'jump',-1,true);plane(57+40*ease(s/3),57-25*ease(s/3));leaves(0);crop(26,39)})
scene(76.95,'给天空上色',s=>{base(0)
 for(let j=0;j<6;j++)for(let x=0;x<215*ease((s-j*.13)/3);x++)box(60+x,99-Math.sqrt(109**2-(x-107)**2)*.6+j*3,1,4,['eb453e','ff9041','ffe268','7ec153','49afd8','6b65ac'][j])
 kid(107,145,null,'reach',-1);dog(64,145);plane(96+42*s,32+7*sin(s*2));meadow(0)})
scene(82.15,'小狗跳起来',s=>{yard();kid(122,144,null,'joy',1);dog(172,144-16*Math.max(0,sin(t*4)),null,true);crop(66,65)})
scene(85.15,'并肩跑过花田',s=>{let d=s*95;base(d);run(145,145,d,'joy',true);meadow(d);leaves(d)})
scene(88.17,'回到手心',s=>{base(0);kid(104,145,null,s<3?'reach':'catch',s<3?-1:.6);dog(65,145);let a=ease(s/3.65);plane(290-165*a,38+72*a-19*sin(a*PI));if(s>3.65)crop(54,67)})
scene(93.52,'追蜻蜓',s=>{let d=97*s;base(d);run(101,144,d,'reach',true);dragon(153+17*sin(t*3),91+10*cos(t*5));meadow(d)})
scene(97.34,'摘果与蜜蜂',s=>{yard();let a=ease((s-1)/1.9);for(let i=0;i<5;i++){let x=14+i*12,y=55-i*5;line(x,y-8,x,y,ink);oval(x,y,4,4,'e94329');box(x-2,y-2,2,2,cream)}
 kid(75+a*147,144,a>0&&a<1?147*a:null,a===0?'reach':'surprise',-1,a===0);dog(264,145,null,true)
 for(let i=0;i<3;i++)bee(42+142*a+8*sin(i+t*6),74+11*i+5*sin(t*7+i))
 if(s>1.1&&s<2.8)bubble(75+a*147,64,false)
 if(s>3)crop(155,63)})
scene(102.38,'风中的午睡',s=>{yard();scare(118);nap(136);dog(185,145,null,true);if(s>4.3){notes(188,90);crop(74,58)}})
scene(109.9,'向着夕阳',s=>{let d=81*s;base(d,1);dusk();run(106,143,d);meadow(d);leaves(d);if(s>3)crop(43,63)})
scene(116.72,'村前晚霞',s=>{base(0,1);river(0);dusk();draw(tree,0,0,145);dog(62,145);kid(108,145,null,'hold',1);plane(123,117);meadow(0)})
scene(119.83,'过河',s=>{let d=79*s;base(d,1);bridge(d);dusk();run(123,141,d,'joy',true);leaves(d)})
scene(122.76,'老街的灯亮了',s=>{let d=s*49;base(d,1);lane(d);run(140,146,d,'joy');leaves(d);if(s>2.3)crop(81,65)})
scene(128.42,'竹林深处',s=>{base(0,2);woods(0);grade(2);glow(139,95,95,23,51,31);kid(129,145,null,'reach',-1);dog(88,145);lights(26);crop(65,61)})
scene(131.57,'夜风里的歌',s=>{base(0,2);river(0);draw(tree,0,0,145);box(0,142,320,21,'1e4541');kid(94,143,null,'joy',-1);notes(128,89);dog(55,145);lights(17);meadow(0)})
scene(134.48,'沿着河岸找家',s=>{let d=s*83;base(d,2);river(d);box(0,138,320,22,'405057');run(92+9*s,140,d+9*s);lights(29);meadow(d)})
scene(140.13,'月下村落',s=>{base(0,2);river(0);for(let i=0;i<5;i++){box(239+i*12,94,4,4,'ffb753');glow(241+i*12,96,9,122,68,15)}
 plane(23+68*s,61-21*sin(s));lights(16)})
scene(143.24,'最后一座桥',s=>{let d=98*s;base(d,2);bridge(d);run(125,140,d,'run',true);lights(23);crop(59,63)})
scene(146.17,'停下来等小狗',s=>{base(0,2);woods(0);grade(2);glow(139,95,95,23,51,31);kid(182,144,null,'joy',1,true);let d=101*ease(s/3);dog(40+d,145,d<101?d:null);lights(28);if(s>2.8)crop(82,66)})
scene(151.83,'一群萤火虫',s=>{let d=73*s;base(d,2);run(108,144,d,'reach');lights(55);meadow(d)})
scene(154.98,'巷口',s=>{let d=58*s;base(d,2);lane(d);grade(2);for(let i=0;i<5;i++){let x=i*102-round(d)%102+8;glow(x,62+7*((i+Math.floor(d/102))%3),23,240,104,9)};run(136,145,d);lights(14)})
scene(157.89,'奶奶在等我',s=>{base(0,2);home();let d=146*ease(s/3),x=31+d
 dog(46+222*ease(s/3.5),144,s<3.5?222*ease(s/3.5):null)
 kid(x,144,s<3?d:null,s<3?'joy':'hug',-.8);if(s>2.9)plane(x+17,115)
 for(let a of [185,256])glow(a,77,24,116,65,9)
 lights(11);if(s>3.2){bubble(198,68,true);crop(118,48)}})


function frame(n){
 t=n/30;let shot=shots.findLast(q=>q.start<=t)
 sec=t-shot.start;shot.fn(sec)
 if(t>=8.95&&t<10.18){let f=1-Math.abs(t-9.6)/.65
 for(let i=0;i<p.length;i++)p[i]+=Math.max(0,f)*(255-p[i])}
 for(let j=15;j<159;j++)for(let i=0;i<320;i++){
 let v=shade[j*320+i],a=3*(j*320+i)
 for(let k=0;k<3;k++)p[a+k]=p[a+k]*v}
 box(0,0,320,15,'000000');box(0,159,320,21,'000000')
}

const {spawn}=require('node:child_process')
const {once}=require('node:events')
const shade=Float32Array.from({length:57600},(_,n)=>1-.16*((n%320-160)/160)**4-.08*((Math.floor(n/320)-87)/72)**4)
const mode=process.argv[2]||'preview'
const samples=[1,6,14,19,25,28,30,36,42,54,60,80,86,92,95,101,108,119,125,129,142,144,149.8,162]
const fps=30, seconds=163
const shotsJSON=shots.map((q,i)=>({from:Math.ceil(q.start*fps),to:Math.ceil((shots[i+1]?.start??seconds)*fps),action:q.title}))
async function demo(){
  if(mode==='plan'){
    fs.writeFileSync('storyboard.json',JSON.stringify({fps,start_ms:0,seconds,shots:shotsJSON},null,2),{flag:'wx'})
    return
  }
  if(!['preview','clip','full'].includes(mode))throw Error('Choose preview, clip, full or plan')
  const preview=mode==='preview'
  const frames=preview?samples.map(s=>round(s*fps)):Array.from({length:mode==='clip'?180:fps*seconds},(_,i)=>i)
  const options=preview?['-vf','tile=4x6','-frames:v','1','preview.png']:
    ['-vf','scale=1920:1080:flags=neighbor','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',mode+'.mp4']
  const ff=spawn(process.env.FFMPEG||'ffmpeg',['-loglevel','error','-n','-f','rawvideo','-s','320x180','-pix_fmt','rgb24','-r','30','-i','-',...options],{stdio:['pipe','inherit','inherit']})
  ff.stdin.on('error',err=>{if(err.code!=='EPIPE')console.error(err.message)})
  const done=once(ff,'close')
  await once(ff,'spawn').catch(()=>{})
  if(ff.pid){
    for(const n of frames){
      if(ff.stdin.destroyed)break
      frame(n)
      if(!ff.stdin.write(Buffer.from(p)))await new Promise(resolve=>{
        const finish=()=>{ff.stdin.off('drain',finish);ff.stdin.off('close',finish);resolve()}
        ff.stdin.once('drain',finish);ff.stdin.once('close',finish)
      })
    }
    ff.stdin.end()
  }
  const [status]=await done
  if(status!==0)throw Error('FFmpeg failed. Check the binary and existing output files.')
}
demo().catch(err=>{console.error(err.message);process.exitCode=1})
