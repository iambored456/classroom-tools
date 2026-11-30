(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))t(n);new MutationObserver(n=>{for(const l of n)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&t(i)}).observe(document,{childList:!0,subtree:!0});function o(n){const l={};return n.integrity&&(l.integrity=n.integrity),n.referrerPolicy&&(l.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?l.credentials="include":n.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function t(n){if(n.ep)return;n.ep=!0;const l=o(n);fetch(n.href,l)}})();const ye=function(e,a){let n=e;const l=Te[a];let i=null,s=0,r=null;const m=[],b={},g=function(d,f){s=n*4+17,i=(function(h){const c=new Array(h);for(let u=0;u<h;u+=1){c[u]=new Array(h);for(let w=0;w<h;w+=1)c[u][w]=null}return c})(s),p(0,0),p(s-7,0),p(0,s-7),I(),S(),L(d,f),n>=7&&B(d),r==null&&(r=ce(n,l,m)),z(r,f)},p=function(d,f){for(let h=-1;h<=7;h+=1)if(!(d+h<=-1||s<=d+h))for(let c=-1;c<=7;c+=1)f+c<=-1||s<=f+c||(0<=h&&h<=6&&(c==0||c==6)||0<=c&&c<=6&&(h==0||h==6)||2<=h&&h<=4&&2<=c&&c<=4?i[d+h][f+c]=!0:i[d+h][f+c]=!1)},k=function(){let d=0,f=0;for(let h=0;h<8;h+=1){g(!0,h);const c=te.getLostPoint(b);(h==0||d>c)&&(d=c,f=h)}return f},S=function(){for(let d=8;d<s-8;d+=1)i[d][6]==null&&(i[d][6]=d%2==0);for(let d=8;d<s-8;d+=1)i[6][d]==null&&(i[6][d]=d%2==0)},I=function(){const d=te.getPatternPosition(n);for(let f=0;f<d.length;f+=1)for(let h=0;h<d.length;h+=1){const c=d[f],u=d[h];if(i[c][u]==null)for(let w=-2;w<=2;w+=1)for(let y=-2;y<=2;y+=1)w==-2||w==2||y==-2||y==2||w==0&&y==0?i[c+w][u+y]=!0:i[c+w][u+y]=!1}},B=function(d){const f=te.getBCHTypeNumber(n);for(let h=0;h<18;h+=1){const c=!d&&(f>>h&1)==1;i[Math.floor(h/3)][h%3+s-8-3]=c}for(let h=0;h<18;h+=1){const c=!d&&(f>>h&1)==1;i[h%3+s-8-3][Math.floor(h/3)]=c}},L=function(d,f){const h=l<<3|f,c=te.getBCHTypeInfo(h);for(let u=0;u<15;u+=1){const w=!d&&(c>>u&1)==1;u<6?i[u][8]=w:u<8?i[u+1][8]=w:i[s-15+u][8]=w}for(let u=0;u<15;u+=1){const w=!d&&(c>>u&1)==1;u<8?i[8][s-u-1]=w:u<9?i[8][15-u-1+1]=w:i[8][15-u-1]=w}i[s-8][8]=!d},z=function(d,f){let h=-1,c=s-1,u=7,w=0;const y=te.getMaskFunction(f);for(let C=s-1;C>0;C-=2)for(C==6&&(C-=1);;){for(let H=0;H<2;H+=1)if(i[c][C-H]==null){let A=!1;w<d.length&&(A=(d[w]>>>u&1)==1),y(c,C-H)&&(A=!A),i[c][C-H]=A,u-=1,u==-1&&(w+=1,u=7)}if(c+=h,c<0||s<=c){c-=h,h=-h;break}}},O=function(d,f){let h=0,c=0,u=0;const w=new Array(f.length),y=new Array(f.length);for(let _=0;_<f.length;_+=1){const P=f[_].dataCount,N=f[_].totalCount-P;c=Math.max(c,P),u=Math.max(u,N),w[_]=new Array(P);for(let Q=0;Q<w[_].length;Q+=1)w[_][Q]=255&d.getBuffer()[Q+h];h+=P;const mt=te.getErrorCorrectPolynomial(N),Gt=Ce(w[_],mt.getLength()-1).mod(mt);y[_]=new Array(mt.getLength()-1);for(let Q=0;Q<y[_].length;Q+=1){const Nt=Q+Gt.getLength()-y[_].length;y[_][Q]=Nt>=0?Gt.getAt(Nt):0}}let C=0;for(let _=0;_<f.length;_+=1)C+=f[_].totalCount;const H=new Array(C);let A=0;for(let _=0;_<c;_+=1)for(let P=0;P<f.length;P+=1)_<w[P].length&&(H[A]=w[P][_],A+=1);for(let _=0;_<u;_+=1)for(let P=0;P<f.length;P+=1)_<y[P].length&&(H[A]=y[P][_],A+=1);return H},ce=function(d,f,h){const c=Ft.getRSBlocks(d,f),u=Et();for(let y=0;y<h.length;y+=1){const C=h[y];u.put(C.getMode(),4),u.put(C.getLength(),te.getLengthInBits(C.getMode(),d)),C.write(u)}let w=0;for(let y=0;y<c.length;y+=1)w+=c[y].dataCount;if(u.getLengthInBits()>w*8)throw"code length overflow. ("+u.getLengthInBits()+">"+w*8+")";for(u.getLengthInBits()+4<=w*8&&u.put(0,4);u.getLengthInBits()%8!=0;)u.putBit(!1);for(;!(u.getLengthInBits()>=w*8||(u.put(236,8),u.getLengthInBits()>=w*8));)u.put(17,8);return O(u,c)};b.addData=function(d,f){f=f||"Byte";let h=null;switch(f){case"Numeric":h=da(d);break;case"Alphanumeric":h=ua(d);break;case"Byte":h=pa(d);break;case"Kanji":h=ca(d);break;default:throw"mode:"+f}m.push(h),r=null},b.isDark=function(d,f){if(d<0||s<=d||f<0||s<=f)throw d+","+f;return i[d][f]},b.getModuleCount=function(){return s},b.make=function(){if(n<1){let d=1;for(;d<40;d++){const f=Ft.getRSBlocks(d,l),h=Et();for(let u=0;u<m.length;u++){const w=m[u];h.put(w.getMode(),4),h.put(w.getLength(),te.getLengthInBits(w.getMode(),d)),w.write(h)}let c=0;for(let u=0;u<f.length;u++)c+=f[u].dataCount;if(h.getLengthInBits()<=c*8)break}n=d}g(!1,k())},b.createTableTag=function(d,f){d=d||2,f=typeof f>"u"?d*4:f;let h="";h+='<table style="',h+=" border-width: 0px; border-style: none;",h+=" border-collapse: collapse;",h+=" padding: 0px; margin: "+f+"px;",h+='">',h+="<tbody>";for(let c=0;c<b.getModuleCount();c+=1){h+="<tr>";for(let u=0;u<b.getModuleCount();u+=1)h+='<td style="',h+=" border-width: 0px; border-style: none;",h+=" border-collapse: collapse;",h+=" padding: 0px; margin: 0px;",h+=" width: "+d+"px;",h+=" height: "+d+"px;",h+=" background-color: ",h+=b.isDark(c,u)?"#000000":"#ffffff",h+=";",h+='"/>';h+="</tr>"}return h+="</tbody>",h+="</table>",h},b.createSvgTag=function(d,f,h,c){let u={};typeof arguments[0]=="object"&&(u=arguments[0],d=u.cellSize,f=u.margin,h=u.alt,c=u.title),d=d||2,f=typeof f>"u"?d*4:f,h=typeof h=="string"?{text:h}:h||{},h.text=h.text||null,h.id=h.text?h.id||"qrcode-description":null,c=typeof c=="string"?{text:c}:c||{},c.text=c.text||null,c.id=c.text?c.id||"qrcode-title":null;const w=b.getModuleCount()*d+f*2;let y,C,H,A,_="",P;for(P="l"+d+",0 0,"+d+" -"+d+",0 0,-"+d+"z ",_+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',_+=u.scalable?"":' width="'+w+'px" height="'+w+'px"',_+=' viewBox="0 0 '+w+" "+w+'" ',_+=' preserveAspectRatio="xMinYMin meet"',_+=c.text||h.text?' role="img" aria-labelledby="'+V([c.id,h.id].join(" ").trim())+'"':"",_+=">",_+=c.text?'<title id="'+V(c.id)+'">'+V(c.text)+"</title>":"",_+=h.text?'<description id="'+V(h.id)+'">'+V(h.text)+"</description>":"",_+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',_+='<path d="',H=0;H<b.getModuleCount();H+=1)for(A=H*d+f,y=0;y<b.getModuleCount();y+=1)b.isDark(H,y)&&(C=y*d+f,_+="M"+C+","+A+P);return _+='" stroke="transparent" fill="black"/>',_+="</svg>",_},b.createDataURL=function(d,f){d=d||2,f=typeof f>"u"?d*4:f;const h=b.getModuleCount()*d+f*2,c=f,u=h-f;return ba(h,h,function(w,y){if(c<=w&&w<u&&c<=y&&y<u){const C=Math.floor((w-c)/d),H=Math.floor((y-c)/d);return b.isDark(H,C)?0:1}else return 1})},b.createImgTag=function(d,f,h){d=d||2,f=typeof f>"u"?d*4:f;const c=b.getModuleCount()*d+f*2;let u="";return u+="<img",u+=' src="',u+=b.createDataURL(d,f),u+='"',u+=' width="',u+=c,u+='"',u+=' height="',u+=c,u+='"',h&&(u+=' alt="',u+=V(h),u+='"'),u+="/>",u};const V=function(d){let f="";for(let h=0;h<d.length;h+=1){const c=d.charAt(h);switch(c){case"<":f+="&lt;";break;case">":f+="&gt;";break;case"&":f+="&amp;";break;case'"':f+="&quot;";break;default:f+=c;break}}return f},ne=function(d){d=typeof d>"u"?2:d;const h=b.getModuleCount()*1+d*2,c=d,u=h-d;let w,y,C,H,A;const _={"██":"█","█ ":"▀"," █":"▄","  ":" "},P={"██":"▀","█ ":"▀"," █":" ","  ":" "};let N="";for(w=0;w<h;w+=2){for(C=Math.floor((w-c)/1),H=Math.floor((w+1-c)/1),y=0;y<h;y+=1)A="█",c<=y&&y<u&&c<=w&&w<u&&b.isDark(C,Math.floor((y-c)/1))&&(A=" "),c<=y&&y<u&&c<=w+1&&w+1<u&&b.isDark(H,Math.floor((y-c)/1))?A+=" ":A+="█",N+=d<1&&w+1>=u?P[A]:_[A];N+=`
`}return h%2&&d>0?N.substring(0,N.length-h-1)+Array(h+1).join("▀"):N.substring(0,N.length-1)};return b.createASCII=function(d,f){if(d=d||1,d<2)return ne(f);d-=1,f=typeof f>"u"?d*2:f;const h=b.getModuleCount()*d+f*2,c=f,u=h-f;let w,y,C,H;const A=Array(d+1).join("██"),_=Array(d+1).join("  ");let P="",N="";for(w=0;w<h;w+=1){for(C=Math.floor((w-c)/d),N="",y=0;y<h;y+=1)H=1,c<=y&&y<u&&c<=w&&w<u&&b.isDark(C,Math.floor((y-c)/d))&&(H=0),N+=H?A:_;for(C=0;C<d;C+=1)P+=N+`
`}return P.substring(0,P.length-1)},b.renderTo2dContext=function(d,f){f=f||2;const h=b.getModuleCount();for(let c=0;c<h;c++)for(let u=0;u<h;u++)d.fillStyle=b.isDark(c,u)?"black":"white",d.fillRect(u*f,c*f,f,f)},b};ye.stringToBytes=function(e){const a=[];for(let o=0;o<e.length;o+=1){const t=e.charCodeAt(o);a.push(t&255)}return a};ye.createStringToBytes=function(e,a){const o=(function(){const n=fa(e),l=function(){const r=n.read();if(r==-1)throw"eof";return r};let i=0;const s={};for(;;){const r=n.read();if(r==-1)break;const m=l(),b=l(),g=l(),p=String.fromCharCode(r<<8|m),k=b<<8|g;s[p]=k,i+=1}if(i!=a)throw i+" != "+a;return s})(),t=63;return function(n){const l=[];for(let i=0;i<n.length;i+=1){const s=n.charCodeAt(i);if(s<128)l.push(s);else{const r=o[n.charAt(i)];typeof r=="number"?(r&255)==r?l.push(r):(l.push(r>>>8),l.push(r&255)):l.push(t)}}return l}};const R={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Te={L:1,M:0,Q:3,H:2},ee={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},te=(function(){const e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],a=1335,o=7973,t=21522,n={},l=function(i){let s=0;for(;i!=0;)s+=1,i>>>=1;return s};return n.getBCHTypeInfo=function(i){let s=i<<10;for(;l(s)-l(a)>=0;)s^=a<<l(s)-l(a);return(i<<10|s)^t},n.getBCHTypeNumber=function(i){let s=i<<12;for(;l(s)-l(o)>=0;)s^=o<<l(s)-l(o);return i<<12|s},n.getPatternPosition=function(i){return e[i-1]},n.getMaskFunction=function(i){switch(i){case ee.PATTERN000:return function(s,r){return(s+r)%2==0};case ee.PATTERN001:return function(s,r){return s%2==0};case ee.PATTERN010:return function(s,r){return r%3==0};case ee.PATTERN011:return function(s,r){return(s+r)%3==0};case ee.PATTERN100:return function(s,r){return(Math.floor(s/2)+Math.floor(r/3))%2==0};case ee.PATTERN101:return function(s,r){return s*r%2+s*r%3==0};case ee.PATTERN110:return function(s,r){return(s*r%2+s*r%3)%2==0};case ee.PATTERN111:return function(s,r){return(s*r%3+(s+r)%2)%2==0};default:throw"bad maskPattern:"+i}},n.getErrorCorrectPolynomial=function(i){let s=Ce([1],0);for(let r=0;r<i;r+=1)s=s.multiply(Ce([1,ae.gexp(r)],0));return s},n.getLengthInBits=function(i,s){if(1<=s&&s<10)switch(i){case R.MODE_NUMBER:return 10;case R.MODE_ALPHA_NUM:return 9;case R.MODE_8BIT_BYTE:return 8;case R.MODE_KANJI:return 8;default:throw"mode:"+i}else if(s<27)switch(i){case R.MODE_NUMBER:return 12;case R.MODE_ALPHA_NUM:return 11;case R.MODE_8BIT_BYTE:return 16;case R.MODE_KANJI:return 10;default:throw"mode:"+i}else if(s<41)switch(i){case R.MODE_NUMBER:return 14;case R.MODE_ALPHA_NUM:return 13;case R.MODE_8BIT_BYTE:return 16;case R.MODE_KANJI:return 12;default:throw"mode:"+i}else throw"type:"+s},n.getLostPoint=function(i){const s=i.getModuleCount();let r=0;for(let g=0;g<s;g+=1)for(let p=0;p<s;p+=1){let k=0;const S=i.isDark(g,p);for(let I=-1;I<=1;I+=1)if(!(g+I<0||s<=g+I))for(let B=-1;B<=1;B+=1)p+B<0||s<=p+B||I==0&&B==0||S==i.isDark(g+I,p+B)&&(k+=1);k>5&&(r+=3+k-5)}for(let g=0;g<s-1;g+=1)for(let p=0;p<s-1;p+=1){let k=0;i.isDark(g,p)&&(k+=1),i.isDark(g+1,p)&&(k+=1),i.isDark(g,p+1)&&(k+=1),i.isDark(g+1,p+1)&&(k+=1),(k==0||k==4)&&(r+=3)}for(let g=0;g<s;g+=1)for(let p=0;p<s-6;p+=1)i.isDark(g,p)&&!i.isDark(g,p+1)&&i.isDark(g,p+2)&&i.isDark(g,p+3)&&i.isDark(g,p+4)&&!i.isDark(g,p+5)&&i.isDark(g,p+6)&&(r+=40);for(let g=0;g<s;g+=1)for(let p=0;p<s-6;p+=1)i.isDark(p,g)&&!i.isDark(p+1,g)&&i.isDark(p+2,g)&&i.isDark(p+3,g)&&i.isDark(p+4,g)&&!i.isDark(p+5,g)&&i.isDark(p+6,g)&&(r+=40);let m=0;for(let g=0;g<s;g+=1)for(let p=0;p<s;p+=1)i.isDark(p,g)&&(m+=1);const b=Math.abs(100*m/s/s-50)/5;return r+=b*10,r},n})(),ae=(function(){const e=new Array(256),a=new Array(256);for(let t=0;t<8;t+=1)e[t]=1<<t;for(let t=8;t<256;t+=1)e[t]=e[t-4]^e[t-5]^e[t-6]^e[t-8];for(let t=0;t<255;t+=1)a[e[t]]=t;const o={};return o.glog=function(t){if(t<1)throw"glog("+t+")";return a[t]},o.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return e[t]},o})(),Ce=function(e,a){if(typeof e.length>"u")throw e.length+"/"+a;const o=(function(){let n=0;for(;n<e.length&&e[n]==0;)n+=1;const l=new Array(e.length-n+a);for(let i=0;i<e.length-n;i+=1)l[i]=e[i+n];return l})(),t={};return t.getAt=function(n){return o[n]},t.getLength=function(){return o.length},t.multiply=function(n){const l=new Array(t.getLength()+n.getLength()-1);for(let i=0;i<t.getLength();i+=1)for(let s=0;s<n.getLength();s+=1)l[i+s]^=ae.gexp(ae.glog(t.getAt(i))+ae.glog(n.getAt(s)));return Ce(l,0)},t.mod=function(n){if(t.getLength()-n.getLength()<0)return t;const l=ae.glog(t.getAt(0))-ae.glog(n.getAt(0)),i=new Array(t.getLength());for(let s=0;s<t.getLength();s+=1)i[s]=t.getAt(s);for(let s=0;s<n.getLength();s+=1)i[s]^=ae.gexp(ae.glog(n.getAt(s))+l);return Ce(i,0).mod(n)},t},Ft=(function(){const e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],a=function(n,l){const i={};return i.totalCount=n,i.dataCount=l,i},o={},t=function(n,l){switch(l){case Te.L:return e[(n-1)*4+0];case Te.M:return e[(n-1)*4+1];case Te.Q:return e[(n-1)*4+2];case Te.H:return e[(n-1)*4+3];default:return}};return o.getRSBlocks=function(n,l){const i=t(n,l);if(typeof i>"u")throw"bad rs block @ typeNumber:"+n+"/errorCorrectionLevel:"+l;const s=i.length/3,r=[];for(let m=0;m<s;m+=1){const b=i[m*3+0],g=i[m*3+1],p=i[m*3+2];for(let k=0;k<b;k+=1)r.push(a(g,p))}return r},o})(),Et=function(){const e=[];let a=0;const o={};return o.getBuffer=function(){return e},o.getAt=function(t){const n=Math.floor(t/8);return(e[n]>>>7-t%8&1)==1},o.put=function(t,n){for(let l=0;l<n;l+=1)o.putBit((t>>>n-l-1&1)==1)},o.getLengthInBits=function(){return a},o.putBit=function(t){const n=Math.floor(a/8);e.length<=n&&e.push(0),t&&(e[n]|=128>>>a%8),a+=1},o},da=function(e){const a=R.MODE_NUMBER,o=e,t={};t.getMode=function(){return a},t.getLength=function(i){return o.length},t.write=function(i){const s=o;let r=0;for(;r+2<s.length;)i.put(n(s.substring(r,r+3)),10),r+=3;r<s.length&&(s.length-r==1?i.put(n(s.substring(r,r+1)),4):s.length-r==2&&i.put(n(s.substring(r,r+2)),7))};const n=function(i){let s=0;for(let r=0;r<i.length;r+=1)s=s*10+l(i.charAt(r));return s},l=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;throw"illegal char :"+i};return t},ua=function(e){const a=R.MODE_ALPHA_NUM,o=e,t={};t.getMode=function(){return a},t.getLength=function(l){return o.length},t.write=function(l){const i=o;let s=0;for(;s+1<i.length;)l.put(n(i.charAt(s))*45+n(i.charAt(s+1)),11),s+=2;s<i.length&&l.put(n(i.charAt(s)),6)};const n=function(l){if("0"<=l&&l<="9")return l.charCodeAt(0)-48;if("A"<=l&&l<="Z")return l.charCodeAt(0)-65+10;switch(l){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+l}};return t},pa=function(e){const a=R.MODE_8BIT_BYTE,o=ye.stringToBytes(e),t={};return t.getMode=function(){return a},t.getLength=function(n){return o.length},t.write=function(n){for(let l=0;l<o.length;l+=1)n.put(o[l],8)},t},ca=function(e){const a=R.MODE_KANJI,o=ye.stringToBytes;(function(l,i){const s=o(l);if(s.length!=2||(s[0]<<8|s[1])!=i)throw"sjis not supported."})("友",38726);const t=o(e),n={};return n.getMode=function(){return a},n.getLength=function(l){return~~(t.length/2)},n.write=function(l){const i=t;let s=0;for(;s+1<i.length;){let r=(255&i[s])<<8|255&i[s+1];if(33088<=r&&r<=40956)r-=33088;else if(57408<=r&&r<=60351)r-=49472;else throw"illegal char at "+(s+1)+"/"+r;r=(r>>>8&255)*192+(r&255),l.put(r,13),s+=2}if(s<i.length)throw"illegal char at "+(s+1)},n},Qt=function(){const e=[],a={};return a.writeByte=function(o){e.push(o&255)},a.writeShort=function(o){a.writeByte(o),a.writeByte(o>>>8)},a.writeBytes=function(o,t,n){t=t||0,n=n||o.length;for(let l=0;l<n;l+=1)a.writeByte(o[l+t])},a.writeString=function(o){for(let t=0;t<o.length;t+=1)a.writeByte(o.charCodeAt(t))},a.toByteArray=function(){return e},a.toString=function(){let o="";o+="[";for(let t=0;t<e.length;t+=1)t>0&&(o+=","),o+=e[t];return o+="]",o},a},ga=function(){let e=0,a=0,o=0,t="";const n={},l=function(s){t+=String.fromCharCode(i(s&63))},i=function(s){if(s<0)throw"n:"+s;if(s<26)return 65+s;if(s<52)return 97+(s-26);if(s<62)return 48+(s-52);if(s==62)return 43;if(s==63)return 47;throw"n:"+s};return n.writeByte=function(s){for(e=e<<8|s&255,a+=8,o+=1;a>=6;)l(e>>>a-6),a-=6},n.flush=function(){if(a>0&&(l(e<<6-a),e=0,a=0),o%3!=0){const s=3-o%3;for(let r=0;r<s;r+=1)t+="="}},n.toString=function(){return t},n},fa=function(e){const a=e;let o=0,t=0,n=0;const l={};l.read=function(){for(;n<8;){if(o>=a.length){if(n==0)return-1;throw"unexpected end of file./"+n}const r=a.charAt(o);if(o+=1,r=="=")return n=0,-1;if(r.match(/^\s$/))continue;t=t<<6|i(r.charCodeAt(0)),n+=6}const s=t>>>n-8&255;return n-=8,s};const i=function(s){if(65<=s&&s<=90)return s-65;if(97<=s&&s<=122)return s-97+26;if(48<=s&&s<=57)return s-48+52;if(s==43)return 62;if(s==47)return 63;throw"c:"+s};return l},ma=function(e,a){const o=e,t=a,n=new Array(e*a),l={};l.setPixel=function(m,b,g){n[b*o+m]=g},l.write=function(m){m.writeString("GIF87a"),m.writeShort(o),m.writeShort(t),m.writeByte(128),m.writeByte(0),m.writeByte(0),m.writeByte(0),m.writeByte(0),m.writeByte(0),m.writeByte(255),m.writeByte(255),m.writeByte(255),m.writeString(","),m.writeShort(0),m.writeShort(0),m.writeShort(o),m.writeShort(t),m.writeByte(0);const b=2,g=s(b);m.writeByte(b);let p=0;for(;g.length-p>255;)m.writeByte(255),m.writeBytes(g,p,255),p+=255;m.writeByte(g.length-p),m.writeBytes(g,p,g.length-p),m.writeByte(0),m.writeString(";")};const i=function(m){const b=m;let g=0,p=0;const k={};return k.write=function(S,I){if(S>>>I)throw"length over";for(;g+I>=8;)b.writeByte(255&(S<<g|p)),I-=8-g,S>>>=8-g,p=0,g=0;p=S<<g|p,g=g+I},k.flush=function(){g>0&&b.writeByte(p)},k},s=function(m){const b=1<<m,g=(1<<m)+1;let p=m+1;const k=r();for(let z=0;z<b;z+=1)k.add(String.fromCharCode(z));k.add(String.fromCharCode(b)),k.add(String.fromCharCode(g));const S=Qt(),I=i(S);I.write(b,p);let B=0,L=String.fromCharCode(n[B]);for(B+=1;B<n.length;){const z=String.fromCharCode(n[B]);B+=1,k.contains(L+z)?L=L+z:(I.write(k.indexOf(L),p),k.size()<4095&&(k.size()==1<<p&&(p+=1),k.add(L+z)),L=z)}return I.write(k.indexOf(L),p),I.write(g,p),I.flush(),S.toByteArray()},r=function(){const m={};let b=0;const g={};return g.add=function(p){if(g.contains(p))throw"dup key:"+p;m[p]=b,b+=1},g.size=function(){return b},g.indexOf=function(p){return m[p]},g.contains=function(p){return typeof m[p]<"u"},g};return l},ba=function(e,a,o){const t=ma(e,a);for(let s=0;s<a;s+=1)for(let r=0;r<e;r+=1)t.setPixel(r,s,o(r,s));const n=Qt();t.write(n);const l=ga(),i=n.toByteArray();for(let s=0;s<i.length;s+=1)l.writeByte(i[s]);return l.flush(),"data:image/gif;base64,"+l};ye.stringToBytes;const wa="https://iambored456.github.io/classroom-tools/",ka='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx=".5"/><rect x="15" y="3" width="6" height="6" rx=".5"/><rect x="3" y="15" width="6" height="6" rx=".5"/><path d="M15 15h3v3h3v3h-6v-3h-3v-3M12 3v3m0 3v3h6m3 0v3M3 12h3m3 0h3m0 9v-3"/></svg>';function ya(e,{app:a,hash:o}){const t=new URL(e),{hostname:n,protocol:l}=t,s=n==="localhost"||n.endsWith(".localhost")||/^127\./.test(n)||["[::1]","0.0.0.0"].includes(n)||!["http:","https:"].includes(l)?new URL(`${a}/`,wa):t;return s.search="",s.hash=o??"",s.href}let _a=0;function va(e,a){const o=`tool-qr-${++_a}`;e.classList.add("tool-qr-button"),e.innerHTML=ka,e.title="Show QR code",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls",o);const t=document.createElement("dialog");t.id=o,t.className="tool-qr-dialog",t.setAttribute("aria-labelledby",`${o}-title`),t.setAttribute("aria-describedby",`${o}-instructions`),t.innerHTML=`<form method="dialog" class="tool-qr-heading"><h2 id="${o}-title"></h2><button type="submit" aria-label="Close QR code" autofocus>×</button></form><p id="${o}-instructions">Scan with your camera to open this page.</p><div class="tool-qr-code" role="img"></div><a class="tool-qr-url"></a>`;const n=t.querySelector("h2"),l=t.querySelector(".tool-qr-code"),i=t.querySelector("a");function s(m){a=m,e.setAttribute("aria-label",`Show QR code for ${a.title}`),n.textContent=a.title,l.setAttribute("aria-label",`QR code linking to ${a.title}`),t.open&&t.close()}function r(){const m=ya(window.location.href,a),b=ye(0,"M");b.addData(m),b.make(),l.innerHTML=b.createSvgTag({cellSize:8,margin:32,scalable:!0}),l.querySelector("svg")?.setAttribute("aria-hidden","true"),i.href=m,i.textContent=m,t.showModal()}return t.addEventListener("click",m=>{if(m.target!==t)return;const b=t.getBoundingClientRect();(m.clientX<b.left||m.clientX>b.right||m.clientY<b.top||m.clientY>b.bottom)&&t.close()}),e.after(t),e.addEventListener("click",r),s(a),{update:s,destroy(){e.removeEventListener("click",r),t.remove()}}}const Ut="classroom-tools.motion-preference",zt="full",Ta="classroom-tools:motion-change",Z=typeof window>"u"?void 0:window,Zt=Z?.matchMedia?.("(prefers-reduced-motion: reduce)"),xa=new Set,Ia=e=>e==="system"||e==="full"||e==="reduced";function _t(e=zt){try{const a=Z?.localStorage.getItem(Ut);return Ia(a)?a:zt}catch{return e}}let oe=_t();function Xt(){const e=Zt?.matches??!1;return{preference:oe,systemReducedMotion:e,reducedMotion:oe==="system"?e:oe==="reduced"}}const Sa=()=>Xt().reducedMotion;function Ke(){const e=Xt();Z&&(Z.document.documentElement.dataset.motionPreference=e.preference,Z.document.documentElement.dataset.reducedMotion=String(e.reducedMotion),Z.dispatchEvent(new CustomEvent(Ta,{detail:e}))),xa.forEach(a=>a(e))}Z&&(Ke(),Zt?.addEventListener("change",Ke),Z.addEventListener("storage",e=>{e.key!==Ut&&e.key!==null||(oe=_t(oe),Ke())}),Z.addEventListener("pageshow",()=>{oe=_t(oe),Ke()}));const Ca="/classroom-tools/read-along-highlighter/assets/ufli-original-54-cave-in-the-maze-1-YMZj4lk_.webp",Wa="/classroom-tools/read-along-highlighter/assets/ufli-original-54-cave-in-the-maze-2-sdkanCoO.webp",Ma="/classroom-tools/read-along-highlighter/assets/ufli-original-54-cave-in-the-maze-3-CvSySX8q.webp",Ba="/classroom-tools/read-along-highlighter/assets/ufli-original-54-cave-in-the-maze-4-UhOSrzzv.webp",Ha="/classroom-tools/read-along-highlighter/assets/ufli-original-54-cave-in-the-maze-5-D6yY0A-o.webp",Pa="/classroom-tools/read-along-highlighter/assets/ufli-original-54-cave-in-the-maze-6-x1oy9Hyw.webp",Aa="/classroom-tools/read-along-highlighter/assets/ufli-original-54-cave-in-the-maze-7-D0lOVM7G.webp",Da="/classroom-tools/read-along-highlighter/assets/ufli-original-55-kites-for-sale-1-G5PjHzH8.webp",La="/classroom-tools/read-along-highlighter/assets/ufli-original-55-kites-for-sale-2-BZn_fKzj.webp",ja="/classroom-tools/read-along-highlighter/assets/ufli-original-55-kites-for-sale-3-Ve7Wk-s0.webp",Ra="/classroom-tools/read-along-highlighter/assets/ufli-original-55-kites-for-sale-4-Ds97Q9dy.webp",Ja="/classroom-tools/read-along-highlighter/assets/ufli-original-56-the-drive-home-1-De3py0Lq.webp",Ga="/classroom-tools/read-along-highlighter/assets/ufli-original-56-the-drive-home-2-C8hp6NQx.webp",Na="/classroom-tools/read-along-highlighter/assets/ufli-original-56-the-drive-home-3-CcTjjgSf.webp",Fa="/classroom-tools/read-along-highlighter/assets/ufli-original-56-the-drive-home-4-D-Tkdq8P.webp",Ea="/classroom-tools/read-along-highlighter/assets/ufli-original-56-the-drive-home-5-Bznlmyl6.webp",za="/classroom-tools/read-along-highlighter/assets/ufli-original-56-the-drive-home-6-Biq_dGKw.webp",Ka="/classroom-tools/read-along-highlighter/assets/ufli-original-57-five-mile-hike-1-Dei1lNH5.webp",Ya="/classroom-tools/read-along-highlighter/assets/ufli-original-57-five-mile-hike-2-DLJFFWlo.webp",Oa="/classroom-tools/read-along-highlighter/assets/ufli-original-57-five-mile-hike-3-Dm2kMmoR.webp",qa="/classroom-tools/read-along-highlighter/assets/ufli-original-57-five-mile-hike-4-BqDEAW5e.webp",Va="/classroom-tools/read-along-highlighter/assets/ufli-original-57-five-mile-hike-5-o93hkpkj.webp",Qa="/classroom-tools/read-along-highlighter/assets/ufli-original-57-five-mile-hike-6-BMrE-Mt1.webp",Ua="/classroom-tools/read-along-highlighter/assets/ufli-original-57-five-mile-hike-7-DITRZy7F.webp",Za="/classroom-tools/read-along-highlighter/assets/ufli-original-58-june-s-flute-1-Dvi0RP8d.webp",Xa="/classroom-tools/read-along-highlighter/assets/ufli-original-58-june-s-flute-2-vzSlRucC.webp",$a="/classroom-tools/read-along-highlighter/assets/ufli-original-58-june-s-flute-3-hh9-mmdN.webp",es="/classroom-tools/read-along-highlighter/assets/ufli-original-59-a-cake-for-tess-1-RNoNeghP.webp",ts="/classroom-tools/read-along-highlighter/assets/ufli-original-59-a-cake-for-tess-2-BDYxjiQ4.webp",as="/classroom-tools/read-along-highlighter/assets/ufli-original-59-a-cake-for-tess-3-DBH1sqcQ.webp",ss="/classroom-tools/read-along-highlighter/assets/ufli-original-59-a-cake-for-tess-4-_eRJywml.webp",ns="/classroom-tools/read-along-highlighter/assets/ufli-original-59-a-cake-for-tess-5-a8yVGUPH.webp",os="/classroom-tools/read-along-highlighter/assets/ufli-original-60-the-mice-can-race-1-CKSLQjgB.webp",is="/classroom-tools/read-along-highlighter/assets/ufli-original-60-the-mice-can-race-2-KBPmdbRG.webp",ls="/classroom-tools/read-along-highlighter/assets/ufli-original-60-the-mice-can-race-3-Be8ppCHO.webp",hs="/classroom-tools/read-along-highlighter/assets/ufli-original-60-the-mice-can-race-4-BZNuPBe4.webp",rs="/classroom-tools/read-along-highlighter/assets/ufli-original-60-the-mice-can-race-5-CAyJDJ-8.webp",ds="/classroom-tools/read-along-highlighter/assets/ufli-original-61-pete-s-pet-snake-1-DJ7d5B5h.webp",us="/classroom-tools/read-along-highlighter/assets/ufli-original-61-pete-s-pet-snake-2-BLJVpMGA.webp",ps="/classroom-tools/read-along-highlighter/assets/ufli-original-61-pete-s-pet-snake-3-BSWuxIv2.webp",cs="/classroom-tools/read-along-highlighter/assets/ufli-original-62-june-s-bike-shop-1-DYU_Hj3h.webp",gs="/classroom-tools/read-along-highlighter/assets/ufli-original-62-june-s-bike-shop-2-CwDSZbIe.webp",fs="/classroom-tools/read-along-highlighter/assets/ufli-original-62-june-s-bike-shop-3-9sRyGyae.webp",ms="/classroom-tools/read-along-highlighter/assets/ufli-original-63-two-foxes-1-Dipv-Qi3.webp",bs="/classroom-tools/read-along-highlighter/assets/ufli-original-63-two-foxes-2-DKD8bW6t.webp",ws="/classroom-tools/read-along-highlighter/assets/ufli-original-63-two-foxes-3-DFbEAsrw.webp",ks="/classroom-tools/read-along-highlighter/assets/ufli-original-64-will-the-whale-1-C1Tx-Lrg.webp",ys="/classroom-tools/read-along-highlighter/assets/ufli-original-64-will-the-whale-2-B79IErBA.webp",_s="/classroom-tools/read-along-highlighter/assets/ufli-original-64-will-the-whale-3-BC2UDOfV.webp",vs="/classroom-tools/read-along-highlighter/assets/ufli-original-64-will-the-whale-4-B0ge4Ncr.webp",Ts="/classroom-tools/read-along-highlighter/assets/ufli-original-64-will-the-whale-5-DLmMOBog.webp",xs="/classroom-tools/read-along-highlighter/assets/ufli-original-65-we-love-camp-1-Cv9nCUgo.webp",Is="/classroom-tools/read-along-highlighter/assets/ufli-original-65-we-love-camp-2-97X87GO8.webp",Ss="/classroom-tools/read-along-highlighter/assets/ufli-original-65-we-love-camp-3-Cd5Loy1O.webp",Cs="/classroom-tools/read-along-highlighter/assets/ufli-original-66-jo-s-friend-russ-1-DIPtVl8L.webp",Ws="/classroom-tools/read-along-highlighter/assets/ufli-original-66-jo-s-friend-russ-2-GR9kFggQ.webp",Ms="/classroom-tools/read-along-highlighter/assets/ufli-original-67a-mo-and-the-sandbox-1-D_zZKOeL.webp",Bs="/classroom-tools/read-along-highlighter/assets/ufli-original-67a-mo-and-the-sandbox-2-Co_K9eCX.webp",Hs="/classroom-tools/read-along-highlighter/assets/ufli-original-67a-mo-and-the-sandbox-3-Df63_dhR.webp",Ps="/classroom-tools/read-along-highlighter/assets/ufli-original-67a-mo-and-the-sandbox-4-CpDY1haN.webp",As="/classroom-tools/read-along-highlighter/assets/ufli-original-67b-the-rocket-contest-1-DGVbQxm-.webp",Ds="/classroom-tools/read-along-highlighter/assets/ufli-original-67b-the-rocket-contest-2-Da-Vu8W2.webp",Ls="/classroom-tools/read-along-highlighter/assets/ufli-original-67b-the-rocket-contest-3-DteIFKii.webp",js="/classroom-tools/read-along-highlighter/assets/ufli-original-67b-the-rocket-contest-4-Cbu6vKnV.webp",Rs="/classroom-tools/read-along-highlighter/assets/ufli-original-68-music-class-1-BIPWTTSe.webp",Js="/classroom-tools/read-along-highlighter/assets/ufli-original-68-music-class-2-CyBeogkb.webp",Gs="/classroom-tools/read-along-highlighter/assets/ufli-original-68-music-class-3-BkPsYbeO.webp",Ns="/classroom-tools/read-along-highlighter/assets/ufli-original-69-catching-fish-1-Cat2Ip5B.webp",Fs="/classroom-tools/read-along-highlighter/assets/ufli-original-69-catching-fish-2-HLFnsu5i.webp",Es="/classroom-tools/read-along-highlighter/assets/ufli-original-69-catching-fish-3-D80qlLxm.webp",zs="/classroom-tools/read-along-highlighter/assets/ufli-original-69-catching-fish-4-B3BLHW9P.webp",Ks="/classroom-tools/read-along-highlighter/assets/ufli-original-69-catching-fish-5-CeKtDxbY.webp",Ys="/classroom-tools/read-along-highlighter/assets/ufli-original-70-the-lodge-1-Bkt5g4cs.webp",Os="/classroom-tools/read-along-highlighter/assets/ufli-original-70-the-lodge-2-2sgjgTUq.webp",qs="/classroom-tools/read-along-highlighter/assets/ufli-original-70-the-lodge-3-CWpoh40B.webp",Vs="/classroom-tools/read-along-highlighter/assets/ufli-original-71-robin-and-butch-1-CgCb5vnX.webp",Qs="/classroom-tools/read-along-highlighter/assets/ufli-original-71-robin-and-butch-2-B6FjnWDe.webp",Us="/classroom-tools/read-along-highlighter/assets/ufli-original-71-robin-and-butch-3-CN0bN4JT.webp",Zs="/classroom-tools/read-along-highlighter/assets/ufli-original-71-robin-and-butch-4-DD8CSy_L.webp",Xs="/classroom-tools/read-along-highlighter/assets/ufli-original-71-robin-and-butch-5-B0zm2cl2.webp",$s="/classroom-tools/read-along-highlighter/assets/ufli-original-72-the-gold-rush-1-D2Aje2Zp.webp",en="/classroom-tools/read-along-highlighter/assets/ufli-original-72-the-gold-rush-2-BFdAmD-4.webp",tn="/classroom-tools/read-along-highlighter/assets/ufli-original-73-plane-race-1-ChSZPPE9.webp",an="/classroom-tools/read-along-highlighter/assets/ufli-original-73-plane-race-2-c0B61ZqK.webp",sn="/classroom-tools/read-along-highlighter/assets/ufli-original-73-plane-race-3-Cul4gnE0.webp",nn="/classroom-tools/read-along-highlighter/assets/ufli-original-73-plane-race-4-vJitHpy5.webp",on="/classroom-tools/read-along-highlighter/assets/ufli-original-74-lily-s-puppy-1-mn3DWyo1.webp",ln="/classroom-tools/read-along-highlighter/assets/ufli-original-74-lily-s-puppy-2-Bus56QPg.webp",hn="/classroom-tools/read-along-highlighter/assets/ufli-original-74-lily-s-puppy-3-Ceqidg9t.webp",rn="/classroom-tools/read-along-highlighter/assets/ufli-original-74-lily-s-puppy-4-F1JfmClw.webp",dn="/classroom-tools/read-along-highlighter/assets/ufli-original-75-maple-fudge-1-DMMrePih.webp",un="/classroom-tools/read-along-highlighter/assets/ufli-original-75-maple-fudge-2-DxSEaPaW.webp",pn="/classroom-tools/read-along-highlighter/assets/ufli-original-75-maple-fudge-3-BN1qCBJr.webp",cn="/classroom-tools/read-along-highlighter/assets/ufli-original-75-maple-fudge-4-BdqU7hiq.webp",gn="/classroom-tools/read-along-highlighter/assets/ufli-original-75-maple-fudge-5-D0yCyhuQ.webp",fn="/classroom-tools/read-along-highlighter/assets/ufli-original-75-maple-fudge-6-qyoSEA5l.webp",mn="/classroom-tools/read-along-highlighter/assets/ufli-original-76-a-trip-to-the-jungle-1-Cn20dXWd.webp",bn="/classroom-tools/read-along-highlighter/assets/ufli-original-76-a-trip-to-the-jungle-2-DotAidx_.webp",wn="/classroom-tools/read-along-highlighter/assets/ufli-original-76-a-trip-to-the-jungle-3-CYx-S4BF.webp",kn="/classroom-tools/read-along-highlighter/assets/ufli-original-77-the-garden-1-BrHHwL9z.webp",yn="/classroom-tools/read-along-highlighter/assets/ufli-original-77-the-garden-2-BNityrZK.webp",_n="/classroom-tools/read-along-highlighter/assets/ufli-original-77-the-garden-3-FeTIS52S.webp",vn="/classroom-tools/read-along-highlighter/assets/ufli-original-78-marvel-at-the-shore-1-DbSM6OEa.webp",Tn="/classroom-tools/read-along-highlighter/assets/ufli-original-78-marvel-at-the-shore-2-y0bgKREv.webp",xn="/classroom-tools/read-along-highlighter/assets/ufli-original-78-marvel-at-the-shore-3-iwzOXseR.webp",In="/classroom-tools/read-along-highlighter/assets/ufli-original-79-trip-to-the-market-1-CKdp8O9l.webp",Sn="/classroom-tools/read-along-highlighter/assets/ufli-original-79-trip-to-the-market-2-HR00wUZj.webp",Cn="/classroom-tools/read-along-highlighter/assets/ufli-original-79-trip-to-the-market-3-_az0RBSj.webp",Wn="/classroom-tools/read-along-highlighter/assets/ufli-original-79-trip-to-the-market-4-42XSzNQx.webp",Mn="/classroom-tools/read-along-highlighter/assets/ufli-original-80-my-sister-s-fern-1-Z6bhrXz0.webp",Bn="/classroom-tools/read-along-highlighter/assets/ufli-original-80-my-sister-s-fern-2-ZnCxWo8J.webp",Hn="/classroom-tools/read-along-highlighter/assets/ufli-original-80-my-sister-s-fern-3-mEJ3q0fi.webp",Pn="/classroom-tools/read-along-highlighter/assets/ufli-original-81-a-turtle-can-surf-1-CPgg9g24.webp",An="/classroom-tools/read-along-highlighter/assets/ufli-original-81-a-turtle-can-surf-2-BwLMogG7.webp",Dn="/classroom-tools/read-along-highlighter/assets/ufli-original-81-a-turtle-can-surf-3-Cu_cSjti.webp",Ln="/classroom-tools/read-along-highlighter/assets/ufli-original-81-a-turtle-can-surf-4-BTLFctCA.webp",jn="/classroom-tools/read-along-highlighter/assets/ufli-original-82-the-worst-pet-ever-1-C3ZDpGTG.webp",Rn="/classroom-tools/read-along-highlighter/assets/ufli-original-82-the-worst-pet-ever-2-dZQ5aBTM.webp",Jn="/classroom-tools/read-along-highlighter/assets/ufli-original-82-the-worst-pet-ever-3-DbUXDA0v.webp",Gn="/classroom-tools/read-along-highlighter/assets/ufli-original-82-the-worst-pet-ever-4-CugHv-Uz.webp",Nn="/classroom-tools/read-along-highlighter/assets/ufli-original-82-the-worst-pet-ever-5-CplI9kpi.webp",Fn="/classroom-tools/read-along-highlighter/assets/ufli-original-83-fishing-at-the-port-1-B69FEee8.webp",En="/classroom-tools/read-along-highlighter/assets/ufli-original-83-fishing-at-the-port-2-B9L5oztB.webp",zn="/classroom-tools/read-along-highlighter/assets/ufli-original-83-fishing-at-the-port-3-CtM1DFAr.webp",Kn="/classroom-tools/read-along-highlighter/assets/ufli-original-83-fishing-at-the-port-4-CqGONj_h.webp",Yn="/classroom-tools/read-along-highlighter/assets/ufli-original-84-sunday-fun-1-BbfcL0o0.webp",On="/classroom-tools/read-along-highlighter/assets/ufli-original-84-sunday-fun-2-BiKTA_pz.webp",qn="/classroom-tools/read-along-highlighter/assets/ufli-original-84-sunday-fun-3-Cdj4LVps.webp",Vn="/classroom-tools/read-along-highlighter/assets/ufli-original-84-sunday-fun-4-DDy9razw.webp",Qn="/classroom-tools/read-along-highlighter/assets/ufli-original-85-deep-in-the-green-forest-1-DjaJq_9p.webp",Un="/classroom-tools/read-along-highlighter/assets/ufli-original-85-deep-in-the-green-forest-2-CA1HQ9s2.webp",Zn="/classroom-tools/read-along-highlighter/assets/ufli-original-85-deep-in-the-green-forest-3-Y0BwLuLP.webp",Xn="/classroom-tools/read-along-highlighter/assets/ufli-original-85-deep-in-the-green-forest-4-CLb66wu3.webp",$n="/classroom-tools/read-along-highlighter/assets/ufli-original-85-deep-in-the-green-forest-5-CaUl2Myg.webp",eo="/classroom-tools/read-along-highlighter/assets/ufli-original-86-a-trip-to-the-coast-1-BS9_h1mq.webp",to="/classroom-tools/read-along-highlighter/assets/ufli-original-86-a-trip-to-the-coast-2-vBRXHct5.webp",ao="/classroom-tools/read-along-highlighter/assets/ufli-original-86-a-trip-to-the-coast-3-DgIuPHGv.webp",so="/classroom-tools/read-along-highlighter/assets/ufli-original-86-a-trip-to-the-coast-4-CMdUEsZM.webp",no="/classroom-tools/read-along-highlighter/assets/ufli-original-87-the-right-job-1-CZJ46z3c.webp",oo="/classroom-tools/read-along-highlighter/assets/ufli-original-87-the-right-job-2-6Y1Qs6nH.webp",io="/classroom-tools/read-along-highlighter/assets/ufli-original-87-the-right-job-3-DG53-O8H.webp",lo="/classroom-tools/read-along-highlighter/assets/ufli-original-87-the-right-job-4-Dk9LfJe6.webp",ho="/classroom-tools/read-along-highlighter/assets/ufli-original-87-the-right-job-5-CYPj_m0p.webp",ro="/classroom-tools/read-along-highlighter/assets/ufli-original-88-aiden-s-goal-1-DHP40KT4.webp",uo="/classroom-tools/read-along-highlighter/assets/ufli-original-88-aiden-s-goal-2-B8nkEv0T.webp",po="/classroom-tools/read-along-highlighter/assets/ufli-original-88-aiden-s-goal-3-BLcX0NAm.webp",co="/classroom-tools/read-along-highlighter/assets/ufli-original-88-aiden-s-goal-4-FDfYGBkQ.webp",go="/classroom-tools/read-along-highlighter/assets/ufli-original-88-aiden-s-goal-5-BQhnRMZC.webp",fo="/classroom-tools/read-along-highlighter/assets/ufli-original-88-aiden-s-goal-6-B4UtNR4x.webp",mo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-1-raQFr9Yr.webp",bo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-10-BC4IRuJk.webp",wo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-2-CcJD8I-h.webp",ko="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-3-D8rLv82A.webp",yo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-4-giX8XqHC.webp",_o="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-5-9p_yt0vU.webp",vo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-6-mE5xCCn6.webp",To="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-7-BfXBeNbM.webp",xo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-8-CSfRMWyu.webp",Io="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-55-let-s-go-on-a-bike-ride-9-CnbARydr.webp",So="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-56-the-bone-1-GcaCRKoE.webp",Co="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-56-the-bone-2-BQxAysvq.webp",Wo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-56-the-bone-3-lesYlj7n.webp",Mo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-56-the-bone-4-C7oSfH6y.webp",Bo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-56-the-bone-5-8zwlH2mx.webp",Ho="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-56-the-bone-6-UJneod19.webp",Po="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-56-the-bone-7-BitaOC8F.webp",Ao="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-56-the-bone-8-DL0tAvp7.webp",Do="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-bash-with-a-theme-1-9xU-dKKi.webp",Lo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-bash-with-a-theme-2-T-JhUxl7.webp",jo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-bash-with-a-theme-3-B2odoaFb.webp",Ro="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-bash-with-a-theme-4-CfCHoGxS.webp",Jo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-bash-with-a-theme-5-C3C1ernS.webp",Go="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-bash-with-a-theme-6-BULrL-XE.webp",No="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-make-and-take-1-Id2mXFcy.webp",Fo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-make-and-take-2-DkvKJgIJ.webp",Eo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-make-and-take-3-CRd1HXg1.webp",zo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-make-and-take-4-CEW7uiSd.webp",Ko="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-make-and-take-5-C5ZwBS0O.webp",Yo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-make-and-take-6-DrdZaZsa.webp",Oo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-57-make-and-take-7-Dk3iJaPL.webp",qo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-58-dane-the-duke-1-C68FuO91.webp",Vo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-58-dane-the-duke-2-Clq1B5Wj.webp",Qo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-58-dane-the-duke-3-IjA3v1Xq.webp",Uo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-58-dane-the-duke-4-BKP1HZNM.webp",Zo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-58-dane-the-duke-5-DxbSatZ4.webp",Xo="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-my-wife-suze-1-Jm9tZHRs.webp",$o="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-my-wife-suze-2-p6GbEK7f.webp",ei="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-my-wife-suze-3-Df_I2Jay.webp",ti="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-my-wife-suze-4-XfUOsPic.webp",ai="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-shane-and-tate-hike-1-QPxctXfo.webp",si="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-shane-and-tate-hike-2-kBTa4-ri.webp",ni="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-shane-and-tate-hike-3-CYQCaSIE.webp",oi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-shane-and-tate-hike-4-BokBnVJp.webp",ii="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-shane-and-tate-hike-5-BeL9KpWq.webp",li="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-59-shane-and-tate-hike-6-C8qV9VyE.webp",hi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-62-dove-love-1-Bxf0xwfF.webp",ri="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-62-dove-love-2-CFEiYfRu.webp",di="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-62-dove-love-3-DZiY2cBX.webp",ui="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-benches-for-the-shop-1-xOvRIcrh.webp",pi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-benches-for-the-shop-2-fhm_m1b4.webp",ci="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-benches-for-the-shop-3-CJ3gLVZG.webp",gi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-the-boxes-1-BUrCzPoT.webp",fi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-the-boxes-2-BNqYRtRk.webp",mi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-the-boxes-3-Cea6yYrT.webp",bi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-the-boxes-4-BKk1_WhW.webp",wi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-the-boxes-5-DJawS2j6.webp",ki="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-the-boxes-6-DaX6H3Xk.webp",yi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-the-boxes-7-CSIII3Mr.webp",_i="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-63-the-boxes-8-VcSFXSR1.webp",vi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-a-get-well-note-1-C0omwZ1Y.webp",Ti="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-a-get-well-note-2-bDwoH7G3.webp",xi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-a-get-well-note-3-CTMmVuVS.webp",Ii="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-a-get-well-note-4-c9PIMmzO.webp",Si="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-a-get-well-note-5-__oMKGvV.webp",Ci="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-a-get-well-note-6-D8efdRDX.webp",Wi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-a-get-well-note-7-DbyTXp0v.webp",Mi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-brent-s-snacks-1-cXGB-3XK.webp",Bi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-brent-s-snacks-2-PhQlAcP4.webp",Hi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-brent-s-snacks-3-DiyC3k7-.webp",Pi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-brent-s-snacks-4-BiIsrCt5.webp",Ai="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-64-brent-s-snacks-5-DPFD-uys.webp",Di="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-65-packing-for-the-trip-1-DhI6We0X.webp",Li="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-65-packing-for-the-trip-2-7-JSj8LF.webp",ji="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-65-packing-for-the-trip-3-DQnXmbPR.webp",Ri="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-65-packing-for-the-trip-4-BwsojNYq.webp",Ji="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-65-the-best-job-for-me-1-DwhINmUQ.webp",Gi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-65-the-best-job-for-me-2-B2CvVrMp.webp",Ni="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-65-the-best-job-for-me-3-jwz-7CrU.webp",Fi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-camping-in-the-grove-1-DqaUkF2W.webp",Ei="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-camping-in-the-grove-2-CIVs8Orq.webp",zi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-camping-in-the-grove-3-D_JzfKEs.webp",Ki="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-camping-in-the-grove-4-DwfHCmep.webp",Yi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-camping-in-the-grove-5-D2zhTs2M.webp",Oi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-camping-in-the-grove-6-D2t2KKPi.webp",qi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-my-pet-po-1-CxFSsGZJ.webp",Vi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-my-pet-po-2-DjDuWTrQ.webp",Qi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-my-pet-po-3-CTPObZfz.webp",Ui="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-my-pet-po-4-NoSp0YQI.webp",Zi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-my-pet-po-5-BYQaPDTQ.webp",Xi="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-66-my-pet-po-6-DWrL1yfY.webp",$i="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-1-C1DcJ1Jp.webp",el="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-2-BwkC-NoU.webp",tl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-3-4B0lFkgy.webp",al="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-4-uMa4znHm.webp",sl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-5-CM0My5ee.webp",nl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-6-zcgO_4HT.webp",ol="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-7-6WjLivOc.webp",il="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-the-big-game-1-BksJLkGE.webp",ll="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-the-big-game-2-Davg4Xve.webp",hl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-the-big-game-3-CklBTFb3.webp",rl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-the-big-game-4-CLraSDtV.webp",dl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67a-the-big-game-5-BCc6UNYk.webp",ul="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-a-sunset-picnic-1-DvNhsk3K.webp",pl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-a-sunset-picnic-2-BFwT1uWK.webp",cl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-a-sunset-picnic-3-SVVeOarv.webp",gl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-a-sunset-picnic-4-BfiWQGcy.webp",fl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-a-sunset-picnic-5-BXqOvG1O.webp",ml="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-the-game-of-tennis-1-CYieXJ5J.webp",bl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-the-game-of-tennis-2-C5e8mfKf.webp",wl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-the-game-of-tennis-3-BxfgFT-f.webp",kl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-67b-the-game-of-tennis-4-Cnr7ahH8.webp",yl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-fun-moments-with-noel-and-keke-1-BxWJ3T3a.webp",_l="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-fun-moments-with-noel-and-keke-2-BXW0Q1z5.webp",vl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-fun-moments-with-noel-and-keke-3-BhOKKji8.webp",Tl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-fun-moments-with-noel-and-keke-4-ChrAptDw.webp",xl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-fun-moments-with-noel-and-keke-5-58IwC1aG.webp",Il="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-fun-moments-with-noel-and-keke-6-DK-hvcqV.webp",Sl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-fun-moments-with-noel-and-keke-7-Daq9TGt9.webp",Cl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-the-pumpkin-place-1-C33TaBDu.webp",Wl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-the-pumpkin-place-2-DYUT4CB9.webp",Ml="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-the-pumpkin-place-3-BsVQeslv.webp",Bl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-the-pumpkin-place-4-B9XswXsH.webp",Hl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-the-pumpkin-place-5-CfkR3qon.webp",Pl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-the-pumpkin-place-6-oqVJucQB.webp",Al="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-68-the-pumpkin-place-7-CJJgwVaV.webp",Dl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-72-hide-and-find-1-Kvu0QiiE.webp",Ll="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-72-hide-and-find-2-DXbWt6fe.webp",jl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-72-hide-and-find-3-RYb176gI.webp",Rl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-72-hide-and-find-4-pNhKuzzy.webp",Jl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-72-hide-and-find-5-srBOk0Ee.webp",Gl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-72-hide-and-find-6-DGNdkgVG.webp",Nl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-72-hide-and-find-7-BRtbh3qR.webp",Fl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-76-henry-and-the-sock-1-Da-JCB0b.webp",El="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-76-henry-and-the-sock-2-VVlvo6AH.webp",zl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-76-henry-and-the-sock-3-BF_SaWQC.webp",Kl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-76-henry-and-the-sock-4-C4mY8Ohg.webp",Yl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-82-the-nurse-workshop-1-DTV3OoKH.webp",Ol="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-82-the-nurse-workshop-2-5eJLzdaj.webp",ql="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-82-the-nurse-workshop-3-C4J9hK2j.webp",Vl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-82-the-nurse-workshop-4-fZF-hbQD.webp",Ql="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-82-the-nurse-workshop-5-BVo8Ds5t.webp",Ul="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-82-the-nurse-workshop-6-CXnyyl-Y.webp",Zl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-83-backyard-garden-1-mVaxGFIz.webp",Xl="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-83-backyard-garden-2-BTHP7h1X.webp",$l="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-83-backyard-garden-3-Cc46gws6.webp",eh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-83-backyard-garden-4-j-lArlMF.webp",th="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-84-playing-at-the-arcade-1-W1Wv-I9a.webp",ah="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-84-playing-at-the-arcade-2-69B6h-oa.webp",sh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-84-playing-at-the-arcade-3-mA5lvZei.webp",nh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-84-playing-at-the-arcade-4-CJen5EbA.webp",oh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-84-playing-at-the-arcade-5-C06Y-pH0.webp",ih="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-84-playing-at-the-arcade-6-DL_U-AKg.webp",lh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-84-playing-at-the-arcade-7-DpsuNoXG.webp",hh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-84-playing-at-the-arcade-8-r-d27_6Z.webp",rh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-85-jay-s-jeep-1-B-7xS6J5.webp",dh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-85-jay-s-jeep-2-B9u2DF1m.webp",uh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-85-jay-s-jeep-3-9fv38Xwo.webp",ph="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-85-jay-s-jeep-4-qqYOEwt1.webp",ch="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-85-jay-s-jeep-5-DsC7R5Jn.webp",gh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-85-jay-s-jeep-6-E5fKykDW.webp",fh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-85-jay-s-jeep-7-C_cnm0M-.webp",mh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-85-jay-s-jeep-8-D5ptA6kH.webp",bh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-86-the-snowy-coast-1-BGQrssZJ.webp",wh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-86-the-snowy-coast-2-C8Co9ymN.webp",kh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-86-the-snowy-coast-3-DiUFpa32.webp",yh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-86-the-snowy-coast-4-KVI6mjNq.webp",_h="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-86-the-snowy-coast-5-xnRwdm_m.webp",vh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-86-the-snowy-coast-6-BZ1eP3DH.webp",Th="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-86-the-snowy-coast-7-_0hBzFwd.webp",xh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-86-the-snowy-coast-8-DaXldAuq.webp",Ih="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-87-night-light-1-OGbEwSuW.webp",Sh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-87-night-light-2-Od5714xb.webp",Ch="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-87-night-light-3-C9Tf-9Yq.webp",Wh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-87-night-light-4-DGtSRUZ4.webp",Mh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-87-night-light-5-lvRskSky.webp",Bh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-87-night-light-6-BIDwz9pm.webp",Hh="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-87-night-light-7-ULiJWxZz.webp",Ph="/classroom-tools/read-along-highlighter/assets/ufli-supplemental-87-night-light-8-i_qnz2pV.webp",Bt=[{id:"8",title:"I Sit, I Tap",text:`I Sit, I Tap

I sit. I tap.
I sit and I tap.
I tap and I sit.
Pim and I sit.
Pim and I tap.`},{id:"9",title:"The Pin in the Map",text:`The Pin in the Map

A map. I tap the map.
A tin. A pin is in the tin.
I tap the pin. I tap it in.
The pin is in the map.`},{id:"10",title:"The Pit",text:`The Pit

A pit. Min is in the pit.
Nat is in the pit.
Min and Nat fit.
Min and Nat sit in the pit.
Sap is in the pit.
Min and Nat sat in sap!`},{id:"11",title:"Sam and Pam",text:`Sam and Pam

Sam is tan. Pam is tan.
Pam is as tan as Sam.
Sam and Pam sat on the mat.
Sam and Pam tap the mat.
Sam and Pam tap and tap and tap.
Sam and Pam nap.`},{id:"12",title:"Tom and the Fan",text:`Tom and the Fan

Tom is a man.
Tom is not a fan.
A fan is not a man.
Tom is on the mat.
The fan is on the mat.
Tom and the fan fit on the mat.`},{id:"13",title:"Sid and Dad",text:`Sid and Dad

Dad is sad. Dad did not fit in the pit.
Sid is not sad. Sid can fit in the pit.
Dad is mad. Dad did not sit in the pit.
Sid is not mad. Sid can sit in the pit.`},{id:"14",title:"The Cat Can",text:`The Cat Can

Can Cam fit on the cot?
Cam can not fit on the cot.
Can the cat fit on the cot?
The cat can fit on the cot.
The cat can nap on the cot.
Cam can not nap on the cot.
Cam can nap on the mat.`},{id:"15",title:"The Pup",text:`The Pup

The pup is up! The pup is on us. It’s fun.
Mom said the pup can sit on the mat in the sun.
The pup did not sit on the mat.
The pup is in the mud!`},{id:"16",title:"Gus the Dog",text:`Gus the Dog

Gus is a dog. Gus the dog is fun.
Gus the dog can dig. Gus can dig in a pit.
Gus dug and dug and dug.
Gus dug in the mud!
“Gus! Do not dig in the mud!” said Mom.`},{id:"17",title:"A Bug on the Bus",text:`A Bug on the Bus

Sib got on the bus. Bob, Gab, and Bim got on the bus.
A big bad bug got on the bus.
“I can not sit on the bus,” said Sib.
Sib got up. Bob got up. Gab got up, and Bim got up.
But the big bad bug did not.`},{id:"18",title:"Ten on the Bed",text:`Ten on the Bed

Mom and Dad get a big bed.
Ben and Ted get on the big bed.
Gab and Dot get on the big bed.
Tam the cat and Gus the dog get on the big bed.
Ned and Ed get on the big bed.
Mom and Dad get on the big bed.
Ten fit on the big bed!`},{id:"19",title:"I See",text:`I See

I see a pig. The pig is in its pen.
I see a cat. The cat is on the bed.
I see a dog. The dog is in its den.
I see a bug. The bug is on a bat!`},{id:"20",title:"Pet Cats",text:`Pet Cats

Tam and Meg got cats.
“The cats can fit on the bed,” said Tam.
“The cats can sit on top of the cot,” said Meg.
Tam pets the cats. Meg pets the cats.
The cats nap.`},{id:"21",title:"Cubs in the Den",text:`Cubs in the Den

Mom sees the cubs.
Mom and the cubs get in the den. The den is big.
Mom sits in the den.
The cubs see bugs and bats in the den.
The cubs get the bugs. The cubs do not get the bats.
Mom and the cubs nap in the den.`},{id:"22",title:"Kip is the Best Pup",text:`Kip is the Best Pup

Kip is the best pup. Kip sits. Kip skips.
Kip runs in the sun. Kip runs fast to get a disk.
But Kip did not see the mud.
“Stop, Kip!” Dad said.
But Kip can not stop. Kip skids into the mud.
Dad gets Kip in the tub.`},{id:"23",title:"The Big Hut",text:`The Big Hut

The hen sits in the big hut.
The hog sees the hut. The hog asks the hen if he can sit in the hut.
The hog and the hen sit in the hut.
The dog sees the hut. The dog asks the hen if he can sit in the hut.
The dog, the hog, and the hen sit in the big hut.`},{id:"24",title:"The Red Cat and the Rat",text:`The Red Cat and the Rat

The red cat sees a rat. The rat runs.
The red cat runs to get the rat.
The rat is fast. The red cat is not as fast.
The rat runs to a raft. The rat got on the raft.
The red cat did not fit on the raft.
The rat got rid of the red cat.`},{id:"25",title:"The Drums",text:`The Drums

Greg and Brent get drums.
Greg’s drum is big and red.
Greg taps the drum. The drum is fun.
Greg trips and drops his drum. BAM!
The drum is bent. Greg is sad.
“Do not fret, Greg,” said Brent.
Brent grabs his drum and hands it to Greg.
Greg grins at Brent. Greg and Brent tap Brent’s drum.`},{id:"26",title:"Lost in the Lab",text:`Lost in the Lab

Gil is in a big lab. Gil got lost in the big lab.
The lamp in the lab is not on. Gil can not see.
“Help!” said Gil.
Mel gets to the lab. Mel can help.
Mel taps the lamp. The lamp is on.
Gil can see at last! Mel hands Gil his books.
Gil left the lab.`},{id:"27",title:"Slugs on a Plant",text:`Slugs on a Plant

Glen and Al are slugs. Glen and Al are pals.
Al can not run. Glen can not trot.
Glen and Al are not fast.
Al is glum. “Slugs can not do a lot,” Al said.
“Slugs can rest!” Glen said.
Glen and Al plop on top of a plant.
Slugs are the best at rest.
Al is glad. Glen and Al nap on the plant.`},{id:"28",title:"A Hog in the Mud",text:`A Hog in the Mud

Wes is a hog. A hog is a big pig.
The sun is up. Wes’ skin is hot.
He rolls in the mud in his pen.
Wes is wet. The mud drip, drip, drips from his skin.
“Ahh!” said Wes. He is glad he gets to sit in the mud.`},{id:"29",title:"The Jet",text:`The Jet

Jim is in a jet. The jet is fast.
His job is to jump from the jet.
He sees a pond he can jump in.
Jim jumps from the jet.
He lands in the pond and gets wet.
Jim swims in the pond and looks up at the jet.`},{id:"30",title:"Yams! Yum!",text:`Yams! Yum!

A yak looks at a plant. It’s a yam plant.
The yak digs to get a yam from the plant.
The yak stomps on the yam to cut it into bits.
A dog sees the plant. The dog digs to get a yam from the plant.
The dog can not stomp on the yam.
The yak helps the dog.
“Yum,” said the yak, “yams are the best!”
“Yes,” said the dog, “yum, yum, yum!”`},{id:"31",title:"The Box",text:`The Box

Pax got a big red box from his dad.
“Look at this box!” Pax said to Rex. “Let’s jump in it.”
Pax jumps in the big red box. Rex is next.
“Can you help me, Pax?” said Rex.
“Yes! I can help you,” said Pax.
Pax helps Rex get in the box.
Pax and Rex jump in the box.
“The box is fun!” said Pax and Rex.`},{id:"32",title:"Do Not Quit!",text:`Do Not Quit!

Quint is next to run. He is on a quest to win.
He can not quit. “You can not quit,” said his mom.
“You can do it,” said his dad.
Quint runs fast. He can see the end.
“You can do it,” said his dad.
Quint gets to the end and wins.
“Yes! I went fast! I did the best!” said Quint.`},{id:"33",title:"What is a Vet?",text:`What is a Vet?

What can vets do? Vets help pets.
Can a vet help a dog? Yes, a vet can help a dog.
Can a vet help a cat? Yes, a vet can help lots of pets.
Can a vet help kids? No, a vet can not help kids.
Vets just help pets. Vets have a fun job.`},{id:"34",title:"Zip the Tent",text:`Zip the Tent

Jaz and Zed went on a trip in a tent.
Jaz sets up the tent. Zed helps.
“Look at the pond,” said Jaz. “Let’s swim!”
Jaz and Zed jump in the pond to swim.
Jaz and Zed see lots of bugs.
“You have to zip up the tent,” said Jaz.
“If you zip it, the bugs do not get in.”
Zed runs to the tent to zip it up. The bugs do not get in.`},{id:"35a",title:"Bag of Hats and Caps",text:`Bag of Hats and Caps

Jax has a big bag.
The bag has hats and caps in it.
Six hats and ten caps fit in the bag.
“Can I have a hat?” asks Gab.
“Yes, you can have a hat,” said Jax.
“Can I have a cap?” asks Kat.
“Yes, you can have a cap,” said Jax.
Gab and Kat are glad to have the hat and cap.`},{id:"35b",title:"Let’s Plan a Trip",text:`Let’s Plan a Trip

Sam plans a trip to camp.
Sam asks Dan to plan the trip with him.
Dan said, “Yes! Let’s plan a trip! What do we have to do?”
“We have to get the van and the tents,” said Sam.
“I can get the van if you can get the tents,” said Dan.
Dan gets the van. Sam gets the tents.
The men are glad to be on a trip to camp.`},{id:"35c",title:"Vlad the Crab",text:`Vlad the Crab

Vlad is a crab. Vlad the crab ran on the sand.
A crab trap was in the sand.
Vlad did not see the trap. Vlad ran into the trap.
“Help!” said Vlad.
Dax the crab sees Vlad. “I can help you!” said Dax.
Dax acts fast. He grabs Vlad.
Dax and Vlad ran from the trap. The crabs are glad.`},{id:"36a",title:"Gil and His Pig",text:`Gil and His Pig

Gil has a big pig. His pig is in its big pen.
A mud pit is in the pen.
The pig can swim in the mud pit.
The pig can dig in the mud pit.
The pig has a lot of fun in the mud pit.
Gil grins at his pig. The pig grins at Gil.`},{id:"36b",title:"Trip to the Pond",text:`Trip to the Pond

Tim and his six dogs are on a trip to the pond.
The dogs do flips in the mud and spin in the sand.
Next, Tim and his six dogs jump in the pond for a swim.
Tim said, “I see a disk.”
The dogs swim to get the disk.
Tim and his dogs are wet. Drip! Drip! Drip!
“The trip to the pond was fun,” said Tim.
“Yip, Yip,” said the six dogs.`},{id:"37a",title:"It’s Hot!",text:`It’s Hot!

Mom and Dad went for a jog.
Mom and Dad got hot.
Is the fan on? The fan is not on.
The fan is in the box.
Mom set the fan on top of the box.
Dad taps the fan on.
The fan is on. It’s not hot!`},{id:"37b",title:"Lost",text:`Lost

Dom is lost. He went to look at a frog and lost his mom.
He can not spot his mom.
Is Mom at the camp? No. Mom is not at the camp.
Is Mom in the sandbox? No. Mom is not in the sandbox.
Dom stops at the pond. He can see his mom!
He runs to his mom.
Dom and his mom look at frogs in the pond.`},{id:"38a",title:"The Big Box",text:`The Big Box

Nils, Jon, and Mag got a big box.
What is in the box?
Nils looks in the box.
Nils sees a hat in the box.
Jon looks in the box.
Jon sees a map in the box.
Mag looks in the box.
Mag sees a book in the box.
Next, the kids see pots and pans and bats in the box.
A lot is in this box!`},{id:"38b",title:"Brad Quits",text:`Brad Quits

Fran and Brad are in a band.
“I quit,” said Brad.
Brad grabs his bag. He slams it into the van.
Fran can see Brad is mad.
Fran and Brad get in the van.
“You are mad,” said Fran.
Brad hits his bag. “Yes! I am mad,” said Brad.
Fran grabs his hand. “Let’s rest a bit.”
Brad grins. “Yes. Let’s rest.”
Brad and Fran rest a bit.
“I am not mad,” said Brad, “I do not quit.”
“I am glad,” said Fran.`},{id:"39a",title:"Cub and Pup",text:`Cub and Pup

Cub and Pup are buds.
Cub and Pup have lots of fun.
Cub runs in the sun.
Pup digs in the mud.
Cub and Pup are hot and wet.
The fun must stop.
Cub and Pup must get in the tub.
The buds have fun in the suds.
The fun did not stop!`},{id:"39b",title:"Gus the Pup",text:`Gus the Pup

Gus the pup was in the mud.
He dug in the mud and got a bug.
Gus ran to the rug with his bug.
Mom sees Gus on the rug.
“No Gus! No bugs on the rug!”
Mom jumps up to stop Gus, but he is fast.
Gus runs to the mud.
Mom grabs Gus and dumps him in the tub.
Mom scrubs Gus. Gus looks glum.
Mom pets Gus. Gus is not glum.`},{id:"40a",title:"The Pet Hen",text:`The Pet Hen

Dex has a pet hen.
The hen is big and red.
Dex let his hen run.
But the hen ran into a pig pen.
The hen has a big welt.
Dex must tend to his red hen.
He gets the hen in its bed.
“You must rest,” Dex said.`},{id:"40b",title:"Fred and the Tent",text:`Fred and the Tent

Fred is at camp.
He must set up his tent.
Oh no! The tent has a rip in it.
Fred must mend the tent.
What can help Fred mend the tent?
A kit can help him mend the tent.
Fred mends and tests the tent. It is set up!`},{id:"41a",title:"The Fox and the Red Hen",text:`The Fox and the Red Hen

The fox can not get up.
He is in a pit.
The red hen looks at the fox.
“Oh no! You are in the pit.”
“Yes, I am in the pit. Can you help me?” asks the fox.
“Yes, I can help, but do not jump on me!” said the red hen.
The red hen helps the fox.
The fox did not jump on the red hen.
The red hen and the fox are glad the fox is not in the pit.`},{id:"41b",title:"The Frog and the Slug",text:`The Frog and the Slug

Glen is a frog with black spots.
Glen is in the pond. The pond has pads.
Glen can jump from pad to pad.
He can flip and flop on the pads in the pond.
Glen sees a slug in the pond. The slug is on a pad.
“Do you have legs to jump?” Glen asks the slug.
“I do not have legs. I can not jump,” said the slug.
Glen lets the slug get on his back.
Look! Glen and the slug can jump from pad to pad!`},{id:"41c",title:"A Craft for Mom",text:`A Craft for Mom

Brent and Clint must get Mom a gift.
The kids went to Gram’s Craft Stand.
Brent helps Clint cut ten red dots.
Next, Clint helps Brent stamp six red spots.
The gift Brent and Clint craft is a crest.
The kids set the crest in a box.
The crest Brent and Clint craft is grand.
“Yes!” said Mom, “This is the best gift. You are the best kids.”`},{id:"42",title:"Buzz Sells Milk",text:`Buzz Sells Milk

Buzz has a fun job.
His job is to sell jugs of milk at the mill.
Buzz runs up a tall grass hill to get the milk.
He huffs and puffs at the top of the hill.
Buzz fills six glass jugs with milk.
Not a drop spills.
Next, Buzz runs the milk jugs to the mill.
Buzz sees Tiff, Will, and Russ at the mill.
“Do you want milk?” asks Buzz.
“Yes!” yell the pals.
The pals get the jugs. The boss gets the bill.
Buzz did a swell job.`},{id:"43",title:"Let’s Golf",text:`Let’s Golf

Ross and his mom went to the mall.
Ross got golf clubs and golf balls.
The golf balls are small.
The man from the mall said Ross can hit the balls in the hall.
Ross taps the ball with the club.
The ball rolls up the hall and hits the tall wall.
“Look at me!” Ross calls to Mom from the hall.
He did not want to stop but Mom said he had to go.
It was fun to hit golf balls in the mall!`},{id:"44",title:"The Mud Track",text:`The Mud Track

Mack and Rick are at the mud track.
The pals see lots of trucks.
The big truck gets stuck in the mud.
The small truck goes fast on the track.
Mack and Rick clap.
Mack goes to the snack stand to grab chips.
At the snack stand, he sees his pals, Beck and Nick.
Rick sees the pack at the snack stand and yells, “Get back, quick!”
The pals run back to the track.
A truck ran into a stack of bricks!
The pack yells and jumps.
“The mud track is the best,” says Mack.`},{id:"45",title:"The Ship",text:`The Ship

Look at the ship. Trish and Josh jump on the ship deck.
Trish has a net to get fish.
Josh has a bag to get shells.
Trish jumps off the ship with the net. She swims to get fish.
Josh jumps off the ship with his bag. He swims to get shells.
Trish and Josh get back on the ship.
“Look at the fish in my net,” said Trish.
“Look at the shells in my bag,” said Josh.
We had fun on the ship.`},{id:"46",title:"This and That",text:`This and That

Jack and Finn want to go to the pond.
Finn picks this red hat.
Jack picks that pink hat.
Finn picks this big backpack.
Jack picks that small backpack.
Finn and Jack walk to Liz.
Liz will go with them to the pond.
Finn, Jack, and Liz jump off the rocks and splash in the pond.
Finn, Jack, and Liz had a ball at the pond.`},{id:"47",title:"Thump! Thump! Thud!",text:`Thump! Thump! Thud!

Thad and Cath go on a jog at camp.
They have six paths to pick from.
They pick the fifth path.
Thump! Thump! Thud!
“What was that?” asks Cath.
Thad looks and sees a big rock on the path.
“This rock fell from that hill. That was the thud,” says Thad.
“Both of us were in luck that we did not get hit!” says Cath.
“Let’s go on the sixth path back to camp,” says Thad.
Thad and Cath jog back to camp.
At camp they grab a wet cloth to wash off.
“That was a fun jog,” said Thad.`},{id:"48",title:"Chips and Dip",text:`Chips and Dip

Chuck and Rich are at lunch.
Chuck has chips in his lunchbox but no dip.
Rich has dip in his lunchbox but no chips.
Chuck looks at Rich. Rich looks at Chuck.
What can they do?
Chuck dumps his chips on a dish.
“Rich, do you want chips?” Chuck asks.
“Yes I do!” said Rich.
Rich slid his dip next to the dish.
“Chuck, do you want dip?” Rich asks.
“Yes I do!” said Chuck.
They chill and chat and munch on chips and dip.
Yum! Yum! Yum!`},{id:"49",title:"Snacks for the Pets",text:`Snacks for the Pets

Beth has a lot of pets. She has ten small chicks and six big sloths.
She grabs a big bag of snacks and drags it to the pet pens.
The ten small chicks run to Beth.
“Do you chicks want a snack?” Beth asks.
“Cluck, cluck, cluck,” go the chicks.
The chicks peck at their snacks.
Beth looks up in the tree at the sloths.
“Do you sloths want a snack?”
The sloths nod.
Beth hands the sloths their dish of snacks.
Munch, munch, munch go the sloths.
Beth grabs the last snack in the bag.
“I will have this snack,” Beth says.
Beth sits on the grass and snacks with the pets.`},{id:"50",title:"On a Whim",text:`On a Whim

Phil and Whit went on a walk.
On a whim, they went to see Steph.
She could whip them up a snack.
She was a whiz with a whisk.
“Which snack do you want to munch on?” said Steph.
Whit would want a big snack, but Phil would want a small snack.
“Let me have a whack at this dish,” said Steph.
She whips up a dish to munch on.
Phil and Whit got a whiff of the dish.
“Yum!” said Whit.
The pals were glad they went to see Steph on a whim!`},{id:"51",title:"King and Ash Sing",text:`King and Ash Sing

King and Ash are best pals.
To have fun, King and Ash sing songs.
King brings Ash a book of songs.
“Which song should we sing?” asks King.
“Let’s pick a quick song and then a long song,” said Ash.
King and Ash sing their songs.
King’s mom just got back from the shop.
“Will you sing me a song?” she asks.
“Yes!” yell Ash and King.
They grab the book of songs.
“We have to pick the best song for your mom,” said Ash.
King looks in the book. He sees the best song.
“This is it,” he says.
King and Ash sing.
King’s mom claps and says,
“I am so glad you sang that song.”`},{id:"52",title:"Stink in the Bank",text:`Stink in the Bank

Hank has a job at the bank.
When Hank gets to the bank, he sniffs a bad smell.
“What is that smell?” Hank thinks.
“Is it a skunk?”
He sniffs his desk. “No, it’s not my desk.”
He checks the fish tank. “No, this is not what stinks.”
He walks to the back of the bank.
When he gets to the back, he sees the small trash bin.
“Oh no!” Hank yells, “I left all the trash in the bin.”
Hank sniffs the trash. “Yuck!” he yells,
“that’s what stinks!”
Hank brings the trash to the big bin and slams the lid shut.
Hank is glad he got rid of the stink.`},{id:"53",title:"The Ship Dock",text:`The Ship Dock

Quin goes to the dock with Jax.
They sit on the dock and look at the ships.
Jax looks up and sees a big clock.
“What is that clock for?” he asks.
Quin says, “There is a bell in the clock.
When the bell rings, the ships can go to the dock.”
Quin and Jax look for ships that could go to the dock.
“I think that tall black ship will go to the dock,” said Quin.
“I think this big pink ship will go to the dock,” said Jax.
The bell rings. Ding dong. Ding dong.
Which ship will go to the dock?
The tall black ship goes past the dock.
The big pink ship goes past the dock.
“Look!” said Quin. Jax sees a small red ship.
The small red ship stops at the dock.
“We should have said the red ship!”`},{id:"54",title:"Cave in the Maze",text:`Cave in the Maze

Dale and Jade went into a maze to win a game.
The maze was long and full of snakes.
Dale said to Jade, “I can not go on.”
“Yes, you can. You are brave!” said Jade.
Dale and Jade walk and walk.
At last, they made a left and got to the end of the maze.
Then they see six small caves.
“Let’s go into the last cave,” said Jade.
In the back of the cave, they see a gate!
The gate is shut. How will they pass?
Dale shakes the gate. Jade kicks the gate.
The gate is still shut.
“Look!” yells Jade, “the gate has a lock.”
Dale twists the lock. Pop!
The gate swings in.
Dale and Jade win the game!`},{id:"55",title:"Kites for Sale",text:`Kites for Sale

Mike can ride his bike quite well.
Mike likes to ride his bike to sell kites.
Mike takes nine kites and a bit of twine.
He strings the kites to his bike with the twine.
As he rides, the kites go up, up, up.
You can see the kites for miles.
Mike stops by a red gate and lets the kites wave.
“Kites for sale!” he yells.
Kids run to his bike.
Mike sells his kites for a dime.
“Thank you, Mike!” yell the kids as they take their kites.`},{id:"56",title:"The Drive Home",text:`The Drive Home

Hope and Dad went to the lake for a swim.
They swam and swam.
“It’s time to go home, Hope,” Dad yelled.
As Dad drove home, Hope could see smoke!
“Dad there is smoke!” yells Hope.
“It is next to the phone shop.”
They drove fast to the phone shop.
When they got to the front of the shop, they froze.
The shop was on fire!
Dad calls 911.
“Yes, send the fire trucks!” Dad tells the man on the line.
While Dad is on the phone, Hope sees a man run out of the shop.
He is safe. The fire trucks came just in time to get rid of the flames.
Hope and Dad save the shop!`},{id:"57",title:"Five Mile Hike",text:`Five Mile Hike

Chan rides his skates to the lake.
When Chan gets to the lake, he looks for his pal Eve.
He sees Eve on the black dock.
“Want to hike?” asks Eve.
“Yep!” Chan says.
“OK. Grab these snacks for us to have on the hike,” says Eve.
Eve and Chan hike for a long time.
“This is a long hike!” says Chan.
“Yes. It is five miles,” says Eve.
Eve and Chan talk as they walk.
Eve tells Chan when they are close to the top.
“Here we are! The top of the hill!” Eve yells.
Eve and Chan can see for miles.
“Thank you for this grand hike,” says Chan with a wide smile.`},{id:"58",title:"June’s Flute",text:`June’s Flute

June has a flute.
June likes to use the flute to make tunes.
There is one tune June likes best.
She likes the song Sand Dunes.
June has a pal, Luke.
Luke has no flute, but Luke likes to sing.
Once, June and Luke made tunes at lunch for their pals.
The last song they did was Sand Dunes.
June was on the flute and Luke sang.
They did a fine job!`},{id:"59",title:"A Cake for Tess",text:`A Cake for Tess

Niles and Blake want to bake a cake for Tess.
Tess is their big sis.
She will be a bride, so they want to bake a white cake.
Niles and Blake mix the cake while Dad gets one pan.
The mix goes, Drip! Drip! into the pan.
They ask Dad for help with the stove.
The cake bakes for a long time.
Next the cake goes on a glass plate.
“The cake looks so cute. I want to take a bite!” says Niles.
“We can not take a bite. This cake is for Tess!” says Blake.`},{id:"60",title:"The Mice Can Race",text:`The Mice Can Race

“What is the price for the box of white mice?” Grace asks.
The man at the pet shop tells Grace they cost five bucks.
“I have five bucks! I would like to take these mice,” says Grace.
The man hands the box of mice to Grace.
Grace takes the mice home.
Grace makes a track for the white mice. She wants them to race.
Grace will place the mice on the track.
When Grace says “GO!” the mice race.
They run the track twice.
“These mice are so fast!” says Grace.`},{id:"61",title:"Pete’s Pet Snake",text:`Pete’s Pet Snake

Pete got a pet snake. Pete gave the snake a name.
“You are Steve,” Pete said to the snake.
Steve has a huge glass cage.
Pete has to lock the cage, so Steve is safe.
Steve likes his cage. He can hide next to the rocks.
He can rest in the sunshine or the shade.
At his age, Steve’s skin sheds and his scales change.
This looks a bit strange, but Pete likes Steve all the same.`},{id:"62",title:"June’s Bike Shop",text:`June’s Bike Shop

June sells bikes.
She will give you such a nice price you will not think twice.
Steve and Grace come to June’s shop to get bikes.
“I love this red one, it looks fast,” said Steve.
“I love this blue one, it looks fun,” said Grace.
“Can you give us a good price?” asks Grace.
“Done and done,” said June.
Steve and Grace smile and ride off with their bikes.`},{id:"63",title:"Two Foxes",text:`Two Foxes

Alex lives in a home close to the lake.
Two foxes live in a den next to him.
Alex likes to see the foxes in the bushes by their den.
Alex is nice to the foxes.
When Alex goes for walks, he brings boxes of snacks for the foxes.
Alex loves when the foxes munch on the snacks.
The foxes like Alex so much, they give him kisses.
Alex wishes he could see the foxes all the time.
But they like to spend lots of time in their den.`},{id:"64",title:"Will the Whale",text:`Will the Whale

Once upon a time there was a whale named Will.
Will lived with many whales in a pod.
Will loved his pod.
The pod splashed and jumped in the waves.
The pod drifted from place to place.
One time, Will and his pod of whales ended up in a cove.
The cove was filled with fish and shrimp.
The fish swam in the waves.
The shrimp drifted with the tide.
Will and his pod of whales flicked their fins to splash the fish.
The fish flicked their fins back at the whales.
The whales and the fish did not splash any of the shrimp.
And the shrimp did not splash any of the whales or the fish.
The whales and the fish had fun while the shrimp just drifted.`},{id:"65",title:"We Love Camp",text:`We Love Camp

Going to camp is so much fun.
We all get to spend time doing things we love.
Chance is fishing at the pond.
Ming and Beth are boxing in the ring.
Sage is resting in the tent.
Jace and Tess are acting on the stage.
Len is looking for bugs in the grass.
We will be sad when camp ends.
We love spending time at camp!`},{id:"66",title:"Jo’s Friend Russ",text:`Jo’s Friend Russ

Jo has a best friend named Russ.
Russ and Jo go on bike rides in the fall.
In the spring, they swim in the lake.
At the lake, Jo brings snacks and Russ brings drinks.
They also love acting, singing, and telling jokes.
Russ likes spending time with Jo and Jo likes spending time with Russ.
Russ and Jo will be friends for a long time.`},{id:"67a",title:"Mo and the Sandbox",text:`Mo and the Sandbox

Mo was at home with his grandmom.
Mo sat in his sandbox while grandmom swept the tile.
When grandmom was done with the tile she yelled to Mo, “bath time!”
Mo did not want to take a bath. He still wanted to sit in his sandbox.
“Mo, you must get in the bathtub because you are full of sand,” said grandmom.
“OK, fine,” said Mo. He picked up his stuff from the sandbox and got in the bathtub.
When Mo was done with his bath he sat with grandmom.
“Can I tell you something, grandmom? The bath was not so bad.
It got rid of all the sand just like you said.”
Grandmom gave Mo a big hug and a kiss.`},{id:"67b",title:"The Rocket Contest",text:`The Rocket Contest

Denzel and Edwin dash to the rocket contest.
The man at the gate says “Get your tickets, get your tickets!
You do not want to miss the big rocket contest.
Which rocket will be the fastest and win the prize basket?”
Denzel and Edwin get to the contest just in time.
They grab their blankets and look for a nice spot to sit.
They are all set to see the rockets go!
They see the blue rocket take off, then red, then pink, then white.
They go up, up, up, so fast.
Which is the fastest? The blue rocket wins!`},{id:"68",title:"Music Class",text:`Music Class

Music class is the best because we get to sing.
It is no secret that I love to sing.
If you sing well, you get to have a solo.
When I have a solo in music class, I pretend I am on a huge stage.
It is silent for a moment, then I begin.
I sing and sing like time is frozen.
At the end, my friends clap for me.
That is a nice bonus.`},{id:"69",title:"Catching Fish",text:`Catching Fish

Kate and Mitch wanted to do something fun.
Kate hatched a thrilling plan. She snatched a bucket and some poles from the hutch.
“Let’s go!” Kate yelled. Kate and Mitch went to the lake beyond the ditch.
“Let’s catch some fish,” Kate calls out.
Mitch catches a fish! They pitch it in the bucket.
“Nice catch! Let’s get this fish back home,” said Kate.
At home, Kate and Mitch toss the fish into their pond.
“This fish can be our pet!” said Kate.`},{id:"70",title:"The Lodge",text:`The Lodge

Calvin has a lodge at the edge of the glen.
The lodge has a fridge and a TV.
To get to the lodge, you must go on a bridge then pass the ridge by the lake.
You can see many animals move from place to place by the lake.
Calvin loves the lodge. He pledges he will not move from it because his children come to visit him there.
Calvin and his children have lots of fun at the lodge.
They make music and sing songs by the fire.
Sometimes they even jump into the lake and swim with the animals.
The lodge is a hidden gem.`},{id:"71",title:"Robin and Butch",text:`Robin and Butch

Robin is walking Butch the bulldog.
They walk to a patch of grass beside a big ditch.
Robin tosses a stick and Butch dashes to fetch it.
The stick lands on the edge of the ditch.
“Oh no! That is a bad place for the stick to land,” thinks Robin.
“Stop Butch!” she yells. Butch stops and does not budge.
Robin walks up to the edge and grabs the stick.
“Good job Butch! I got your stick. Do you want it back?”
Robin tosses the stick and Butch jumps to catch it.`},{id:"72",title:"The Gold Rush",text:`The Gold Rush

Long ago, bold men and women drove west to find gold.
They left their old lives behind in hopes of being rich.
These were wild times. Mines exploded with gold that could be sold for lots of cash.
Some folks got rich, but most did not find any gold.
The men and women who did not find gold went back to their old homes.
There they told the tale of their tragic time in the Wild West gold rush.`},{id:"73",title:"Plane Race",text:`Plane Race

Tyrell and Franklin love planes. They love to see them fly in the sky.
Once, Tyrell and Franklin went to see four planes race.
There was a red plane, a white plane, a pink plane, and a black plane.
“I bet the red plane will win!” said Tyrell.
“I think the white one will win!” said Franklin.
Tyrell and Franklin spy the planes as they fly by in the sky.
In the end, the black plane made it to the finish line.
“Oh well! The red and white planes can try to win next time,” said Tyrell.`},{id:"74",title:"Lily’s Puppy",text:`Lily’s Puppy

Lily had been wishing for a puppy for a long time.
She wanted a silly puppy to run and jump with.
But her mommy said Lily could not have one because she was only seven.
Lily begged her mommy and daddy.
She said, “I am not a baby. It would make me so happy to have a puppy.”
Lily’s mommy and daddy talked for a long time.
They said, “We do think you will try your best. We will let you have a puppy.”
Lily was so happy. She went to the pet shop and picked a tiny puppy.
She named him Cody. Cody is the best puppy for this family.`},{id:"75",title:"Maple Fudge",text:`Maple Fudge

Uncle Billy wanted to take Able to the candy shop.
They drove to a lot and jumped on a shuttle to the shop.
When they walked into the candy shop, they smelled the fudge on the table.
Able wanted a sample of the maple fudge. He hoped it would not be a hassle for the woman behind the table.
“Can I have a sample?” asked Able.
“Yes, you can! Which would you like to sample?” said the woman.
Able, with a giggle, asked for the maple fudge.
“You picked the best one to sample!” said the woman.
Able nibbled on the fudge. “This is so yummy!” he said while licking his lips.
Uncle Billy got a little bag of fudge for Able to take back home.`},{id:"76",title:"A Trip to the Jungle",text:`A Trip to the Jungle

Salma and Felix are going on a trip to the jungle.
They packed their duffle bags and got on a plane to Brazil.
Once in Brazil, they rode a shuttle to the jungle.
In the jungle, they saw an anaconda in the grass. They also saw a chimp dangle from a vine.
At the end of their trip, they got to see the king of the jungle, the lion!
The lion looked hungry and dashed to find a yummy snack.
“I am so happy we got to see these animals,” said Salma.
“Me too!” said Felix.`},{id:"77",title:"The Garden",text:`The Garden

Omar loves to be in his garden on his farm. While it is still dark, he drags his old cart across the yard to the barn.
He fills the cart with plants for the garden.
When he gets to the garden, he looks at the plants one by one.
Then he finds them all the best place to live.
He finds big spaces for the large plants.
He finds shade for the plants that do not like the harsh sun.
He gives them all just what they want and makes them look so pretty.
When Omar is done, he brings the cart back to the barn.
Then he sits on his deck and looks at his garden with pride.`},{id:"78",title:"Marvel at the Shore",text:`Marvel at the Shore

Cory and his horse, North, traveled to the shore.
Cory held on to North’s mane as North galloped across the sand.
They arrived at the shore before anyone else.
There had been a storm at sunset, so this morning the shore was a marvel.
There were hundreds of starfish along the shoreline.
The starfish got pulled to the shore in the storm.
They were so pretty, but if they were left on the shore they would dry up.
Cory jumped off North’s back. He picked up starfish one by one and placed them back where they came from.
Cory was happy he could transport the starfish back home.`},{id:"79",title:"Trip to the Market",text:`Trip to the Market

Mom and Marcus went to the market.
They wanted to pick up some pork, corn, rice, and a jar of mango jelly.
They liked this market more than the large store with all the people.
The market was on a farm.
Mom parked the car and Marcus got the cart.
This would be a short trip since they only wanted four things.
Marcus got the rice and jar of mango jelly.
Mom picked up the pork and corn.
Once they had all their items, they gave the saleswoman their cash.
Then, they departed the market. They got back in their car and drove home for a yummy lunch.`},{id:"80",title:"My Sister’s Fern",text:`My Sister’s Fern

My sister adores plants. She wants to be a farmer or a gardener when she gets older.
She has a number of plants at home, but the plant she loves the most is a fern.
She has five different kinds of ferns in her backyard.
When the ferns are on the verge of wilting, she uses her mister to get them wet.
After that, they perk back up.
If it is too hot, she gives the ferns some shade on the porch.
My sister thinks there is nothing more pretty than a fern!`},{id:"81",title:"A Turtle can Surf!",text:`A Turtle can Surf!

Irma the turtle loved to surf. Her mother, Shirly, was the first girl surfer in their turtle village, and Irma wanted to be just like her.
Every morning Irma would rush to the shoreline.
When she was surfing, Irma would do flips and turns. She would twirl like a twister.
All the other animals were shocked that a girl turtle could surf so well!
Irma would just yell, “A girl can do anything!” just like her mother told her.
Irma would surf until sunset.
When the sun was no longer in the sky, she would skip back home.
Once she was home, she would curl up in her turtle bed and relax.`},{id:"82",title:"The Worst Pet Ever",text:`The Worst Pet Ever

Morgan has wanted a pet for a long time. One morning, there was a small box on the table with her name on it.
Inside the box, there was a bunch of dirt. Under the dirt was her new pet, a worm!
Morgan was sad. She thinks a worm is the worst pet in the world.
She wanted a dog or cat or even a hamster, not a squirmy worm!
What were her mom and dad thinking? This pet will not work. She started to cry.
Just then, mom and dad came in and said, “We got you! It was a joke! We are going to the pet shop!”
Morgan was so happy. She wiped her face and gave mom and dad a hug.
She was going to get the best pet ever!`},{id:"83",title:"Fishing at the Port",text:`Fishing at the Port

Travis and his father wanted to go fishing at the port.
They drove to the tackle store to pick up some items.
They had to get some fishing line and a jar of worms.
Travis found the jar of worms under a large rack of fishing poles.
His father found the fishing line.
He picked the extra sturdy line so they could catch big fish.
They gave the clerk a credit card for their items.
Travis and his father left the tackle store, got in the car, and drove north to the water.
This would be their third trip to the port.
Last time, they went home with five fish.
This time, they hope to catch more.`},{id:"84",title:"Sunday Fun",text:`Sunday Fun

On Sundays, Gail visits her brother at his farm.
Gail loves to go to the farm because there is so much to do.
She starts the day in the garden. If it did not rain, she sprays the plants with water.
Then, Gail and her brother walk on the trail from the garden to the pond.
As they walk, Gail hunts for snail shells.
When she finds shells, she tucks them in her pocket. She will paint them when she gets home.
At the pond, her brother likes to fish.
He strings bait onto his fishing pole and waits for a bite.
While they wait, Gail plays in the mud and clay.
At the end of the day, they walk back up the trail to go home.
As they walk, they see the sun set and the day fade away.`},{id:"85",title:"Deep in the Green Forest",text:`Deep in the Green Forest

Once upon a time, there was a fox who lived in a valley.
She spent her days deep in the green forest.
Each day, she would wake up from her sleep and greet the forest animals.
She would say hello to the animals in the trees above her.
She would also say hello to the animals who rested by the stream.
One morning, the peace of the forest was broken by a horrid scream!
The fox looked up to see where the scream came from.
She saw a fallen tree. She peeked in and came upon a monkey.
The monkey was stuck in the fallen tree. “Can you please help me get free?” pleaded the monkey.
“I will try my best,” the fox said.
The fox pushed very hard and in the end the monkey was freed!
“Thank you so much,” the monkey said as he leaped into another tree.
As the fox walked back to the valley, she beamed with pride for helping the monkey.`},{id:"86",title:"A Trip to the Coast",text:`A Trip to the Coast

Harvey owns a big yellow boat. Every summer, he takes the boat on a trip to the coast.
This time, he wants to bring his friends, Layla and Joe, with him.
There is just one problem, Layla can not swim! Layla must be able to swim if she wants to go on the boat.
Layla started swim lessons to grow her skills. She even got a swim coach to teach her.
She started slow, but Joe helped her get better.
After four weeks of lessons, Layla could swim!
Now she could paddle, kick, and float all by herself.
Layla showed Harvey her skills. Harvey was thrilled!
The next day, Harvey and Layla and Joe set sail to the coast.`},{id:"87",title:"The Right Job",text:`The Right Job

Illustrate the story here:
Curt is a pilot. This means he must fly planes for work.
He sports a white shirt and a necktie when he is on the plane.
He has been flying for a long time.
Sometimes Curt must fly at night when there is no light in the sky.
At night, everyone on the plane is asleep and it is silent.
This is peaceful, but sometimes it gets boring.
Curt prefers to fly in the daylight.
This is when he can see the land below and talk to people.
Curt also likes seeing the sights in the places he goes.
He delights in exploring the parks, theaters, and stores wherever his flights take him.
But what he likes best is being high up in the sky.
Being a pilot is the right job for Curt!
(Note: The text says "Illustrate the story here," but we have omitted everything except the reading exercise itself.)`},{id:"88",title:"Aiden’s Goal",text:`Aiden’s Goal

Aiden had to find a way to make money. He needed to save up for his dream car.
He wanted to get a jeep, but jeeps are not cheap.
He needed to find a job that paid very well, so he could own his dream car.
What could he do?
Aiden went to his father for advice. His father said he should study.
“How will studying get me my dream car?” Aiden asked.
His father explained that he could study a trade like welding or carpentry.
He could also take more classes to get a degree.
People who had a trade or a degree could make a lot of money.
Aiden needed to think over what his father had told him.
It would take longer to study, but in the end, Aiden would be able to get his dream car and more.
After days of thinking, Aiden chose to take more classes.
This would help him reach this goal and his next one, whatever that might be.
Aiden’s father was almost always right.`},{id:"89",title:"Brooklyn’s Reading Nook",text:`Brooklyn’s Reading Nook

Brooklyn got a new book. For weeks, Brooklyn had been looking for this book in every bookshop.
She put it at the top of her list because she was confident that this story would be a good one.
Brooklyn loved her reading time on the weekends.
Each Saturday, she was able to sit in her reading nook and dive into a good book.
Last weekend, she finished a story of a famed football star.
This weekend she would be starting Little Red Riding Hood.
But this story is not the classic she remembers from her childhood.
In that book, Little Red Riding Hood is a small child.
This modern story is a twisted tale.
Little Red Riding Hood is a grown-up when she goes for a walk in the woods.
Brooklyn could not wait to pull on her cozy hooded blanket and curl up in her nook with her book.`},{id:"90",title:"The Groom is Late!",text:`The Groom is Late!

The flustered groom rushed into the church. He was very late.
Not only was he late, but he had not even finished dressing.
He was still pulling on his boots.
He ran to his best man and said, “I slept in! My alarm did not go off!”
“Keep your cool! Better late than never,” said the best man.
The groom smoothed his shirt as best as he could and finished pulling on his boots.
“All set!” said the groom. “Time to see my bride.”
Just then, booming music started to play, and the church doors swung open.
The bride was so graceful as she entered the room, she seemed to be floating.
As she reached the groom, she whispered, “Better late than never.”
The groom blushed and said, “my alarm did not go off!”
With a smile, the bride took her groom’s hand and said,
“Next time I will put the alarm on for you.”`},{id:"91",title:"Cruise Ship Trip",text:`Cruise Ship Trip

Drew and Marley were thrilled as they walked onto their first cruise ship.
They had been packing for this trip for months.
Their suitcases were so full they almost did not close.
When they got to their cabin, they looked out their window and saw the vast blue sea. It was very pretty!
They left their suitcases in the cabin and went to grab a bite to eat by the pool.
Yes, the new cruise ship had a pool! How cool!
Drew drank apple juice while Marley chewed on some fruit.
They watched the crew greeting everyone as they came onto the ship.
“This is going to be a fantastic trip!” said Marley.
“Yes, I think when we get back on Tuesday, I will feel relaxed and renewed!” Drew said as the ship’s horn blew.
Honk! Honk!
“And off we go!” Marley squealed. It was a dream come true.`},{id:"92",title:"Classroom Clean Up",text:`Classroom Clean Up

Miss Booker had so many things to do. Classes would be starting next week.
She wanted the classroom to be perfect for the children’s first day!
On Tuesday, she needed to clean the floors and closets.
They were filled with dust and grime from the summer months.
On Thursday, she would need to unpack all the boxes.
The boxes contained her books, games, and puzzles.
On Friday, she would decorate the door and create a display in the hallway.
She also wanted to put up a new welcome banner.
Then on the weekend, she was going to plan the cool games and projects they would do during their first week.
Miss Booker was so excited for her new class!`},{id:"93",title:"Trip to the Zoo",text:`Trip to the Zoo

Audrey and Willow could not wait to see all the animals at the zoo.
As they reached the entrance, Audrey paused and asked, “did you bring the tickets?”
“Yes! I have them right here,” said Willow.
The first display they visited was full of birds. “Look at that pretty macaw! Its wings are like a rainbow,” exclaimed Audrey.
“I see the macaw,” responded Willow, “but look at this hawk! It caught a fish in its claws.”
Willow could have spent hours at the bird display, but Audrey said she wanted to see more animals.
The next display contained a lion sleeping on a large lawn.
The lion woke up for five minutes, but then yawned and fell back asleep.
“He seems to have day and night mixed up,” snickered Audrey.
“Well, it’s not his fault. If I had to hunt for my food, I would want a nap too,” Willow commented.
Audrey smirked and said, “That reminds me, I am hungry.
Can we go hunt for some food at the snack stand?”`},{id:"94",title:"Surprise on the Track",text:`Surprise on the Track

“Ready, set, go!” yelled the track coach.
The first race of the fourth-grade track meet had begun.
Heather had been waiting for this track meet for months. She was ready to win.
At first, Heather took the lead. But, as she sprinted to the finish line,
she saw some other fourth graders catching up to her.
She did not want to give up her lead.
She worked on keeping her breath steady as she ran and leaped over the hurdles.
Heather was almost to the finish line when, all of a sudden, she saw something white wander onto the track.
“A swan!” yelled a child in the stands.
A swan wandered onto the track from the swamp up the road.
The swan began to waddle to the finish line.
Heather crossed the finish line at the same exact time as the swan.
“So, who won the race?” asked the class.
“It’s a tie! Heather and the swan both won!” exclaimed the track coach.`},{id:"95",title:"The Right Choice",text:`The Right Choice

In February, Boyd and James had a choice to make.
Their mother said they could get a new pet, but they had to agree on which pet to get.
As the boys entered the pet store, their mother’s voice rang in their heads.
“Boys, you need to pick a pet that is cute, sweet, and spirited.”
The boys looked at all the choices of pets.
Boyd saw a small kitten. “This kitten is cute,” said Boyd.
James pointed to a spunky puppy. “This puppy looks sweet,” said James.
Crash! Just then, the boys heard a big noise.
They turned to see a bin of dog toys spilled on the floor.
Right in the middle of this mess was a tiny yellow bird.
The bird must have gotten free from its cage and flew into the bin.
When the yellow bird saw the boys, she joined them and sat in Boyd’s hands.
“I think we have our new pet,” Boyd said.
“Yes, she is cute, sweet, and spirited,” said James.
“And she made the choice for us!”`},{id:"96",title:"Summer at the Farmhouse",text:`Summer at the Farmhouse

Joey is staying with his grandmother for the summer.
His grandmother owns a farmhouse close to town.
Joey likes to help his grandmother around the farm.
However, he most enjoys watching the animals who live outdoors.
On Monday, he saw a brown owl hunting a small mouse.
The mouse found its way back underground just before the owl swooped down.
On Wednesday, he walked down to the stream south of the farm.
This stream is full of trout and Joey likes to watch them swim.
Then on Friday, he went to the meadow where the cows graze.
He picked some wildflowers for his grandmother.
Joey hopes to return to his grandmother’s farmhouse each summer.`},{id:"97",title:"A New Coin",text:`A New Coin

While walking home from work, Carson saw a coin laying on the ground.
“This is my lucky day! I found a coin,” said Carson.
But as Carson inspected the coin, he began to notice that he had never seen a coin quite like this before.
This coin had a hole in the middle of it, and Carson did not recognize the markings on it.
Carson wanted to find out where this coin came from.
When he got home, he went online to see what he could find out.
He looked for any coins with holes in the middle.
He found that there are several kinds of these coins around the world.
Japan, Norway, and Spain all have coins with holes in the middle.
However, as Carson looked at the coins on his computer screen in more detail,
he found one that was an exact match.
He ran into the family room and shouted to his father and sister,
“My newfound coin is from Japan! Japanese coins are called yen. Who could have lost it?”
Carson’s father considered for a minute, and then said,
“I remember the mailman telling me he had taken a trip to Japan last month.
It could be his. I will ask him on Wednesday!”`},{id:"98",title:"Birdwatching",text:`Birdwatching

With her notebook in hand, Cassie walked into the forest ready to study some birds.
She loved birdwatching, and she had a knack for finding birds in new places.
As she walked, she wrote down the names of the different birds she saw.
She would even sketch a drawing of each bird in her notebook.
About one hour into her hike, Cassie knelt to rest and eat a snack.
As she ate, large crumbs fell to the ground.
Snap! Cassie heard a noise very close to her.
When she turned around, she saw a small brown bird pecking at her leftover crumbs.
It was a wren! Cassie had never seen a wren in real life, but she knows about them from reading her books.
Cassie knows that wrens have short wings and hold their tails upright.
Wrens are also known for singing loud, complex songs.
This little wren seemed to love Cassie’s snack.
When all the crumbs were gone, the wren lifted its wings.
Cassie watched it fly away into the forest.
Cassie was so thrilled with her wren sighting that she sang a long tune all the way home.`},{id:"99",title:"Trip to the Baseball Park",text:`Trip to the Baseball Park

The boys and girls of Miss Brown’s third grade class are jumping up and down with delight when the buses pull up in front of them.
All the third grade classes are going on a trip to see a baseball game today.
After the teachers check who is present, the students and teachers make their way onto the buses and sit down.
As they drive to the baseball park, the students look out the windows and sing silly songs.
Once inside the park, they look at the numbers on the benches to find their seats.
The game starts a few minutes later.
The students cheer as they watch the home team score the first points.
The home team makes some impressive runs, passes, and pitches.
As the game is about to end, the classes scream with joy.
They see themselves on the big screen!
On the ride back home, the students and teachers talk about the thrilling events of the day.
They all agree they should take a trip to the baseball park again soon.`},{id:"100",title:"Growth Spurt",text:`Growth Spurt

Akeem woke up one morning feeling quite strange.
His arms stretched longer than they ever have before.
When he stood up, he hit his head on a shelf!
He felt like he had a brand new body.
When Akeem got dressed, none of his clothes fit.
His arms were longer than his shirt sleeves.
His shoes were smaller than his feet.
Even his longest pants were now too short.
What was he going to do?
Akeem walked into the kitchen with his too big body in his too small outfit.
“Wow,” grandma exclaimed, “you had a growth spurt! You got taller overnight!
Now you may be the tallest kid in your class!”
Akeem’s big brother got up from the table and stood next to him.
The top of Akeem’s head only reached his brother’s elbows.
“Well, you’re still shorter than me,” he said with a grin.`},{id:"101",title:"Rollercoaster",text:`Rollercoaster

When Kenzer and Sidney got to the front of the line, they finally saw the cars rushing past them. Up close, they seemed a lot faster.
As the kids sat in their seats, they double checked that their seatbelts were firmly locked in.
Then, they breathed deeply and closed their eyes.
The rollercoaster inched up the tracks so slowly it hardly felt like they were moving.
When it got to the top, Kenzer timidly peered over the edge.
Just when it felt like they got stuck, the car fell quickly. Instantly, they screamed loudly.
Kenzer’s belly was doing backflips. Sidney’s curls were blowing in the wind.
Their arms and legs were flailing in the sky.
Then, just as quickly as the ride started, it was finished.
They sat silently for a moment, hardly understanding what just happened.
As Kenzer and Sidney took off their seatbelts, they looked at each other and yelled, “that was awesome!”
Then they got back in line to take another ride on the rollercoaster.`},{id:"102",title:"A Dreadful, Stormy Day",text:`A Dreadful, Stormy Day

Today Hailey was feeling restless. She wanted so badly to go outside and play but there was a huge storm.
The wind was blowing powerfully, and the rain was extremely heavy.
It was not safe for Hailey to go outside.
She was clueless about how to have fun inside and started to become hopeless.
As she was searching her room for something to play with, she found an old box hidden deep under her bed.
She assumed it was full of useless junk, but when she opened it, she found one of her old games.
Hailey lost the game a long time ago and was thankful to find it.
At last, she was feeling hopeful. She showed the game to her sister, and they played for countless hours.
It was delightful. They didn’t even realize the storm had passed.
What Hailey assumed would be a pointless day turned out to be delightful!`},{id:"103",title:"Unlucky",text:`Unlucky

Something very unlucky happened to Lee last week.
As he was walking into his classroom, he did not see the puddle on the floor.
He slid and fell in front of his entire class.
That’s not even the worst part! Lee was holding a jar of marbles with the lid unscrewed.
When he fell, the marbles flew everywhere.
Lee laid on the floor, covered his face, and wanted to cry.
But then, all of a sudden, his best friend, Jayvon, sat down next to him.
Jayvon uncovered Lee’s face and helped him up.
“Don’t worry,” Jayvon said, “people fall all the time.”
At first, Lee felt uneasy. When he looked around at his classmates, nobody made fun of him for falling.
Instead, Lee’s classmates began picking up all the marbles that spilled.
Some of them even told him about times when mistakes like this happened to them.
It turns out, it is not that unusual to slip and fall.
“I am thankful to have such nice friends,” Lee said.`},{id:"104",title:"Dinner at Grandma’s",text:`Dinner at Grandma’s

Every Sunday David and Alexis go to Grandma’s house for dinner.
This Sunday, they got to help Grandma cook.
“Here, put these aprons on,” Grandma said as she greeted the kids at the door.
David and Alexis helped each other untie and retie the aprons so they fit just right.
“First, we must preheat the oven,” said Grandma. “Next, we wash the potatoes and use a knife to remove the skin.
David, that can be your job.” David began cutting the potatoes.
“Now we need to boil some water. Alexis, this will be your job.
Dump this cup of water into the pot then refill it and add more until the pot is full.”
Alexis began filling the pot.
“Grandma, this potato still has a bit of skin. Should I redo it?” asked David.
“No, that is perfect,” Grandma responded.
As the kids cooked, they retold jokes their friends told them and showed Grandma a preview of the new show they were watching.
When the meal was ready, David and Alexis sat down to eat.
Grandma got a cake from the fridge and placed it on the table.
“I premade this as a surprise for dessert!” she said.
David and Alexis can’t wait to return to Grandma’s next week to cook some more.`},{id:"105",title:"Poppy the Gamer",text:`Poppy the Gamer

Poppy enjoys playing video games. She is so talented that she plays in events against other gamers and wins quite a bit.
The only problem is that her video game console is old.
She needs a replacement. Her mom disagrees. Mom thinks the old console works just fine.
“You don’t understand,” explained Poppy, “it is so old that it will disqualify me from playing in some events.
I am at a huge disadvantage with this console.” Mom understood, but the truth was that a new console was just too expensive.
Poppy was so disappointed.
A few weeks later, Mom had a surprise for Poppy.
“What is this?” Poppy asked, looking at a big bag.
“Open it and find out,” said Mom with a smirk.
It was the new console! And a brand-new game.
“It was on sale,” Mom explained.
“At the discounted price, we could afford it.
Plus, I told the clerk that you compete, so he threw in this new game for free.”
Poppy was elated. She gave mom a huge hug and rushed up to her room with the bag.
She disconnected her old console and connected the new one.
It was amazing! The graphics were so much better, and the new game was more of a challenge.
Poppy now had everything she needed to compete with the best players around.`},{id:"106",title:"Words Matter",text:`Words Matter

It is important to remember that words matter.
The words we say can impact how we feel and how we make other people feel.
Kind words are powerful. We are more likely to get what we need when we ask nicely.
We can also use kind words to express our feelings and share what we are thankful for.
Think of a time someone gave you a compliment.
It probably made you feel cheerful.
Unkind words are powerful too. They can be deeply painful and disrespectful.
Has anyone ever said something unkind to you? It probably made you feel dreadful.
Nobody is flawless, we all make mistakes.
If we say something hurtful, we can stop, reflect, and retry.
Hopefully, we can all think deeply about the words we say to make everyone’s day a bit more delightful.`},{id:"107",title:"The Busy Day",text:`The Busy Day

When Edwin got home from work, he dropped his bag on the floor and plopped on the couch.
“What a busy day I had,” he sighed. “I am exhausted.”
Edwin’s roommate walked in. “What made your day so busy?” he asked.
Edwin explained.
“It started this morning when I dropped off some letters at the post office.
The line was so long that I ended up running late for work.
Then, at work, I had so many meetings. It felt like they were never going to end.
I planned to come home for lunch, but I was so busy I skipped that trip.
I grabbed a sandwich and a drink from the diner on the corner.
As I was jogging back to the office, I tripped and dropped my drink.
But I was too busy to go back and get a new one.
When my day was finally over, I hopped in my car and drove home.”
“What are you planning to do this evening?” Edwin’s roommate asked.
“Nothing!” Edwin responded, “I will be sitting right here on this couch, resting.”`},{id:"108",title:"The Hottest Day",text:`The Hottest Day

One August day, Tyler went outside to play tag with his friends.
The sun was high in the sky. It felt like the hottest day of the year.
As Tyler was running around, his face got redder and redder and he felt hotter and hotter.
“It’s too hot outside to play tag,” Tyler called to his friends, “let’s go swimming instead.”
Tyler and his friends hopped on their bikes and rode to the pool.
At the pool, they had a contest to see who could make the biggest splash in the water.
Tyler made a pretty big splash, but his friends made bigger ones.
The friends had lots of fun at the pool.
The saddest part of the day was when they had to stop playing and go back home.`},{id:"109",title:"The Baker",text:`The Baker

Rashawn is a world class baker. He has been baking since he was a little boy.
Every day you can find him dancing around the kitchen while making yummy treats.
He also loves trading tips with other bakers about how to make their dishes even better.
One day, Rashawn’s friend, Payton, came over to visit.
Payton was hoping to taste some of Rashawn’s newest treats.
“You’re right on time!” Rashawn called. “I was just taking a fresh pie out of the oven.”
He cut two slices of pie and handed the larger slice to Payton.
“I am sure you’re going to love it,” Rashawn said smiling.
“Yuck!” Payton yelled as she tasted the pie.
“What do you mean, yuck?” asked Rashawn, his smile fading, “You don’t like it?”
“Just joking!” Payton said with a grin. “This is the best pie I have ever tasted!”
“Oh good,” Rashawn sighed as he sliced the rest of the pie up.
“But next time, it would be nicer to say you liked it from the start.”`},{id:"110",title:"Puppies",text:`Puppies

Violet loves helping animals.
Her favorite animals to look after are puppies.
Violet thinks puppies are the best because they are so cute and cuddly.
The way they run around and play always makes her laugh.
But looking after puppies isn’t always easy.
Puppies need a lot of help. The tiniest puppies need to be fed constantly.
It seems like their little bellies are never full.
When a puppy cries, Violet tries her best to find out what they need.
When the puppies need a bath, Violet scrubs them clean then dries them off.
When the puppies are sleepy, Violet lays them on the fluffiest blankets for a nap.
When the puppies need to go potty, Violet hurries to get them outside before they make a mess.
Most of the time, the puppies just want their tummies rubbed, which Violet is perfectly happy to do for them.`},{id:"111",title:"A Pet Lizard",text:`A Pet Lizard

Have you ever considered getting a pet lizard?
They may seem like an unusual choice, but they can be lovely pets.
Lizards are reptiles. They can be big or small and many different colors.
You can create a nice habitat for your lizard to live in.
Start with a big cage so your lizard has room to roam.
You will also need some food for your lizard.
Lizards eat bugs and worms and plants. Some even like to eat flowers.
Perhaps they like the flavor of the nectar inside the flowers.
Unlike dogs and cats, lizards do not need collars and do not need to be taken on walks.
Just remember, if they ever get sick, take them to a doctor who can help them get better.
So, what do you think? Would you want to have a pet lizard?`},{id:"112",title:"A New Pair of Pants",text:`A New Pair of Pants

Clare went shopping for a new pair of pants.
After going to five stores, she could not find the pair she wanted.
Then, at the sixth store, she found them.
The pair she picked flared out at the bottom.
They were light as air and so comfortable.
When she put them on, she stared at herself in the mirror.
Clare felt so fantastic in these pants that she twirled around and tossed her hair.
She wanted to purchase two pairs so she would have a spare pair to wear.
She brought the pants to the checkout counter.
“Those are nice pairs of pants,” said the clerk,
“if you take good care of them, they will last forever.”
“Thank you,” answered Clare with a big smile, “I sure will.”`},{id:"113",title:"The Yearly Strawberry Festival",text:`The Yearly Strawberry Festival

Did you hear? The Strawberry Festival is nearly here!
Toward the beginning of each year, our town hosts this event to honor the strawberry farmers.
It is always a blast to attend. You can eat all the yummiest strawberry treats including ice cream, cake, cookies, and milkshakes.
There are also rides and games. The most interesting game is hosted by the man with the long beard.
He will guess your birthday. Somehow, he is always right, but nobody knows how he does it.
There is also a person who does amazing card tricks.
If you give them a card, they will make it disappear!
What if the weather is bad, you ask? Never fear!
Even on a dreary day, there is fun to be had under the big tent.
Music, dancing, and crafts are sure to delight.
There are also clowns and comics to give you a good laugh.
Remember, the Strawberry Festival is only in town once a year.
Get your tickets now so you do not miss out on the fun!`},{id:"114",title:"Greyson’s Neighborhood",text:`Greyson’s Neighborhood

Greyson lives in a beige house on the corner of Eighth Street and Great Lake Road.
He has lived there for eighteen years.
Greyson loves his neighborhood because he has great neighbors.
Any time he passes someone on his street they always wave and say hey.
Greyson’s next-door neighbor is Stewart. Stewart loves to cook and has a huge grill in his backyard.
Every Friday, Stewart hosts a dinner party for Greyson and some other neighbors.
Last Friday, Stewart grilled steak and corn. It was quite tasty!
Greyson’s neighbors across the street are Cosmo and Wanda.
They have three dogs, four cats, and one fish. That’s eight pets!
Sometimes, Greyson walks the dogs for Cosmo and Wanda if they need a break.
When Greyson walks the dogs, they always go straight to the park to play fetch.
Greyson loves his beige house, his nice neighborhood, and his friendly neighbors.
He thinks he just might stay there for another eighteen years.`},{id:"115",title:"It’s No Fun to Argue",text:`It’s No Fun to Argue

Corey lives down the street from his nephew, Louis. They love to spend time together.
Corey calls Louis the best nephew on earth and Louis calls Corey the best uncle on earth.
Last Saturday, Corey took Louis to the park to play. Louis played a new game with a group of his friends.
The game was going well, but then a few of the kids started to argue about the rules.
The game could not continue while the kids were arguing. This made the rest of the group angry.
After a few minutes, Corey came to the rescue.
He said, “if you all continue to argue, you will not have any time left to play.”
This made everyone stop and think. The kids agreed that they wanted to spend their time playing instead of arguing.
“See,” Louis yelled, “this is why Corey is the best uncle on earth!”`},{id:"116",title:"The Dough Guy",text:`The Dough Guy

Stanley was preparing dinner one night when he thought to himself, “I would love to learn how to make fresh bread.”
He looked down at the loaf of crusty bread he bought from the store.
“I bet I can make better bread than this.”
The next morning, Stanley went to the store.
He wanted to buy all the ingredients to make fresh bread.
He needed flour and yeast to make the dough.
He picked those up and brought his basket to the counter.
“Are you making bread?” asked the guy behind the counter.
“Well, I’m going to try,” replied Stanley, although he still wasn’t quite sure what he was doing.
“You ought to buy a few more supplies,” said the guy. “Wait here.”
A few minutes later, the guy returned with salt, oil and a few different seasonings.
“This is what you need.” he said, “I also wrote down some tips to make your dough rise perfectly.”
“Wow!” replied Stanley, “that is so kind, thank you.”
“No problem,” said the guy, “I love making bread. Everyone calls me Dough Guy.
If your bread turns out well, would you bring back a slice for me to try?”
“I’ll bring you a whole loaf!” chuckled Stanley. “Thanks, Dough Guy!”`},{id:"117",title:"A Trip to the City",text:`A Trip to the City

Reginald took a train trip to New York City to visit his Uncle Quincy.
When he arrived, Uncle Quincy was there to greet him at the station.
“Welcome!” called Uncle Quincy with glee, “I am so excited to have you as my guest for the week.
I can’t wait to be your city guide.”
“I’m excited too!” replied Reginald, “I have been imagining this trip for a long time.”
Their first excursion was to a fancy ice cream parlor.
Reginald got a giant scoop of cinnamon ice cream. “This is incredible,” exclaimed Reginald between bites.
Next, the pair walked back to Uncle Quincy’s apartment.
When they got there, they saw a letter taped to the door. It was marked urgent.
“I wonder what that could be,” said Uncle Quincy with a sly smile, “open it up and see if there is a message inside.”
Reginald opened the letter and two tickets fell into his hands.
“Surprise! I managed to get us tickets to a concert at Madison Square Garden.
It was sold out, but my friend is a ticket agent. She got us the last two general admission seats.”
“Wow,” gasped Reginald, “I never would have guessed I’d get to see a real concert.
Thank you, Uncle Quincy. This is the best trip ever!”`},{id:"118",title:"The School Chorus",text:`The School Chorus

Chris is in the school chorus. The chorus is a group of students who sing together.
Chris goes to chorus practice every day after school.
At chorus practice, the students learn how to sing new songs.
First, everyone listens to their teacher sing the song. Next, they hum the song.
Then, they whistle the tune. Finally, they all sing together.
After many weeks of practice, the chorus learned eight new songs.
They were now ready to sing with the orchestra.
The orchestra is a group of students who play instruments together.
The chorus and the orchestra met in the auditorium to perform.
The music they made was beautiful. It echoed through the halls and brought joy to all who could hear it.`},{id:"119",title:"The Audition",text:`The Audition

Today is a big day for Ricardo. The theater club is holding auditions for the school play.
Acting is Ricardo’s passion. He is auditioning for the lead role.
This year’s play is about a mission to outer space.
It is packed with action and ends with a real explosion!
Ricardo walked into the theater club meeting.
He excitedly handed his permission slip to the director and found a seat.
He listened as the director explained how the audition would work.
“Remember to be creative and use your imaginations. Any questions before we begin?”
No questions. Everyone was ready to begin.
The students took turns auditioning for the director.
There was a lot of competition, but Ricardo did a great job!
Once the auditions were finished, the director announced the parts.
“This was a tough decision,” she said.
“You each made a great impression. The lead role goes to...Ricardo!”
Ricardo leaped out of his seat with joy. His friends clapped for him.
He could not wait to run home and start memorizing his lines.`},{id:"120",title:"We’re Going on an Adventure",text:`We’re Going on an Adventure

Every Sunday, Lucy spends the afternoon with her babysitter, Kaylen.
Lucy loves Kaylen because Kaylen always takes Lucy on fun and exciting adventures.
Today, Kaylen was holding a magnifying glass in one hand and a notebook in the other.
“Are you ready to go on an adventure?” Kaylen asked Lucy.
“Yes!” Lucy cried.
“On today’s adventure, we are going to become nature explorers,” explained Kaylen,
“our mission is to discover new creatures.”
Kaylen led Lucy into the backyard and helped her use the magnifying glass to look closely at the plants in the garden.
Lucy found a worm digging in the dirt and a ladybug resting on a leaf.
She saw a butterfly land on a flower and a lizard scurry under a rock.
She captured a frog. She even discovered a mother bird making a nest in a tree.
Kaylen helped Lucy draw pictures in her notebook of all the creatures she observed.
“This was one of our best adventures yet,” Lucy beamed.`},{id:"121",title:"Chris Joins a Club",text:`Chris Joins a Club

Chris wants to join a club. She wants to learn a new skill and make new friends.
The only problem is that Chris has no idea what club to join!
Luckily, there is a showcase after school where Chris can learn about all the clubs.
The club showcase is in the gym. There are rows and rows of tables with members of all the different clubs.
First, Chris visits the table for Art Club.
The Art Club members are sculptors, painters, and cartoonists.
Chris thought the art they created was nice, but she does not want to be an artist.
Next, Chris visits the table for Sports Club.
In Sports Club, you work with athletic trainers. You can learn to be a basketball player or even a baseball catcher.
Chris thought of herself as more of a sports watcher than a sports player. This is not the club for her.
Finally, Chris stops at the table for Garden Club. In Garden Club, you learn how to grow and care for plants from real botanists.
A botanist is someone who studies plants. You even work with real farmers to learn how to grow your own food.
Chris has always wanted to learn to garden. This is the perfect club for her.
She may even become a botanist or a farmer one day.`},{id:"122",title:"Stella the Chemist",text:`Stella the Chemist

Today at school, Miss Chang’s students talked about the jobs they wanted to have when they grow up.
Kenya, Wendy, and Gavin wanted to be artists. Hugo and Seema wanted to be farmers.
Taylor wanted to be a dentist. Each student seemed excited, except for Stella.
Ever since she could remember, Stella has always wanted to be a doctor so she could help people.
However, Stella is quite squeamish. If she sees needles or blood, her face turns a palish color, and she does not feel well.
“Have you ever thought about being a chemist instead?” Miss Chang asked Stella.
“What does a chemist do?” Stella asked.
Miss Chang explained that chemists conduct experiments, learn, and solve problems.
“Stella, you are bookish, so you love to read and learn. You are a hard worker, who is not foolish.
You like to use your imagination and discover new things. All these features will make you a great chemist.”
Even though this was a newish idea, Stella was already getting excited.
“Being a chemist seems like the best decision for me!” exclaimed Stella.`},{id:"123",title:"The Haunted House",text:`The Haunted House

There is a spooky two-story house at the end of Eighth Street.
Nobody knows who lives there, and nobody ever goes in or comes out.
Most of the kids in the neighborhood think this house is haunted.
Sammy, a fifth grader with curly brown hair, always wondered what would happen if she knocked on the door of that spooky old house.
One stormy night, Sammy and her younger brother walked over to the spooky house and crept up to the front porch.
The dusty wood floor creaked under their feet.
Sammy raised her shaky arm and knocked on the door. All of a sudden, the siblings heard a loud noise.
They were too scared to wait to find out what it was. They made a speedy exit across the muddy yard and ran all the way home.
By the time they got home, they were messy and sweaty and ready for a bath.
Sammy and her brother knew they would never go back to the spooky old house again, particularly on such a dark and stormy night.
They may never find out if the house was truly haunted.`},{id:"124",title:"Spreading Kindness",text:`Spreading Kindness

We all have good days and bad days. Good days are filled with brightness and happiness.
On good days it is easy to be nice to our friends and everything seems fun.
On good days annoying things don’t really bother us, and we feel a sense of calmness in our bodies.
Bad days, on the other hand, are not so great. On bad days we may be filled with sadness or loneliness.
Bad days can feel dark and scary. On bad days, it can be hard to be nice.
On bad days lots of things might bother us, and we might not be in the mood for silliness.
When we are having a good day, we have the energy we need to spread kindness to the people around us.
We can lend a smile or a helping hand and share our brightness with others.
In return, when we are having a bad day, we can lean on those kindness spreaders for the extra help we need.
Because if everyone shares a little extra kindness on their good days, we can all help each other get through our bad days.`},{id:"125",title:"Grandma’s Retirement Party",text:`Grandma’s Retirement Party

Mom knocked on Trey’s bedroom door early one Saturday morning.
“Time to get up,” she exclaimed, “we have a lot to do to get ready for Grandma’s retirement party!”
Trey yawned and stretched and made his way downstairs. He could feel the excitement in the air.
All of his aunts and uncles were already here.
He watched in amazement as everyone worked together cooking, cleaning, and setting up games and music for entertainment.
“What is a retirement party?” Trey asked his older sister.
“It’s a celebration that Grandma has finished her employment,” she replied,
“Grandma is now finished with her job as a doctor.”
When Grandma got there, Trey ran out the door and across the pavement to give her a hug.
“Grandma! Now that you are done being a doctor, what will you do all day?”
Grandma chuckled.
“Well, I am going to take lots of exciting trips, read my books, and spend more time with you and your sister.”
“Wow! That sounds like fun. When does my retirement start?” asked Trey.`},{id:"126",title:"The Indestructible Dog Toy",text:`The Indestructible Dog Toy

Cesar’s dog, Cooper, loves to play with toys. Chew toys are his favorite. The only problem is that Cooper treats his toys like they are disposable. You see, Cooper has super strong teeth and he likes to chew and tug on his toys until they are destroyed.
Cooper’s toys tend to last about a week. Once he pulled a toy apart in less than an hour! One day, Cesar brought home a gift for Cooper. “I think I finally found an indestructible dog toy,” he proclaimed. His family examined the toy. It was a set of three rubber rings linked together.
“These rings are extremely flexible and impossible to break,” Cesar explained. “They are washable so we can keep them clean. They even glow in the dark so they are visible at night!” Was it possible? Was this finally the perfect toy for Cooper? Cooper loved his new rings and chewed on them every day.
Three months later, the rings had a few visible chew marks, but they were still useable. It was remarkable. This was the longest Cooper had ever kept a toy without tearing it apart. Cesar and his family were all thrilled that they finally found an indestructible toy for their goofy, lovable pup.`},{id:"127",title:"The Triplets Go to School",text:`The Triplets Go to School

Macy, Stacy, and Tracy are triplets. They do everything together. Each morning they wake up and put on matching uniforms. Then, they get on their bicycles and ride to school. At school, they take all the same classes.
Their first class is French. The triplets are bilingual because they already speak English and Spanish. Once they learn French, they will be trilingual! Their next class is math. In math class, they learn all about different kinds of triangles. Then, in music class they practice a new song.
They always sing in unison at the biweekly show.
After lunch, they go to reading class. This is the triplets’ favorite class. Their teacher is reading the last book in a new trilogy to them. They can not wait to learn how this story ends. At the end of the day, the triplets get back on their bicycles and ride home together. They are an unbreakable trio.`},{id:"128",title:"The Carnival",text:`The Carnival

The carnival is in town! Get your tickets, grab a friend, and head on down to the fair grounds. With so many options for excitement and entertainment, everyone is bound to have a great day at the carnival.
If you are seeking adventure, head over to the midway. This is where you will find the rides. Slide down the bumpy super slide, walk through the spooky haunted house, or buckle up for a ride on the speedy roller coaster.
If you get hungry, wander over to the food trucks.
Here you will find every treat imaginable. A giant corndog, a funnel cake, and an ice-cold lemonade are the perfect carnival combination.
If you get too hot and sweaty outside, step into the expo hall.
Here you will meet farmers who can teach you about animals like chickens, pigs, and goats. You may even get to hold a baby chick! Also, there may be a cartoonist who will draw your caricature and a band playing music.
At the end of the day, everyone gathers to watch the firework display in the night sky. This part is never a disappointment. Spending the day at the carnival is always enjoyable.`}],Ah=JSON.parse('[{"id":"54","type":"original","title":"Cave in the Maze","scenes":[{"file":"ufli-original-54-cave-in-the-maze-1.webp","end":32,"alt":"Cave in the Maze, scene 1"},{"file":"ufli-original-54-cave-in-the-maze-2.webp","end":40,"alt":"Cave in the Maze, scene 2"},{"file":"ufli-original-54-cave-in-the-maze-3.webp","end":66,"alt":"Cave in the Maze, scene 3"},{"file":"ufli-original-54-cave-in-the-maze-4.webp","end":88,"alt":"Cave in the Maze, scene 4"},{"file":"ufli-original-54-cave-in-the-maze-5.webp","end":100,"alt":"Cave in the Maze, scene 5"},{"file":"ufli-original-54-cave-in-the-maze-6.webp","end":113,"alt":"Cave in the Maze, scene 6"},{"file":"ufli-original-54-cave-in-the-maze-7.webp","end":128,"alt":"Cave in the Maze, scene 7"}]},{"id":"55","type":"original","title":"Kites for Sale","scenes":[{"file":"ufli-original-55-kites-for-sale-1.webp","end":28,"alt":"Kites for Sale, scene 1"},{"file":"ufli-original-55-kites-for-sale-2.webp","end":54,"alt":"Kites for Sale, scene 2"},{"file":"ufli-original-55-kites-for-sale-3.webp","end":70,"alt":"Kites for Sale, scene 3"},{"file":"ufli-original-55-kites-for-sale-4.webp","end":93,"alt":"Kites for Sale, scene 4"}]},{"id":"55","type":"supplemental","title":"Let’s Go on a Bike Ride","scenes":[{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-1.webp","end":37,"alt":"Let’s Go on a Bike Ride, scene 1"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-2.webp","end":48,"alt":"Let’s Go on a Bike Ride, scene 2"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-3.webp","end":64,"alt":"Let’s Go on a Bike Ride, scene 3"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-4.webp","end":76,"alt":"Let’s Go on a Bike Ride, scene 4"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-5.webp","end":99,"alt":"Let’s Go on a Bike Ride, scene 5"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-6.webp","end":108,"alt":"Let’s Go on a Bike Ride, scene 6"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-7.webp","end":119,"alt":"Let’s Go on a Bike Ride, scene 7"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-8.webp","end":127,"alt":"Let’s Go on a Bike Ride, scene 8"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-9.webp","end":138,"alt":"Let’s Go on a Bike Ride, scene 9"},{"file":"ufli-supplemental-55-let-s-go-on-a-bike-ride-10.webp","end":162,"alt":"Let’s Go on a Bike Ride, scene 10"}]},{"id":"56","type":"original","title":"The Drive Home","scenes":[{"file":"ufli-original-56-the-drive-home-1.webp","end":25,"alt":"The Drive Home, scene 1"},{"file":"ufli-original-56-the-drive-home-2.webp","end":39,"alt":"The Drive Home, scene 2"},{"file":"ufli-original-56-the-drive-home-3.webp","end":64,"alt":"The Drive Home, scene 3"},{"file":"ufli-original-56-the-drive-home-4.webp","end":77,"alt":"The Drive Home, scene 4"},{"file":"ufli-original-56-the-drive-home-5.webp","end":102,"alt":"The Drive Home, scene 5"},{"file":"ufli-original-56-the-drive-home-6.webp","end":121,"alt":"The Drive Home, scene 6"}]},{"id":"56","type":"supplemental","title":"The Bone","scenes":[{"file":"ufli-supplemental-56-the-bone-1.webp","end":15,"alt":"The Bone, scene 1"},{"file":"ufli-supplemental-56-the-bone-2.webp","end":23,"alt":"The Bone, scene 2"},{"file":"ufli-supplemental-56-the-bone-3.webp","end":43,"alt":"The Bone, scene 3"},{"file":"ufli-supplemental-56-the-bone-4.webp","end":50,"alt":"The Bone, scene 4"},{"file":"ufli-supplemental-56-the-bone-5.webp","end":75,"alt":"The Bone, scene 5"},{"file":"ufli-supplemental-56-the-bone-6.webp","end":88,"alt":"The Bone, scene 6"},{"file":"ufli-supplemental-56-the-bone-7.webp","end":100,"alt":"The Bone, scene 7"},{"file":"ufli-supplemental-56-the-bone-8.webp","end":107,"alt":"The Bone, scene 8"}]},{"id":"57","type":"original","title":"Five Mile Hike","scenes":[{"file":"ufli-original-57-five-mile-hike-1.webp","end":29,"alt":"Five Mile Hike, scene 1"},{"file":"ufli-original-57-five-mile-hike-2.webp","end":35,"alt":"Five Mile Hike, scene 2"},{"file":"ufli-original-57-five-mile-hike-3.webp","end":50,"alt":"Five Mile Hike, scene 3"},{"file":"ufli-original-57-five-mile-hike-4.webp","end":65,"alt":"Five Mile Hike, scene 4"},{"file":"ufli-original-57-five-mile-hike-5.webp","end":79,"alt":"Five Mile Hike, scene 5"},{"file":"ufli-original-57-five-mile-hike-6.webp","end":97,"alt":"Five Mile Hike, scene 6"},{"file":"ufli-original-57-five-mile-hike-7.webp","end":118,"alt":"Five Mile Hike, scene 7"}]},{"id":"57","type":"supplemental","title":"Bash with a Theme","scenes":[{"file":"ufli-supplemental-57-bash-with-a-theme-1.webp","end":34,"alt":"Bash with a Theme, scene 1"},{"file":"ufli-supplemental-57-bash-with-a-theme-2.webp","end":55,"alt":"Bash with a Theme, scene 2"},{"file":"ufli-supplemental-57-bash-with-a-theme-3.webp","end":66,"alt":"Bash with a Theme, scene 3"},{"file":"ufli-supplemental-57-bash-with-a-theme-4.webp","end":87,"alt":"Bash with a Theme, scene 4"},{"file":"ufli-supplemental-57-bash-with-a-theme-5.webp","end":101,"alt":"Bash with a Theme, scene 5"},{"file":"ufli-supplemental-57-bash-with-a-theme-6.webp","end":143,"alt":"Bash with a Theme, scene 6"}]},{"id":"57","type":"supplemental","title":"Make and Take","scenes":[{"file":"ufli-supplemental-57-make-and-take-1.webp","end":30,"alt":"Make and Take, scene 1"},{"file":"ufli-supplemental-57-make-and-take-2.webp","end":59,"alt":"Make and Take, scene 2"},{"file":"ufli-supplemental-57-make-and-take-3.webp","end":76,"alt":"Make and Take, scene 3"},{"file":"ufli-supplemental-57-make-and-take-4.webp","end":97,"alt":"Make and Take, scene 4"},{"file":"ufli-supplemental-57-make-and-take-5.webp","end":113,"alt":"Make and Take, scene 5"},{"file":"ufli-supplemental-57-make-and-take-6.webp","end":123,"alt":"Make and Take, scene 6"},{"file":"ufli-supplemental-57-make-and-take-7.webp","end":148,"alt":"Make and Take, scene 7"}]},{"id":"58","type":"original","title":"June’s Flute","scenes":[{"file":"ufli-original-58-june-s-flute-1.webp","end":22,"alt":"June’s Flute, scene 1"},{"file":"ufli-original-58-june-s-flute-2.webp","end":42,"alt":"June’s Flute, scene 2"},{"file":"ufli-original-58-june-s-flute-3.webp","end":74,"alt":"June’s Flute, scene 3"}]},{"id":"58","type":"supplemental","title":"Dane the Duke","scenes":[{"file":"ufli-supplemental-58-dane-the-duke-1.webp","end":27,"alt":"Dane the Duke, scene 1"},{"file":"ufli-supplemental-58-dane-the-duke-2.webp","end":52,"alt":"Dane the Duke, scene 2"},{"file":"ufli-supplemental-58-dane-the-duke-3.webp","end":87,"alt":"Dane the Duke, scene 3"},{"file":"ufli-supplemental-58-dane-the-duke-4.webp","end":115,"alt":"Dane the Duke, scene 4"},{"file":"ufli-supplemental-58-dane-the-duke-5.webp","end":158,"alt":"Dane the Duke, scene 5"}]},{"id":"59","type":"original","title":"A Cake for Tess","scenes":[{"file":"ufli-original-59-a-cake-for-tess-1.webp","end":32,"alt":"A Cake for Tess, scene 1"},{"file":"ufli-original-59-a-cake-for-tess-2.webp","end":48,"alt":"A Cake for Tess, scene 2"},{"file":"ufli-original-59-a-cake-for-tess-3.webp","end":66,"alt":"A Cake for Tess, scene 3"},{"file":"ufli-original-59-a-cake-for-tess-4.webp","end":85,"alt":"A Cake for Tess, scene 4"},{"file":"ufli-original-59-a-cake-for-tess-5.webp","end":100,"alt":"A Cake for Tess, scene 5"}]},{"id":"59","type":"supplemental","title":"My Wife, Suze","scenes":[{"file":"ufli-supplemental-59-my-wife-suze-1.webp","end":35,"alt":"My Wife, Suze, scene 1"},{"file":"ufli-supplemental-59-my-wife-suze-2.webp","end":52,"alt":"My Wife, Suze, scene 2"},{"file":"ufli-supplemental-59-my-wife-suze-3.webp","end":87,"alt":"My Wife, Suze, scene 3"},{"file":"ufli-supplemental-59-my-wife-suze-4.webp","end":117,"alt":"My Wife, Suze, scene 4"}]},{"id":"59","type":"supplemental","title":"Shane and Tate Hike","scenes":[{"file":"ufli-supplemental-59-shane-and-tate-hike-1.webp","end":36,"alt":"Shane and Tate Hike, scene 1"},{"file":"ufli-supplemental-59-shane-and-tate-hike-2.webp","end":76,"alt":"Shane and Tate Hike, scene 2"},{"file":"ufli-supplemental-59-shane-and-tate-hike-3.webp","end":96,"alt":"Shane and Tate Hike, scene 3"},{"file":"ufli-supplemental-59-shane-and-tate-hike-4.webp","end":115,"alt":"Shane and Tate Hike, scene 4"},{"file":"ufli-supplemental-59-shane-and-tate-hike-5.webp","end":144,"alt":"Shane and Tate Hike, scene 5"},{"file":"ufli-supplemental-59-shane-and-tate-hike-6.webp","end":174,"alt":"Shane and Tate Hike, scene 6"}]},{"id":"60","type":"original","title":"The Mice Can Race","scenes":[{"file":"ufli-original-60-the-mice-can-race-1.webp","end":28,"alt":"The Mice Can Race, scene 1"},{"file":"ufli-original-60-the-mice-can-race-2.webp","end":50,"alt":"The Mice Can Race, scene 2"},{"file":"ufli-original-60-the-mice-can-race-3.webp","end":68,"alt":"The Mice Can Race, scene 3"},{"file":"ufli-original-60-the-mice-can-race-4.webp","end":83,"alt":"The Mice Can Race, scene 4"},{"file":"ufli-original-60-the-mice-can-race-5.webp","end":95,"alt":"The Mice Can Race, scene 5"}]},{"id":"61","type":"original","title":"Pete’s Pet Snake","scenes":[{"file":"ufli-original-61-pete-s-pet-snake-1.webp","end":22,"alt":"Pete’s Pet Snake, scene 1"},{"file":"ufli-original-61-pete-s-pet-snake-2.webp","end":42,"alt":"Pete’s Pet Snake, scene 2"},{"file":"ufli-original-61-pete-s-pet-snake-3.webp","end":80,"alt":"Pete’s Pet Snake, scene 3"}]},{"id":"62","type":"original","title":"June’s Bike Shop","scenes":[{"file":"ufli-original-62-june-s-bike-shop-1.webp","end":29,"alt":"June’s Bike Shop, scene 1"},{"file":"ufli-original-62-june-s-bike-shop-2.webp","end":56,"alt":"June’s Bike Shop, scene 2"},{"file":"ufli-original-62-june-s-bike-shop-3.webp","end":73,"alt":"June’s Bike Shop, scene 3"}]},{"id":"62","type":"supplemental","title":"Dove Love","scenes":[{"file":"ufli-supplemental-62-dove-love-1.webp","end":34,"alt":"Dove Love, scene 1"},{"file":"ufli-supplemental-62-dove-love-2.webp","end":67,"alt":"Dove Love, scene 2"},{"file":"ufli-supplemental-62-dove-love-3.webp","end":109,"alt":"Dove Love, scene 3"}]},{"id":"63","type":"original","title":"Two Foxes","scenes":[{"file":"ufli-original-63-two-foxes-1.webp","end":32,"alt":"Two Foxes, scene 1"},{"file":"ufli-original-63-two-foxes-2.webp","end":60,"alt":"Two Foxes, scene 2"},{"file":"ufli-original-63-two-foxes-3.webp","end":91,"alt":"Two Foxes, scene 3"}]},{"id":"63","type":"supplemental","title":"Benches for the Shop","scenes":[{"file":"ufli-supplemental-63-benches-for-the-shop-1.webp","end":39,"alt":"Benches for the Shop, scene 1"},{"file":"ufli-supplemental-63-benches-for-the-shop-2.webp","end":70,"alt":"Benches for the Shop, scene 2"},{"file":"ufli-supplemental-63-benches-for-the-shop-3.webp","end":113,"alt":"Benches for the Shop, scene 3"}]},{"id":"63","type":"supplemental","title":"The Boxes","scenes":[{"file":"ufli-supplemental-63-the-boxes-1.webp","end":12,"alt":"The Boxes, scene 1"},{"file":"ufli-supplemental-63-the-boxes-2.webp","end":24,"alt":"The Boxes, scene 2"},{"file":"ufli-supplemental-63-the-boxes-3.webp","end":60,"alt":"The Boxes, scene 3"},{"file":"ufli-supplemental-63-the-boxes-4.webp","end":79,"alt":"The Boxes, scene 4"},{"file":"ufli-supplemental-63-the-boxes-5.webp","end":93,"alt":"The Boxes, scene 5"},{"file":"ufli-supplemental-63-the-boxes-6.webp","end":116,"alt":"The Boxes, scene 6"},{"file":"ufli-supplemental-63-the-boxes-7.webp","end":137,"alt":"The Boxes, scene 7"},{"file":"ufli-supplemental-63-the-boxes-8.webp","end":171,"alt":"The Boxes, scene 8"}]},{"id":"64","type":"original","title":"Will the Whale","scenes":[{"file":"ufli-original-64-will-the-whale-1.webp","end":25,"alt":"Will the Whale, scene 1"},{"file":"ufli-original-64-will-the-whale-2.webp","end":53,"alt":"Will the Whale, scene 2"},{"file":"ufli-original-64-will-the-whale-3.webp","end":73,"alt":"Will the Whale, scene 3"},{"file":"ufli-original-64-will-the-whale-4.webp","end":107,"alt":"Will the Whale, scene 4"},{"file":"ufli-original-64-will-the-whale-5.webp","end":132,"alt":"Will the Whale, scene 5"}]},{"id":"64","type":"supplemental","title":"A Get Well Note","scenes":[{"file":"ufli-supplemental-64-a-get-well-note-1.webp","end":16,"alt":"A Get Well Note, scene 1"},{"file":"ufli-supplemental-64-a-get-well-note-2.webp","end":25,"alt":"A Get Well Note, scene 2"},{"file":"ufli-supplemental-64-a-get-well-note-3.webp","end":60,"alt":"A Get Well Note, scene 3"},{"file":"ufli-supplemental-64-a-get-well-note-4.webp","end":77,"alt":"A Get Well Note, scene 4"},{"file":"ufli-supplemental-64-a-get-well-note-5.webp","end":97,"alt":"A Get Well Note, scene 5"},{"file":"ufli-supplemental-64-a-get-well-note-6.webp","end":108,"alt":"A Get Well Note, scene 6"},{"file":"ufli-supplemental-64-a-get-well-note-7.webp","end":133,"alt":"A Get Well Note, scene 7"}]},{"id":"64","type":"supplemental","title":"Brent’s Snacks","scenes":[{"file":"ufli-supplemental-64-brent-s-snacks-1.webp","end":26,"alt":"Brent’s Snacks, scene 1"},{"file":"ufli-supplemental-64-brent-s-snacks-2.webp","end":49,"alt":"Brent’s Snacks, scene 2"},{"file":"ufli-supplemental-64-brent-s-snacks-3.webp","end":78,"alt":"Brent’s Snacks, scene 3"},{"file":"ufli-supplemental-64-brent-s-snacks-4.webp","end":106,"alt":"Brent’s Snacks, scene 4"},{"file":"ufli-supplemental-64-brent-s-snacks-5.webp","end":136,"alt":"Brent’s Snacks, scene 5"}]},{"id":"65","type":"original","title":"We Love Camp","scenes":[{"file":"ufli-original-65-we-love-camp-1.webp","end":26,"alt":"We Love Camp, scene 1"},{"file":"ufli-original-65-we-love-camp-2.webp","end":48,"alt":"We Love Camp, scene 2"},{"file":"ufli-original-65-we-love-camp-3.webp","end":69,"alt":"We Love Camp, scene 3"}]},{"id":"65","type":"supplemental","title":"Packing for the Trip","scenes":[{"file":"ufli-supplemental-65-packing-for-the-trip-1.webp","end":28,"alt":"Packing for the Trip, scene 1"},{"file":"ufli-supplemental-65-packing-for-the-trip-2.webp","end":63,"alt":"Packing for the Trip, scene 2"},{"file":"ufli-supplemental-65-packing-for-the-trip-3.webp","end":83,"alt":"Packing for the Trip, scene 3"},{"file":"ufli-supplemental-65-packing-for-the-trip-4.webp","end":114,"alt":"Packing for the Trip, scene 4"}]},{"id":"65","type":"supplemental","title":"The Best Job For Me","scenes":[{"file":"ufli-supplemental-65-the-best-job-for-me-1.webp","end":45,"alt":"The Best Job For Me, scene 1"},{"file":"ufli-supplemental-65-the-best-job-for-me-2.webp","end":83,"alt":"The Best Job For Me, scene 2"},{"file":"ufli-supplemental-65-the-best-job-for-me-3.webp","end":101,"alt":"The Best Job For Me, scene 3"}]},{"id":"66","type":"original","title":"Jo’s Friend Russ","scenes":[{"file":"ufli-original-66-jo-s-friend-russ-1.webp","end":28,"alt":"Jo’s Friend Russ, scene 1"},{"file":"ufli-original-66-jo-s-friend-russ-2.webp","end":69,"alt":"Jo’s Friend Russ, scene 2"}]},{"id":"66","type":"supplemental","title":"Camping in the Grove","scenes":[{"file":"ufli-supplemental-66-camping-in-the-grove-1.webp","end":17,"alt":"Camping in the Grove, scene 1"},{"file":"ufli-supplemental-66-camping-in-the-grove-2.webp","end":31,"alt":"Camping in the Grove, scene 2"},{"file":"ufli-supplemental-66-camping-in-the-grove-3.webp","end":65,"alt":"Camping in the Grove, scene 3"},{"file":"ufli-supplemental-66-camping-in-the-grove-4.webp","end":88,"alt":"Camping in the Grove, scene 4"},{"file":"ufli-supplemental-66-camping-in-the-grove-5.webp","end":113,"alt":"Camping in the Grove, scene 5"},{"file":"ufli-supplemental-66-camping-in-the-grove-6.webp","end":160,"alt":"Camping in the Grove, scene 6"}]},{"id":"66","type":"supplemental","title":"My Pet Po","scenes":[{"file":"ufli-supplemental-66-my-pet-po-1.webp","end":18,"alt":"My Pet Po, scene 1"},{"file":"ufli-supplemental-66-my-pet-po-2.webp","end":50,"alt":"My Pet Po, scene 2"},{"file":"ufli-supplemental-66-my-pet-po-3.webp","end":81,"alt":"My Pet Po, scene 3"},{"file":"ufli-supplemental-66-my-pet-po-4.webp","end":106,"alt":"My Pet Po, scene 4"},{"file":"ufli-supplemental-66-my-pet-po-5.webp","end":126,"alt":"My Pet Po, scene 5"},{"file":"ufli-supplemental-66-my-pet-po-6.webp","end":142,"alt":"My Pet Po, scene 6"}]},{"id":"67a","type":"original","title":"Mo and the Sandbox","scenes":[{"file":"ufli-original-67a-mo-and-the-sandbox-1.webp","end":34,"alt":"Mo and the Sandbox, scene 1"},{"file":"ufli-original-67a-mo-and-the-sandbox-2.webp","end":65,"alt":"Mo and the Sandbox, scene 2"},{"file":"ufli-original-67a-mo-and-the-sandbox-3.webp","end":93,"alt":"Mo and the Sandbox, scene 3"},{"file":"ufli-original-67a-mo-and-the-sandbox-4.webp","end":125,"alt":"Mo and the Sandbox, scene 4"}]},{"id":"67a","type":"supplemental","title":"Sage and Stepmom Pack Lunch","scenes":[{"file":"ufli-supplemental-67a-sage-and-stepmom-pack-lunch-1.webp","end":29,"alt":"Sage and Stepmom Pack Lunch, scene 1"},{"file":"ufli-supplemental-67a-sage-and-stepmom-pack-lunch-2.webp","end":64,"alt":"Sage and Stepmom Pack Lunch, scene 2"},{"file":"ufli-supplemental-67a-sage-and-stepmom-pack-lunch-3.webp","end":77,"alt":"Sage and Stepmom Pack Lunch, scene 3"},{"file":"ufli-supplemental-67a-sage-and-stepmom-pack-lunch-4.webp","end":99,"alt":"Sage and Stepmom Pack Lunch, scene 4"},{"file":"ufli-supplemental-67a-sage-and-stepmom-pack-lunch-5.webp","end":107,"alt":"Sage and Stepmom Pack Lunch, scene 5"},{"file":"ufli-supplemental-67a-sage-and-stepmom-pack-lunch-6.webp","end":130,"alt":"Sage and Stepmom Pack Lunch, scene 6"},{"file":"ufli-supplemental-67a-sage-and-stepmom-pack-lunch-7.webp","end":184,"alt":"Sage and Stepmom Pack Lunch, scene 7"}]},{"id":"67a","type":"supplemental","title":"The Big Game","scenes":[{"file":"ufli-supplemental-67a-the-big-game-1.webp","end":27,"alt":"The Big Game, scene 1"},{"file":"ufli-supplemental-67a-the-big-game-2.webp","end":52,"alt":"The Big Game, scene 2"},{"file":"ufli-supplemental-67a-the-big-game-3.webp","end":84,"alt":"The Big Game, scene 3"},{"file":"ufli-supplemental-67a-the-big-game-4.webp","end":109,"alt":"The Big Game, scene 4"},{"file":"ufli-supplemental-67a-the-big-game-5.webp","end":145,"alt":"The Big Game, scene 5"}]},{"id":"67b","type":"original","title":"The Rocket Contest","scenes":[{"file":"ufli-original-67b-the-rocket-contest-1.webp","end":33,"alt":"The Rocket Contest, scene 1"},{"file":"ufli-original-67b-the-rocket-contest-2.webp","end":66,"alt":"The Rocket Contest, scene 2"},{"file":"ufli-original-67b-the-rocket-contest-3.webp","end":95,"alt":"The Rocket Contest, scene 3"},{"file":"ufli-original-67b-the-rocket-contest-4.webp","end":103,"alt":"The Rocket Contest, scene 4"}]},{"id":"67b","type":"supplemental","title":"A Sunset Picnic","scenes":[{"file":"ufli-supplemental-67b-a-sunset-picnic-1.webp","end":27,"alt":"A Sunset Picnic, scene 1"},{"file":"ufli-supplemental-67b-a-sunset-picnic-2.webp","end":63,"alt":"A Sunset Picnic, scene 2"},{"file":"ufli-supplemental-67b-a-sunset-picnic-3.webp","end":77,"alt":"A Sunset Picnic, scene 3"},{"file":"ufli-supplemental-67b-a-sunset-picnic-4.webp","end":102,"alt":"A Sunset Picnic, scene 4"},{"file":"ufli-supplemental-67b-a-sunset-picnic-5.webp","end":126,"alt":"A Sunset Picnic, scene 5"}]},{"id":"67b","type":"supplemental","title":"The Game of Tennis","scenes":[{"file":"ufli-supplemental-67b-the-game-of-tennis-1.webp","end":29,"alt":"The Game of Tennis, scene 1"},{"file":"ufli-supplemental-67b-the-game-of-tennis-2.webp","end":63,"alt":"The Game of Tennis, scene 2"},{"file":"ufli-supplemental-67b-the-game-of-tennis-3.webp","end":93,"alt":"The Game of Tennis, scene 3"},{"file":"ufli-supplemental-67b-the-game-of-tennis-4.webp","end":113,"alt":"The Game of Tennis, scene 4"}]},{"id":"68","type":"original","title":"Music Class","scenes":[{"file":"ufli-original-68-music-class-1.webp","end":31,"alt":"Music Class, scene 1"},{"file":"ufli-original-68-music-class-2.webp","end":64,"alt":"Music Class, scene 2"},{"file":"ufli-original-68-music-class-3.webp","end":77,"alt":"Music Class, scene 3"}]},{"id":"68","type":"supplemental","title":"Fun Moments with Noel and Keke","scenes":[{"file":"ufli-supplemental-68-fun-moments-with-noel-and-keke-1.webp","end":32,"alt":"Fun Moments with Noel and Keke, scene 1"},{"file":"ufli-supplemental-68-fun-moments-with-noel-and-keke-2.webp","end":57,"alt":"Fun Moments with Noel and Keke, scene 2"},{"file":"ufli-supplemental-68-fun-moments-with-noel-and-keke-3.webp","end":75,"alt":"Fun Moments with Noel and Keke, scene 3"},{"file":"ufli-supplemental-68-fun-moments-with-noel-and-keke-4.webp","end":94,"alt":"Fun Moments with Noel and Keke, scene 4"},{"file":"ufli-supplemental-68-fun-moments-with-noel-and-keke-5.webp","end":114,"alt":"Fun Moments with Noel and Keke, scene 5"},{"file":"ufli-supplemental-68-fun-moments-with-noel-and-keke-6.webp","end":141,"alt":"Fun Moments with Noel and Keke, scene 6"},{"file":"ufli-supplemental-68-fun-moments-with-noel-and-keke-7.webp","end":172,"alt":"Fun Moments with Noel and Keke, scene 7"}]},{"id":"68","type":"supplemental","title":"The Pumpkin Place","scenes":[{"file":"ufli-supplemental-68-the-pumpkin-place-1.webp","end":30,"alt":"The Pumpkin Place, scene 1"},{"file":"ufli-supplemental-68-the-pumpkin-place-2.webp","end":62,"alt":"The Pumpkin Place, scene 2"},{"file":"ufli-supplemental-68-the-pumpkin-place-3.webp","end":91,"alt":"The Pumpkin Place, scene 3"},{"file":"ufli-supplemental-68-the-pumpkin-place-4.webp","end":117,"alt":"The Pumpkin Place, scene 4"},{"file":"ufli-supplemental-68-the-pumpkin-place-5.webp","end":131,"alt":"The Pumpkin Place, scene 5"},{"file":"ufli-supplemental-68-the-pumpkin-place-6.webp","end":145,"alt":"The Pumpkin Place, scene 6"},{"file":"ufli-supplemental-68-the-pumpkin-place-7.webp","end":177,"alt":"The Pumpkin Place, scene 7"}]},{"id":"69","type":"original","title":"Catching Fish","scenes":[{"file":"ufli-original-69-catching-fish-1.webp","end":25,"alt":"Catching Fish, scene 1"},{"file":"ufli-original-69-catching-fish-2.webp","end":39,"alt":"Catching Fish, scene 2"},{"file":"ufli-original-69-catching-fish-3.webp","end":56,"alt":"Catching Fish, scene 3"},{"file":"ufli-original-69-catching-fish-4.webp","end":77,"alt":"Catching Fish, scene 4"},{"file":"ufli-original-69-catching-fish-5.webp","end":85,"alt":"Catching Fish, scene 5"}]},{"id":"70","type":"original","title":"The Lodge","scenes":[{"file":"ufli-original-70-the-lodge-1.webp","end":38,"alt":"The Lodge, scene 1"},{"file":"ufli-original-70-the-lodge-2.webp","end":71,"alt":"The Lodge, scene 2"},{"file":"ufli-original-70-the-lodge-3.webp","end":109,"alt":"The Lodge, scene 3"}]},{"id":"71","type":"original","title":"Robin and Butch","scenes":[{"file":"ufli-original-71-robin-and-butch-1.webp","end":30,"alt":"Robin and Butch, scene 1"},{"file":"ufli-original-71-robin-and-butch-2.webp","end":53,"alt":"Robin and Butch, scene 2"},{"file":"ufli-original-71-robin-and-butch-3.webp","end":63,"alt":"Robin and Butch, scene 3"},{"file":"ufli-original-71-robin-and-butch-4.webp","end":80,"alt":"Robin and Butch, scene 4"},{"file":"ufli-original-71-robin-and-butch-5.webp","end":95,"alt":"Robin and Butch, scene 5"}]},{"id":"72","type":"original","title":"The Gold Rush","scenes":[{"file":"ufli-original-72-the-gold-rush-1.webp","end":29,"alt":"The Gold Rush, scene 1"},{"file":"ufli-original-72-the-gold-rush-2.webp","end":82,"alt":"The Gold Rush, scene 2"}]},{"id":"72","type":"supplemental","title":"Hide and Find","scenes":[{"file":"ufli-supplemental-72-hide-and-find-1.webp","end":23,"alt":"Hide and Find, scene 1"},{"file":"ufli-supplemental-72-hide-and-find-2.webp","end":39,"alt":"Hide and Find, scene 2"},{"file":"ufli-supplemental-72-hide-and-find-3.webp","end":65,"alt":"Hide and Find, scene 3"},{"file":"ufli-supplemental-72-hide-and-find-4.webp","end":76,"alt":"Hide and Find, scene 4"},{"file":"ufli-supplemental-72-hide-and-find-5.webp","end":101,"alt":"Hide and Find, scene 5"},{"file":"ufli-supplemental-72-hide-and-find-6.webp","end":144,"alt":"Hide and Find, scene 6"},{"file":"ufli-supplemental-72-hide-and-find-7.webp","end":177,"alt":"Hide and Find, scene 7"}]},{"id":"73","type":"original","title":"Plane Race","scenes":[{"file":"ufli-original-73-plane-race-1.webp","end":26,"alt":"Plane Race, scene 1"},{"file":"ufli-original-73-plane-race-2.webp","end":50,"alt":"Plane Race, scene 2"},{"file":"ufli-original-73-plane-race-3.webp","end":72,"alt":"Plane Race, scene 3"},{"file":"ufli-original-73-plane-race-4.webp","end":99,"alt":"Plane Race, scene 4"}]},{"id":"74","type":"original","title":"Lily’s Puppy","scenes":[{"file":"ufli-original-74-lily-s-puppy-1.webp","end":37,"alt":"Lily’s Puppy, scene 1"},{"file":"ufli-original-74-lily-s-puppy-2.webp","end":60,"alt":"Lily’s Puppy, scene 2"},{"file":"ufli-original-74-lily-s-puppy-3.webp","end":86,"alt":"Lily’s Puppy, scene 3"},{"file":"ufli-original-74-lily-s-puppy-4.webp","end":113,"alt":"Lily’s Puppy, scene 4"}]},{"id":"75","type":"original","title":"Maple Fudge","scenes":[{"file":"ufli-original-75-maple-fudge-1.webp","end":39,"alt":"Maple Fudge, scene 1"},{"file":"ufli-original-75-maple-fudge-2.webp","end":66,"alt":"Maple Fudge, scene 2"},{"file":"ufli-original-75-maple-fudge-3.webp","end":77,"alt":"Maple Fudge, scene 3"},{"file":"ufli-original-75-maple-fudge-4.webp","end":96,"alt":"Maple Fudge, scene 4"},{"file":"ufli-original-75-maple-fudge-5.webp","end":108,"alt":"Maple Fudge, scene 5"},{"file":"ufli-original-75-maple-fudge-6.webp","end":128,"alt":"Maple Fudge, scene 6"}]},{"id":"76","type":"original","title":"A Trip to the Jungle","scenes":[{"file":"ufli-original-76-a-trip-to-the-jungle-1.webp","end":38,"alt":"A Trip to the Jungle, scene 1"},{"file":"ufli-original-76-a-trip-to-the-jungle-2.webp","end":74,"alt":"A Trip to the Jungle, scene 2"},{"file":"ufli-original-76-a-trip-to-the-jungle-3.webp","end":101,"alt":"A Trip to the Jungle, scene 3"}]},{"id":"76","type":"supplemental","title":"Henry and the Sock","scenes":[{"file":"ufli-supplemental-76-henry-and-the-sock-1.webp","end":27,"alt":"Henry and the Sock, scene 1"},{"file":"ufli-supplemental-76-henry-and-the-sock-2.webp","end":63,"alt":"Henry and the Sock, scene 2"},{"file":"ufli-supplemental-76-henry-and-the-sock-3.webp","end":91,"alt":"Henry and the Sock, scene 3"},{"file":"ufli-supplemental-76-henry-and-the-sock-4.webp","end":144,"alt":"Henry and the Sock, scene 4"}]},{"id":"77","type":"original","title":"The Garden","scenes":[{"file":"ufli-original-77-the-garden-1.webp","end":37,"alt":"The Garden, scene 1"},{"file":"ufli-original-77-the-garden-2.webp","end":69,"alt":"The Garden, scene 2"},{"file":"ufli-original-77-the-garden-3.webp","end":121,"alt":"The Garden, scene 3"}]},{"id":"78","type":"original","title":"Marvel at the Shore","scenes":[{"file":"ufli-original-78-marvel-at-the-shore-1.webp","end":33,"alt":"Marvel at the Shore, scene 1"},{"file":"ufli-original-78-marvel-at-the-shore-2.webp","end":66,"alt":"Marvel at the Shore, scene 2"},{"file":"ufli-original-78-marvel-at-the-shore-3.webp","end":112,"alt":"Marvel at the Shore, scene 3"}]},{"id":"79","type":"original","title":"Trip to the Market","scenes":[{"file":"ufli-original-79-trip-to-the-market-1.webp","end":39,"alt":"Trip to the Market, scene 1"},{"file":"ufli-original-79-trip-to-the-market-2.webp","end":66,"alt":"Trip to the Market, scene 2"},{"file":"ufli-original-79-trip-to-the-market-3.webp","end":94,"alt":"Trip to the Market, scene 3"},{"file":"ufli-original-79-trip-to-the-market-4.webp","end":112,"alt":"Trip to the Market, scene 4"}]},{"id":"80","type":"original","title":"My Sister’s Fern","scenes":[{"file":"ufli-original-80-my-sister-s-fern-1.webp","end":38,"alt":"My Sister’s Fern, scene 1"},{"file":"ufli-original-80-my-sister-s-fern-2.webp","end":71,"alt":"My Sister’s Fern, scene 2"},{"file":"ufli-original-80-my-sister-s-fern-3.webp","end":96,"alt":"My Sister’s Fern, scene 3"}]},{"id":"81","type":"original","title":"A Turtle can Surf!","scenes":[{"file":"ufli-original-81-a-turtle-can-surf-1.webp","end":38,"alt":"A Turtle can Surf!, scene 1"},{"file":"ufli-original-81-a-turtle-can-surf-2.webp","end":68,"alt":"A Turtle can Surf!, scene 2"},{"file":"ufli-original-81-a-turtle-can-surf-3.webp","end":88,"alt":"A Turtle can Surf!, scene 3"},{"file":"ufli-original-81-a-turtle-can-surf-4.webp","end":116,"alt":"A Turtle can Surf!, scene 4"}]},{"id":"82","type":"original","title":"The Worst Pet Ever","scenes":[{"file":"ufli-original-82-the-worst-pet-ever-1.webp","end":37,"alt":"The Worst Pet Ever, scene 1"},{"file":"ufli-original-82-the-worst-pet-ever-2.webp","end":60,"alt":"The Worst Pet Ever, scene 2"},{"file":"ufli-original-82-the-worst-pet-ever-3.webp","end":86,"alt":"The Worst Pet Ever, scene 3"},{"file":"ufli-original-82-the-worst-pet-ever-4.webp","end":106,"alt":"The Worst Pet Ever, scene 4"},{"file":"ufli-original-82-the-worst-pet-ever-5.webp","end":137,"alt":"The Worst Pet Ever, scene 5"}]},{"id":"82","type":"supplemental","title":"The Nurse Workshop","scenes":[{"file":"ufli-supplemental-82-the-nurse-workshop-1.webp","end":30,"alt":"The Nurse Workshop, scene 1"},{"file":"ufli-supplemental-82-the-nurse-workshop-2.webp","end":44,"alt":"The Nurse Workshop, scene 2"},{"file":"ufli-supplemental-82-the-nurse-workshop-3.webp","end":73,"alt":"The Nurse Workshop, scene 3"},{"file":"ufli-supplemental-82-the-nurse-workshop-4.webp","end":90,"alt":"The Nurse Workshop, scene 4"},{"file":"ufli-supplemental-82-the-nurse-workshop-5.webp","end":109,"alt":"The Nurse Workshop, scene 5"},{"file":"ufli-supplemental-82-the-nurse-workshop-6.webp","end":121,"alt":"The Nurse Workshop, scene 6"}]},{"id":"83","type":"original","title":"Fishing at the Port","scenes":[{"file":"ufli-original-83-fishing-at-the-port-1.webp","end":38,"alt":"Fishing at the Port, scene 1"},{"file":"ufli-original-83-fishing-at-the-port-2.webp","end":69,"alt":"Fishing at the Port, scene 2"},{"file":"ufli-original-83-fishing-at-the-port-3.webp","end":106,"alt":"Fishing at the Port, scene 3"},{"file":"ufli-original-83-fishing-at-the-port-4.webp","end":121,"alt":"Fishing at the Port, scene 4"}]},{"id":"83","type":"supplemental","title":"Backyard Garden","scenes":[{"file":"ufli-supplemental-83-backyard-garden-1.webp","end":33,"alt":"Backyard Garden, scene 1"},{"file":"ufli-supplemental-83-backyard-garden-2.webp","end":68,"alt":"Backyard Garden, scene 2"},{"file":"ufli-supplemental-83-backyard-garden-3.webp","end":101,"alt":"Backyard Garden, scene 3"},{"file":"ufli-supplemental-83-backyard-garden-4.webp","end":145,"alt":"Backyard Garden, scene 4"}]},{"id":"84","type":"original","title":"Sunday Fun","scenes":[{"file":"ufli-original-84-sunday-fun-1.webp","end":32,"alt":"Sunday Fun, scene 1"},{"file":"ufli-original-84-sunday-fun-2.webp","end":66,"alt":"Sunday Fun, scene 2"},{"file":"ufli-original-84-sunday-fun-3.webp","end":92,"alt":"Sunday Fun, scene 3"},{"file":"ufli-original-84-sunday-fun-4.webp","end":142,"alt":"Sunday Fun, scene 4"}]},{"id":"84","type":"supplemental","title":"Playing at the Arcade","scenes":[{"file":"ufli-supplemental-84-playing-at-the-arcade-1.webp","end":31,"alt":"Playing at the Arcade, scene 1"},{"file":"ufli-supplemental-84-playing-at-the-arcade-2.webp","end":51,"alt":"Playing at the Arcade, scene 2"},{"file":"ufli-supplemental-84-playing-at-the-arcade-3.webp","end":64,"alt":"Playing at the Arcade, scene 3"},{"file":"ufli-supplemental-84-playing-at-the-arcade-4.webp","end":88,"alt":"Playing at the Arcade, scene 4"},{"file":"ufli-supplemental-84-playing-at-the-arcade-5.webp","end":109,"alt":"Playing at the Arcade, scene 5"},{"file":"ufli-supplemental-84-playing-at-the-arcade-6.webp","end":137,"alt":"Playing at the Arcade, scene 6"},{"file":"ufli-supplemental-84-playing-at-the-arcade-7.webp","end":159,"alt":"Playing at the Arcade, scene 7"},{"file":"ufli-supplemental-84-playing-at-the-arcade-8.webp","end":165,"alt":"Playing at the Arcade, scene 8"}]},{"id":"85","type":"original","title":"Deep in the Green Forest","scenes":[{"file":"ufli-original-85-deep-in-the-green-forest-1.webp","end":41,"alt":"Deep in the Green Forest, scene 1"},{"file":"ufli-original-85-deep-in-the-green-forest-2.webp","end":79,"alt":"Deep in the Green Forest, scene 2"},{"file":"ufli-original-85-deep-in-the-green-forest-3.webp","end":103,"alt":"Deep in the Green Forest, scene 3"},{"file":"ufli-original-85-deep-in-the-green-forest-4.webp","end":121,"alt":"Deep in the Green Forest, scene 4"},{"file":"ufli-original-85-deep-in-the-green-forest-5.webp","end":171,"alt":"Deep in the Green Forest, scene 5"}]},{"id":"85","type":"supplemental","title":"Jay’s Jeep","scenes":[{"file":"ufli-supplemental-85-jay-s-jeep-1.webp","end":37,"alt":"Jay’s Jeep, scene 1"},{"file":"ufli-supplemental-85-jay-s-jeep-2.webp","end":71,"alt":"Jay’s Jeep, scene 2"},{"file":"ufli-supplemental-85-jay-s-jeep-3.webp","end":102,"alt":"Jay’s Jeep, scene 3"},{"file":"ufli-supplemental-85-jay-s-jeep-4.webp","end":130,"alt":"Jay’s Jeep, scene 4"},{"file":"ufli-supplemental-85-jay-s-jeep-5.webp","end":154,"alt":"Jay’s Jeep, scene 5"},{"file":"ufli-supplemental-85-jay-s-jeep-6.webp","end":178,"alt":"Jay’s Jeep, scene 6"},{"file":"ufli-supplemental-85-jay-s-jeep-7.webp","end":200,"alt":"Jay’s Jeep, scene 7"},{"file":"ufli-supplemental-85-jay-s-jeep-8.webp","end":213,"alt":"Jay’s Jeep, scene 8"}]},{"id":"86","type":"original","title":"A Trip to the Coast","scenes":[{"file":"ufli-original-86-a-trip-to-the-coast-1.webp","end":36,"alt":"A Trip to the Coast, scene 1"},{"file":"ufli-original-86-a-trip-to-the-coast-2.webp","end":67,"alt":"A Trip to the Coast, scene 2"},{"file":"ufli-original-86-a-trip-to-the-coast-3.webp","end":93,"alt":"A Trip to the Coast, scene 3"},{"file":"ufli-original-86-a-trip-to-the-coast-4.webp","end":124,"alt":"A Trip to the Coast, scene 4"}]},{"id":"86","type":"supplemental","title":"The Snowy Coast","scenes":[{"file":"ufli-supplemental-86-the-snowy-coast-1.webp","end":28,"alt":"The Snowy Coast, scene 1"},{"file":"ufli-supplemental-86-the-snowy-coast-2.webp","end":41,"alt":"The Snowy Coast, scene 2"},{"file":"ufli-supplemental-86-the-snowy-coast-3.webp","end":62,"alt":"The Snowy Coast, scene 3"},{"file":"ufli-supplemental-86-the-snowy-coast-4.webp","end":86,"alt":"The Snowy Coast, scene 4"},{"file":"ufli-supplemental-86-the-snowy-coast-5.webp","end":121,"alt":"The Snowy Coast, scene 5"},{"file":"ufli-supplemental-86-the-snowy-coast-6.webp","end":141,"alt":"The Snowy Coast, scene 6"},{"file":"ufli-supplemental-86-the-snowy-coast-7.webp","end":158,"alt":"The Snowy Coast, scene 7"},{"file":"ufli-supplemental-86-the-snowy-coast-8.webp","end":186,"alt":"The Snowy Coast, scene 8"}]},{"id":"87","type":"original","title":"The Right Job","scenes":[{"file":"ufli-original-87-the-right-job-1.webp","end":19,"alt":"The Right Job, scene 1"},{"file":"ufli-original-87-the-right-job-2.webp","end":55,"alt":"The Right Job, scene 2"},{"file":"ufli-original-87-the-right-job-3.webp","end":82,"alt":"The Right Job, scene 3"},{"file":"ufli-original-87-the-right-job-4.webp","end":120,"alt":"The Right Job, scene 4"},{"file":"ufli-original-87-the-right-job-5.webp","end":159,"alt":"The Right Job, scene 5"}]},{"id":"87","type":"supplemental","title":"Night Light","scenes":[{"file":"ufli-supplemental-87-night-light-1.webp","end":33,"alt":"Night Light, scene 1"},{"file":"ufli-supplemental-87-night-light-2.webp","end":57,"alt":"Night Light, scene 2"},{"file":"ufli-supplemental-87-night-light-3.webp","end":88,"alt":"Night Light, scene 3"},{"file":"ufli-supplemental-87-night-light-4.webp","end":121,"alt":"Night Light, scene 4"},{"file":"ufli-supplemental-87-night-light-5.webp","end":154,"alt":"Night Light, scene 5"},{"file":"ufli-supplemental-87-night-light-6.webp","end":177,"alt":"Night Light, scene 6"},{"file":"ufli-supplemental-87-night-light-7.webp","end":193,"alt":"Night Light, scene 7"},{"file":"ufli-supplemental-87-night-light-8.webp","end":212,"alt":"Night Light, scene 8"}]},{"id":"88","type":"original","title":"Aiden’s Goal","scenes":[{"file":"ufli-original-88-aiden-s-goal-1.webp","end":31,"alt":"Aiden’s Goal, scene 1"},{"file":"ufli-original-88-aiden-s-goal-2.webp","end":59,"alt":"Aiden’s Goal, scene 2"},{"file":"ufli-original-88-aiden-s-goal-3.webp","end":75,"alt":"Aiden’s Goal, scene 3"},{"file":"ufli-original-88-aiden-s-goal-4.webp","end":112,"alt":"Aiden’s Goal, scene 4"},{"file":"ufli-original-88-aiden-s-goal-5.webp","end":154,"alt":"Aiden’s Goal, scene 5"},{"file":"ufli-original-88-aiden-s-goal-6.webp","end":175,"alt":"Aiden’s Goal, scene 6"}]}]'),ot=[{id:"35a",title:"Tad’s Cab",concept:"Short A Review (CVC)",sourcePage:4,paragraphs:["Tad has a cab. The cab has lots of mud on it. The cab has lots of dust in it. “The cab looks bad!” said Tad.","He got a bag of rags and a tin of wax. He dips a rag in the wax. The wax gets rid of the mud and dust. “The cab looks rad!” said Tad.","Tad got in the cab. The cab did not go. “Oh no!” said Tad, “I have to get gas!”"],text:`Tad’s Cab

Tad has a cab. The cab has lots of mud on it. The cab has lots of dust in it. “The cab looks bad!” said Tad.
He got a bag of rags and a tin of wax. He dips a rag in the wax. The wax gets rid of the mud and dust. “The cab looks rad!” said Tad.
Tad got in the cab. The cab did not go. “Oh no!” said Tad, “I have to get gas!”`},{id:"35b",title:"A Can of Jam",concept:"Nasalized A Review (an, am)",sourcePage:5,paragraphs:["Vin must get a can of jam. He ran to his pal Tam. “Tam, do you have jam?” Tam had a pan of yams but no jam.","Vin hops in his van. He stops at Nan’s. “Nan, do you have jam?” Nan has a fan and a pet ram but no jam.","Next, Vin asks Gram. “Gram, do you have jam?” “Yes,” said Gram. At last! Vin got his can of jam"],text:`A Can of Jam

Vin must get a can of jam. He ran to his pal Tam. “Tam, do you have jam?” Tam had a pan of yams but no jam.
Vin hops in his van. He stops at Nan’s. “Nan, do you have jam?” Nan has a fan and a pet ram but no jam.
Next, Vin asks Gram. “Gram, do you have jam?” “Yes,” said Gram. At last! Vin got his can of jam`},{id:"35c",title:"A Trip on the Tram",concept:"Short A Advanced Review",sourcePage:6,paragraphs:["Grant plans a trip to see his best pal, Skip. Grant gets a bag. He crams a hat, a book, and pants in the bag. Grant grabs his bag and skips to the tram stop.","The tram is at the stop! Grant gets on the tram. It is six stops to get to Skip. Grant sits and grabs his book from his bag. The tram trip is fast. Grant sees Skip at stop six. The pals have a grand trip."],text:`A Trip on the Tram

Grant plans a trip to see his best pal, Skip. Grant gets a bag. He crams a hat, a book, and pants in the bag. Grant grabs his bag and skips to the tram stop.
The tram is at the stop! Grant gets on the tram. It is six stops to get to Skip. Grant sits and grabs his book from his bag. The tram trip is fast. Grant sees Skip at stop six. The pals have a grand trip.`},{id:"36a",title:"Quiz Sid",concept:"Short I Review",sourcePage:7,paragraphs:["Sid is a fun kid. He has lots of wit. His pals ask him for tips. “What is the best spot to dig?” asks Bim. “In the big pit,” said Sid. “What is the best spot to run?” asks Kit. “On flat land,” said Sid.","His pals quiz him. “What is six plus ten?” asks Liz. “Hmm,” said Sid, “can I have a hint?”"],text:`Quiz Sid

Sid is a fun kid. He has lots of wit. His pals ask him for tips. “What is the best spot to dig?” asks Bim. “In the big pit,” said Sid. “What is the best spot to run?” asks Kit. “On flat land,” said Sid.
His pals quiz him. “What is six plus ten?” asks Liz. “Hmm,” said Sid, “can I have a hint?”`},{id:"36b",title:"Twin Gifts",concept:"Short I Advanced Review",sourcePage:8,paragraphs:["Trip has a gift for his twin, Prim. But the gift has a twist. “I hid the gift,” said Trip. “Can I have a hint?” asks Prim. “No!” Trip grins.","Prim squints. “Is it next to you?” Prim asks. “Yes.” said Trip. Prim jumps and lifts up the gift. “A book!” yips Prim.","Prim flips the book and hugs Trip. “I have the best twin!” said Prim. “No, I do!” said Trip as he grins."],text:`Twin Gifts

Trip has a gift for his twin, Prim. But the gift has a twist. “I hid the gift,” said Trip. “Can I have a hint?” asks Prim. “No!” Trip grins.
Prim squints. “Is it next to you?” Prim asks. “Yes.” said Trip. Prim jumps and lifts up the gift. “A book!” yips Prim.
Prim flips the book and hugs Trip. “I have the best twin!” said Prim. “No, I do!” said Trip as he grins.`},{id:"37a",title:"The Fox and the Frog",concept:"Short O Review",sourcePage:9,paragraphs:["The fox went to the pond to hunt frogs. As the fox ran to the pond, the frogs hid a log. The frogs see the fox, but the fox can not see the frogs.","The fox jumps on top of the log. The frogs do not hop. The fox looks next to the log. The frogs do not hop.","The fox jogs to the next log. Pop! The frogs hop from the log. Plop! The frogs hop into the pond. The fox did not get the frogs. He sobs."],text:`The Fox and the Frog

The fox went to the pond to hunt frogs. As the fox ran to the pond, the frogs hid a log. The frogs see the fox, but the fox can not see the frogs.
The fox jumps on top of the log. The frogs do not hop. The fox looks next to the log. The frogs do not hop.
The fox jogs to the next log. Pop! The frogs hop from the log. Plop! The frogs hop into the pond. The fox did not get the frogs. He sobs.`},{id:"37b",title:"Rob and His Pond",concept:"Short O Advanced Review",sourcePage:10,paragraphs:["Rob is fond of his pond. His pond is big. It is the best spot to cast a rod. Rob stands next to the pond. He sees a blob. A blob can be bad if it clogs up the pond.","Rob gets in his raft to look at the blob. Rob sees it is not a blob, it’s a frog! The frog is big and wet. The wet frog looks at Rob and hops on his raft. Rob gasps! He tilts the raft to get the frog to drop in the pond. The frog flips and flops.","At last, the frog plops in the pond. Rob is glad. He is fond of his pond, but he is not fond of frogs."],text:`Rob and His Pond

Rob is fond of his pond. His pond is big. It is the best spot to cast a rod. Rob stands next to the pond. He sees a blob. A blob can be bad if it clogs up the pond.
Rob gets in his raft to look at the blob. Rob sees it is not a blob, it’s a frog! The frog is big and wet. The wet frog looks at Rob and hops on his raft. Rob gasps! He tilts the raft to get the frog to drop in the pond. The frog flips and flops.
At last, the frog plops in the pond. Rob is glad. He is fond of his pond, but he is not fond of frogs.`},{id:"39a",title:"Dug the Pug",concept:"Short U Review",sourcePage:11,paragraphs:["Dug is a pug. He runs and has fun in the sun. But his bud, Rux, is in a rut. Rux got a cut on his leg.","Dug sees his bud is sad. Dug wags at Rux. “Let’s run in the sun.” Dug and Rux run in the sun.","“I am not in a rut,” said Rux. “I am glad,” said Dug. The pals had fun on the run."],text:`Dug the Pug

Dug is a pug. He runs and has fun in the sun. But his bud, Rux, is in a rut. Rux got a cut on his leg.
Dug sees his bud is sad. Dug wags at Rux. “Let’s run in the sun.” Dug and Rux run in the sun.
“I am not in a rut,” said Rux. “I am glad,” said Dug. The pals had fun on the run.`},{id:"39b",title:"The Mom and Cubs",concept:"Short U Advanced Review",sourcePage:12,paragraphs:["Mom and the cubs sit in the den. At dusk, Mom gets up to hunt. The cubs look glum as Mom hunts.","What did Mom hunt? Mom just hunts bugs and slugs. What did Mom do? Mom dug to get the bugs and slugs. Mom gets a big lump of bugs.","Mom is in the den. The cubs run to Mom. Gulp! The bugs and slugs are yum to the cubs!"],text:`The Mom and Cubs

Mom and the cubs sit in the den. At dusk, Mom gets up to hunt. The cubs look glum as Mom hunts.
What did Mom hunt? Mom just hunts bugs and slugs. What did Mom do? Mom dug to get the bugs and slugs. Mom gets a big lump of bugs.
Mom is in the den. The cubs run to Mom. Gulp! The bugs and slugs are yum to the cubs!`},{id:"40a",title:"Ten Men on a Jet",concept:"Short U Review",sourcePage:13,paragraphs:["Hal has a big red jet. He met ten men. The ten men ask to look at the big red jet. Hal lets the ten men get on the jet.","The men get to sit on the jet. The men get fed on the jet. Yet, the jet did not run. The ten men beg, but Hal can not get the jet to run. He must see if it has gas!"],text:`Ten Men on a Jet

Hal has a big red jet. He met ten men. The ten men ask to look at the big red jet. Hal lets the ten men get on the jet.
The men get to sit on the jet. The men get fed on the jet. Yet, the jet did not run. The ten men beg, but Hal can not get the jet to run. He must see if it has gas!`},{id:"40b",title:"The Sled",concept:"Short E Advanced Review",sourcePage:14,paragraphs:["Fred and Ben have big red sleds. The kids are on a quest to see if the sleds are fast. Fred sits on his sled. The sled is not fast. Ben jumps on his sled. The sled is not fast. The kids cannot get the sleds to be fast.","“I got it!” yelps Fred. “What is it?” asks Ben. Fred runs to the sled and jumps on. The sled is fast as can be! Fred had to be fast to get the sled to be fast.","The kids run and sled, run and sled. Ben looks up and sees the sun set. The kids have to go rest."],text:`The Sled

Fred and Ben have big red sleds. The kids are on a quest to see if the sleds are fast. Fred sits on his sled. The sled is not fast. Ben jumps on his sled. The sled is not fast. The kids cannot get the sleds to be fast.
“I got it!” yelps Fred. “What is it?” asks Ben. Fred runs to the sled and jumps on. The sled is fast as can be! Fred had to be fast to get the sled to be fast.
The kids run and sled, run and sled. Ben looks up and sees the sun set. The kids have to go rest.`},{id:"41a",title:"Nic Runs to the Book",concept:"Short Vowel Review (all)",sourcePage:15,paragraphs:["Nic did not run a lot. If he ran, he got hot. It was not fun to be hot. Nic just sits. If he sits, he is not hot.","Nic sits on the bus. He has a book to look at on the bus. Nic gets to his bus stop. “Oh!” Nic left his book on the bus.","Nic has to run to the bus to get his book. The sun was hot as Nic ran. At the next stop, Nic got on the bus and got his book. It was not fun to run but he was glad to get his book."],text:`Nic Runs to the Book

Nic did not run a lot. If he ran, he got hot. It was not fun to be hot. Nic just sits. If he sits, he is not hot.
Nic sits on the bus. He has a book to look at on the bus. Nic gets to his bus stop. “Oh!” Nic left his book on the bus.
Nic has to run to the bus to get his book. The sun was hot as Nic ran. At the next stop, Nic got on the bus and got his book. It was not fun to run but he was glad to get his book.`},{id:"41a",title:"Mom Has Lots of Jobs",concept:"Short Vowel Review (all)",sourcePage:16,paragraphs:["Mom has lots of jobs. At 7 a.m., Mom jumps on the bed. “Get up, Liv and Vic!” said Mom. “Can you get us OJ and hot buns?” asks Liv. “Yes!” said Mom.","Next, Mom runs the kids to the YMCA. “Look at me! I can hop on the mats,” said Vic. “Look at me! I can run six laps,” said Liv. At 12 p.m., Mom, the kids, and the pups went to the vet. “The pups are fit,” said the vet.","The kids and the pups have fun in the sun and mom looks at the plants. As the sun sets, mom said, “No jobs are left, kids and pups must go to bed.”"],text:`Mom Has Lots of Jobs

Mom has lots of jobs. At 7 a.m., Mom jumps on the bed. “Get up, Liv and Vic!” said Mom. “Can you get us OJ and hot buns?” asks Liv. “Yes!” said Mom.
Next, Mom runs the kids to the YMCA. “Look at me! I can hop on the mats,” said Vic. “Look at me! I can run six laps,” said Liv. At 12 p.m., Mom, the kids, and the pups went to the vet. “The pups are fit,” said the vet.
The kids and the pups have fun in the sun and mom looks at the plants. As the sun sets, mom said, “No jobs are left, kids and pups must go to bed.”`},{id:"41b",title:"Lost on a Run",concept:"Short Vowels Advanced 1",sourcePage:17,paragraphs:["West was at camp. He left his tent to run. He runs his best in the sand at camp. He runs and runs.","In a bit, he stops next to a big log to rest. He looks up and sees he is lost. West ran fast and lost his camp spot. “I have to get to the tent,” he said. He looks at his steps in the sand. Next, he sees the bend he ran past.","In the end, he gets to his tent at camp and did not have to get help."],text:`Lost on a Run

West was at camp. He left his tent to run. He runs his best in the sand at camp. He runs and runs.
In a bit, he stops next to a big log to rest. He looks up and sees he is lost. West ran fast and lost his camp spot. “I have to get to the tent,” he said. He looks at his steps in the sand. Next, he sees the bend he ran past.
In the end, he gets to his tent at camp and did not have to get help.`},{id:"41b",title:"Pet Land",concept:"Short Vowels Advanced 1",sourcePage:18,paragraphs:["Jan and Tom are the best of pals. “Let’s go to Pet Land!” said Jan to Tom. “Pet Land has a lot of pets. It is the best pet spot to get dogs, cats, frogs, and slugs,” said Jan.","The kids step into Pet Land. “What do you see?” asks Jan. “Look! The frogs jump from pad to pad! The frogs are fast!” said Tom. “Look! The dogs do flips! The dogs are fast!” said Jan. “Look! The cats spin and run! The cats are as fast as the dogs!” said Tom.","“Look! Can you spot the slug?” asks Jan. “I see the slug! The slug bends and rests on the log, but the slug is not fast,” said Tom. Pet Land is fun!"],text:`Pet Land

Jan and Tom are the best of pals. “Let’s go to Pet Land!” said Jan to Tom. “Pet Land has a lot of pets. It is the best pet spot to get dogs, cats, frogs, and slugs,” said Jan.
The kids step into Pet Land. “What do you see?” asks Jan. “Look! The frogs jump from pad to pad! The frogs are fast!” said Tom. “Look! The dogs do flips! The dogs are fast!” said Jan. “Look! The cats spin and run! The cats are as fast as the dogs!” said Tom.
“Look! Can you spot the slug?” asks Jan. “I see the slug! The slug bends and rests on the log, but the slug is not fast,” said Tom. Pet Land is fun!`},{id:"41c",title:"Fun on the Mat",concept:"Short Vowels Advanced 2",sourcePage:19,paragraphs:["Kat and Grant are best pals. “Look at that big, red mat!”, said Kat. “I can do splits and flips.” Kat steps on the mat to do a split. “Look at me, Grant!” Kat got up and did a grand flip. Grant gasps and claps at Kat.","Kat asks Grant, “What can you do on the mat?” Grant clasps his hands, jumps up, and flips. Kat claps at Grant.","“Let’s do a stunt!”, said Kat. Grant grabs Kat’s left hand to help do swift flips. Kat lands on the mat. Kat and Grant did it! The pals clap and have a blast on the mat!"],text:`Fun on the Mat

Kat and Grant are best pals. “Look at that big, red mat!”, said Kat. “I can do splits and flips.” Kat steps on the mat to do a split. “Look at me, Grant!” Kat got up and did a grand flip. Grant gasps and claps at Kat.
Kat asks Grant, “What can you do on the mat?” Grant clasps his hands, jumps up, and flips. Kat claps at Grant.
“Let’s do a stunt!”, said Kat. Grant grabs Kat’s left hand to help do swift flips. Kat lands on the mat. Kat and Grant did it! The pals clap and have a blast on the mat!`},{id:"41c",title:"The Hunt",concept:"Short Vowels Advanced 2",sourcePage:20,paragraphs:["Jen and Bronx went on a hunt. “Look at the map”, said Bronx. “Stomp on the end of the log,” said Jen. “I see the top of a bag! Let’s dig it up!” said Bronx. The bag had six gum drops.","Next, the kids went to the pond. “Look past the plant, Bronx. Can you see a bag?” asks Jen. “I see it! A bag is in the nest. It has ten mints!” said Bronx.","Last, the kids went to the big stump. In a snap, Jen said, “I see a plump bag!” Bronx ran a sprint to the bag. It had lots of red hots. “Let’s split the bags,” said Jen. “It’s a grand plan!” said Bronx."],text:`The Hunt

Jen and Bronx went on a hunt. “Look at the map”, said Bronx. “Stomp on the end of the log,” said Jen. “I see the top of a bag! Let’s dig it up!” said Bronx. The bag had six gum drops.
Next, the kids went to the pond. “Look past the plant, Bronx. Can you see a bag?” asks Jen. “I see it! A bag is in the nest. It has ten mints!” said Bronx.
Last, the kids went to the big stump. In a snap, Jen said, “I see a plump bag!” Bronx ran a sprint to the bag. It had lots of red hots. “Let’s split the bags,” said Jen. “It’s a grand plan!” said Bronx.`},{id:"42",title:"The Jazz Class",concept:"FLSZ Spelling Rule",sourcePage:21,paragraphs:["“Jill, do you want to go to a tap class or a jazz class?” asks Bess. “I want to go to a jazz class to do jumps and box steps!” said Jill. Bess adds Jill to Miss Bell’s jazz class.","“Tell your mom the class is at ten,” said Bess, “I will help you stuff your jazz bag.” Jill grabs her red bag. “What do I put in the bag?” asks Jill.","Put in a dress, but no frills. It must fit well. Next, toss in pins for your bun. Last, add your jazz book,” said Bess. “This class will be swell!” said Jill. “The best!” said Bess."],text:`The Jazz Class

“Jill, do you want to go to a tap class or a jazz class?” asks Bess. “I want to go to a jazz class to do jumps and box steps!” said Jill. Bess adds Jill to Miss Bell’s jazz class.
“Tell your mom the class is at ten,” said Bess, “I will help you stuff your jazz bag.” Jill grabs her red bag. “What do I put in the bag?” asks Jill.
Put in a dress, but no frills. It must fit well. Next, toss in pins for your bun. Last, add your jazz book,” said Bess. “This class will be swell!” said Jill. “The best!” said Bess.`},{id:"42",title:"The Dress Mess",concept:"FLSZ Spelling Rule",sourcePage:22,paragraphs:["Steff ran in the grass and fell. “I am OK,” yells Steff. Miss Puff looks at Steff. “You are OK, but your dress is a mess!” “No!” Steff frets, “Mom will fuss if the dress is a mess.” “Do not fret,” said Miss Puff, “I will buff your dress and your mom will not see the mess.”","Miss Puff rubs suds on the dress to get the mess off. Steff looks at the dress and huffs, “You can still see the mess.” “It is not bad,” said Miss Puff, “just a bit of mess left on the cuff.”","Steff sees mom. Mom sees Steff. “What is it?” asks Mom. “The dress!” sniffs Steff, “it is a mess.” Mom looks at the dress. “Do not stress. I can fix the mess. Do you want to help me?” Steff nods. Mom hugs Steff."],text:`The Dress Mess

Steff ran in the grass and fell. “I am OK,” yells Steff. Miss Puff looks at Steff. “You are OK, but your dress is a mess!” “No!” Steff frets, “Mom will fuss if the dress is a mess.” “Do not fret,” said Miss Puff, “I will buff your dress and your mom will not see the mess.”
Miss Puff rubs suds on the dress to get the mess off. Steff looks at the dress and huffs, “You can still see the mess.” “It is not bad,” said Miss Puff, “just a bit of mess left on the cuff.”
Steff sees mom. Mom sees Steff. “What is it?” asks Mom. “The dress!” sniffs Steff, “it is a mess.” Mom looks at the dress. “Do not stress. I can fix the mess. Do you want to help me?” Steff nods. Mom hugs Steff.`},{id:"43",title:"Cliff the Bull",concept:"-all, -oll, -ull",sourcePage:23,paragraphs:["Cliff is a small bull. All Cliff wants to do is go run in the grass on the hills. But in the fall, he must be in a stall. You see, Cliff stomps on the grass and it gets small. He must be in a stall for a bit, so the grass can get tall.","Cliff wants to be in the hills, but I must tell him no. Cliff is mad, so he rolls to hit the stall wall. The wall falls! Cliff runs to the hill. I call to him, but he will not go in the stall. What can I do?"],text:`Cliff the Bull

Cliff is a small bull. All Cliff wants to do is go run in the grass on the hills. But in the fall, he must be in a stall. You see, Cliff stomps on the grass and it gets small. He must be in a stall for a bit, so the grass can get tall.
Cliff wants to be in the hills, but I must tell him no. Cliff is mad, so he rolls to hit the stall wall. The wall falls! Cliff runs to the hill. I call to him, but he will not go in the stall. What can I do?`},{id:"43",title:"The Bull Frog and Troll",concept:"-all, -oll, -ull",sourcePage:24,paragraphs:["A bull frog sits on a big pad in a pond. The bull frog is sad and wants a pal. A troll sits on a hill next to the pond. The troll is sad and wants a pal. Can the bull frog and the troll be pals?","The troll pulls bugs from the tall grass on the hill. The bull frog sees the troll and hops up to him. “Can I see your bugs?” asks the bull frog. The troll grins. “Yes, I have lots of bugs you can look at.”","The troll and the bull frog go up the hill to pull bugs from the tall grass. “You are so fun,” said the troll. “Do you want to be my pal?” “You bet!” said the bull frog. So, the troll and the bull frog got to be pals."],text:`The Bull Frog and Troll

A bull frog sits on a big pad in a pond. The bull frog is sad and wants a pal. A troll sits on a hill next to the pond. The troll is sad and wants a pal. Can the bull frog and the troll be pals?
The troll pulls bugs from the tall grass on the hill. The bull frog sees the troll and hops up to him. “Can I see your bugs?” asks the bull frog. The troll grins. “Yes, I have lots of bugs you can look at.”
The troll and the bull frog go up the hill to pull bugs from the tall grass. “You are so fun,” said the troll. “Do you want to be my pal?” “You bet!” said the bull frog. So, the troll and the bull frog got to be pals.`},{id:"44",title:"Zack’s Trick",concept:"ck /k/",sourcePage:25,paragraphs:["Zack has a black bag. “Do you want to see a trick?” Zack asks his pal Brock. Brock nods. Zack picks up the bag. “Look in the bag and tell me what you see.”","Zack looks in the bag but can not see well. “Quack, quack!” Brock jumps back. “Is it a duck?” Brock asks. “No! It’s not a duck,” says Zack. Brock looks back in the bag. He still can not see well. “Cluck, Cluck!” Brock jumps back. “Is it a chick?” Brock asks. “No! It’s not a chick,” says Zack.","Zack flips the bag and a rock falls in his hand. Brock looks at Zack. “What? It’s just a rock? But what was the quack and the cluck from?” Zack grins and yells, “Quack, quack, cluck, cluck, my trick got you!”"],text:`Zack’s Trick

Zack has a black bag. “Do you want to see a trick?” Zack asks his pal Brock. Brock nods. Zack picks up the bag. “Look in the bag and tell me what you see.”
Zack looks in the bag but can not see well. “Quack, quack!” Brock jumps back. “Is it a duck?” Brock asks. “No! It’s not a duck,” says Zack. Brock looks back in the bag. He still can not see well. “Cluck, Cluck!” Brock jumps back. “Is it a chick?” Brock asks. “No! It’s not a chick,” says Zack.
Zack flips the bag and a rock falls in his hand. Brock looks at Zack. “What? It’s just a rock? But what was the quack and the cluck from?” Zack grins and yells, “Quack, quack, cluck, cluck, my trick got you!”`},{id:"45",title:"Fish in Trash",concept:"sh /sh/",sourcePage:26,paragraphs:["Shep and I go to the pond to skip rocks. As we get to the pond, we are in shock. The pond is full of trash!","“What a mess!” I gag. I see a fish is stuck in mesh from the trash. “We have to help the fish!” I yell. “We will!” Shep yells back.","We dash to the pond in a flash. Shep gets the mesh off the fish. “You are fast!” I gush. The fish swims on and we wish it well. Next, we stash the rest of the trash from the pond in a bag. We pull the bag shut. “Not bad!” Shep grins at me and we go back to skip rocks."],text:`Fish in Trash

Shep and I go to the pond to skip rocks. As we get to the pond, we are in shock. The pond is full of trash!
“What a mess!” I gag. I see a fish is stuck in mesh from the trash. “We have to help the fish!” I yell. “We will!” Shep yells back.
We dash to the pond in a flash. Shep gets the mesh off the fish. “You are fast!” I gush. The fish swims on and we wish it well. Next, we stash the rest of the trash from the pond in a bag. We pull the bag shut. “Not bad!” Shep grins at me and we go back to skip rocks.`},{id:"46",title:"Clams",concept:"Voiced th /th/",sourcePage:27,paragraphs:["Dad put a bag of fresh clams on the shelf. “Do you want to help me shuck the clams?” Dad asks. “That will be fun! Where do you get them from?” asks Nash. “Get your iPad. Let’s look that up on the web,” Dad said. Nash sees a man dig and dig in the wet sand. The man pulls up six small clams. “You find them in the sand!” said Dell. “You got it!” Dad said.","Dad hands Nash a stiff brush. He scrubs the grit off the clam shells. Then, dad helps Nash shuck the clams. Next, Dad drops them in a hot pot. Last, Dad and Nash gulp them up. “Yum! Yum!” they said."],text:`Clams

Dad put a bag of fresh clams on the shelf. “Do you want to help me shuck the clams?” Dad asks. “That will be fun! Where do you get them from?” asks Nash. “Get your iPad. Let’s look that up on the web,” Dad said. Nash sees a man dig and dig in the wet sand. The man pulls up six small clams. “You find them in the sand!” said Dell. “You got it!” Dad said.
Dad hands Nash a stiff brush. He scrubs the grit off the clam shells. Then, dad helps Nash shuck the clams. Next, Dad drops them in a hot pot. Last, Dad and Nash gulp them up. “Yum! Yum!” they said.`},{id:"47",title:"My Sloth Smells!",concept:"Unvoiced th /th/",sourcePage:28,paragraphs:["I have a pet sloth. He is as soft as cloth, but he smells of filth. I have him sit in a lot of baths. But he still smells of filth! If I do the math, this next bath will be his tenth. As he goes in the tub, I add thick suds to help the smell. It did the trick! He smells of fresh grass, not filth.","With the bath in the past, we sit and grab snacks. I had a small plum, and my pet sloth had twigs with buds on them. We were so glad the bad smell left!"],text:`My Sloth Smells!

I have a pet sloth. He is as soft as cloth, but he smells of filth. I have him sit in a lot of baths. But he still smells of filth! If I do the math, this next bath will be his tenth. As he goes in the tub, I add thick suds to help the smell. It did the trick! He smells of fresh grass, not filth.
With the bath in the past, we sit and grab snacks. I had a small plum, and my pet sloth had twigs with buds on them. We were so glad the bad smell left!`},{id:"48",title:"Chimps",concept:"ch /ch/",sourcePage:29,paragraphs:["Chad met up with Chip to go on a walk and talk. As they walk, Chad says, “I just got a book on chimps. It says they munch on ants and plants.”","“Do they run fast?” asks Chad. “Yes, they can run fast in the grass. And they can jump from branch to branch.” “Do they nap?” asks Chad. “Yes! They nap in nests of twigs.”","Chip yells, “I wish I had a chimp! I want a chimp! It can be such fun!” Chad said, “No! Chimps are not pets. They get big and can snap at you.” Chip was sad. “Get a dog!” Chad said with a grin. “Yes, a dog will be a fun pet,” said Chip and he was glad."],text:`Chimps

Chad met up with Chip to go on a walk and talk. As they walk, Chad says, “I just got a book on chimps. It says they munch on ants and plants.”
“Do they run fast?” asks Chad. “Yes, they can run fast in the grass. And they can jump from branch to branch.” “Do they nap?” asks Chad. “Yes! They nap in nests of twigs.”
Chip yells, “I wish I had a chimp! I want a chimp! It can be such fun!” Chad said, “No! Chimps are not pets. They get big and can snap at you.” Chip was sad. “Get a dog!” Chad said with a grin. “Yes, a dog will be a fun pet,” said Chip and he was glad.`},{id:"49",title:"The Brick Shop",concept:"Digraphs Review 1",sourcePage:30,paragraphs:["Thad and Dell walk in to the brick shop. In the brick shop, bricks can be lots of stuff, not just bricks. “Look at all of the bricks in the bins!” says Dell, “The big red bricks can be a ship.”","“The small tan bricks can be a cat. The small black bricks can be a rat. The cat can run with the rat.” says Thad.","Dell and Thad pick their bricks from the bins. Then, the kids look up at the clock. The hands are at 12. “Grab your bricks and your cash, Thad. We do not want to miss lunch at the crab shack!” said Dell.","“This was fun!” said Thad. “The best!” said Dell."],text:`The Brick Shop

Thad and Dell walk in to the brick shop. In the brick shop, bricks can be lots of stuff, not just bricks. “Look at all of the bricks in the bins!” says Dell, “The big red bricks can be a ship.”
“The small tan bricks can be a cat. The small black bricks can be a rat. The cat can run with the rat.” says Thad.
Dell and Thad pick their bricks from the bins. Then, the kids look up at the clock. The hands are at 12. “Grab your bricks and your cash, Thad. We do not want to miss lunch at the crab shack!” said Dell.
“This was fun!” said Thad. “The best!” said Dell.`},{id:"49",title:"We Like to Shop",concept:"Digraphs Review 1",sourcePage:31,paragraphs:["“Chet, do you want to go to the mall?” asks Trish. “Yes! The mall has the best shops. We can chit-chat as we walk,” said Chet.","Trish and Chet stop at the clock shop. Tick- tock go the clocks. Chet looks at the black clock on the wall. Next, they stop at the Snack Shack for lunch. They split fish sticks and chips.","“What do you want to do next?” asks Chet. “We can walk to the book shop,” says Trish. Chet picks a book on shells and Trish goes with a book on trucks. Trish and Chet sit on a bench with their books. What fun it is to shop at the mall with a pal!"],text:`We Like to Shop

“Chet, do you want to go to the mall?” asks Trish. “Yes! The mall has the best shops. We can chit-chat as we walk,” said Chet.
Trish and Chet stop at the clock shop. Tick- tock go the clocks. Chet looks at the black clock on the wall. Next, they stop at the Snack Shack for lunch. They split fish sticks and chips.
“What do you want to do next?” asks Chet. “We can walk to the book shop,” says Trish. Chet picks a book on shells and Trish goes with a book on trucks. Trish and Chet sit on a bench with their books. What fun it is to shop at the mall with a pal!`},{id:"50",title:"The Test",concept:"wh /w/, ph /f/",sourcePage:32,paragraphs:["“We have a math test!” said Miss Phan. “I had the book with me, but I did not look at it!” I tell Cass. “You are a whiz! You will do well!” Cass says as she whacks me on the back with a grin. I shrug at Cass. “I will have to do the test on a whim!”","Miss Phan drops the test on the desk and says, “Do not talk when you have a test.” I grab the test and look at it. I see a graph. I see which box I should check. I can see what I must do next. All in all, I should do well. I am a whiz at math. Cass said so!"],text:`The Test

“We have a math test!” said Miss Phan. “I had the book with me, but I did not look at it!” I tell Cass. “You are a whiz! You will do well!” Cass says as she whacks me on the back with a grin. I shrug at Cass. “I will have to do the test on a whim!”
Miss Phan drops the test on the desk and says, “Do not talk when you have a test.” I grab the test and look at it. I see a graph. I see which box I should check. I can see what I must do next. All in all, I should do well. I am a whiz at math. Cass said so!`},{id:"51",title:"Ping-Pong",concept:"ng /ŋ/",sourcePage:33,paragraphs:["Bing is a big fan of Ping-Pong. He brings a Ping-Pong set to hang with Cliff. Bing swung at the Ping-Pong ball. He did not miss. He hit the ball with a whack. Cliff did not have that luck. Cliff swung at the ball, but it was a swing and a miss.","Bing has a tip for Cliff, “you should pull your hand back when you swing.” Cliff pulls his hand back. He hits the ball, but it goes long. The ball hits the wall with a crash. “I can swing a golf club, but I cannot swing this thing!” said Cliff. “Then let’s golf!” says Bing."],text:`Ping-Pong

Bing is a big fan of Ping-Pong. He brings a Ping-Pong set to hang with Cliff. Bing swung at the Ping-Pong ball. He did not miss. He hit the ball with a whack. Cliff did not have that luck. Cliff swung at the ball, but it was a swing and a miss.
Bing has a tip for Cliff, “you should pull your hand back when you swing.” Cliff pulls his hand back. He hits the ball, but it goes long. The ball hits the wall with a crash. “I can swing a golf club, but I cannot swing this thing!” said Cliff. “Then let’s golf!” says Bing.`},{id:"52",title:"The Prank",concept:"ng /ŋ/ (as in nk)",sourcePage:34,paragraphs:["Link sees Gronk’s cup of milk on his desk. Link thinks, “I want to pull a prank on Gronk.” So Link adds a bit of broth to Gronk’s cup.","When Gronk gets back to his desk he drinks a big gulp from his cup. Gronk blinks. He looks a bit pink. “This milk stinks!” he thinks.","Link winks at Gronk. “What did you do, Link?” yells Gronk. “It’s a broth milk mix,” says Link as he cracks up! Gronk huffs then cracks a grin. “I could be mad but that was a fun prank.” “Thanks!” says Link, “let me get your cup, I will grab you a fresh drink. No broth!”"],text:`The Prank

Link sees Gronk’s cup of milk on his desk. Link thinks, “I want to pull a prank on Gronk.” So Link adds a bit of broth to Gronk’s cup.
When Gronk gets back to his desk he drinks a big gulp from his cup. Gronk blinks. He looks a bit pink. “This milk stinks!” he thinks.
Link winks at Gronk. “What did you do, Link?” yells Gronk. “It’s a broth milk mix,” says Link as he cracks up! Gronk huffs then cracks a grin. “I could be mad but that was a fun prank.” “Thanks!” says Link, “let me get your cup, I will grab you a fresh drink. No broth!”`},{id:"53",title:"Thrift Thrills",concept:"Digraphs Review 2",sourcePage:35,paragraphs:["Rich wants to shop at the mall. Rich picks up the phone to call his mom. “Mom, can we go to the mall?”, asks Rich. “Yes, I think we can go to the mall and thrift for stuff!”, said his mom. “What is thrift?”, asks Rich. “We can shop for lots of things but not spend lots of funds!”, said Mom. “That would be fun!” said Rich. His mom picks him up at home and they go to the mall.","They walk into the thrift spot. They see a stack of pants and a rack of belts. Rich asks his mom, “Do you want this?”. His mom nods, “Yes! Thank you, Rich!”. Rich and his mom fill up the bags with the things they thrift. “I did not think we could get this much!”, said Rich. “You can when you thrift!” said Mom. “It is a thrill to get a lot of stuff!”, said Rich."],text:`Thrift Thrills

Rich wants to shop at the mall. Rich picks up the phone to call his mom. “Mom, can we go to the mall?”, asks Rich. “Yes, I think we can go to the mall and thrift for stuff!”, said his mom. “What is thrift?”, asks Rich. “We can shop for lots of things but not spend lots of funds!”, said Mom. “That would be fun!” said Rich. His mom picks him up at home and they go to the mall.
They walk into the thrift spot. They see a stack of pants and a rack of belts. Rich asks his mom, “Do you want this?”. His mom nods, “Yes! Thank you, Rich!”. Rich and his mom fill up the bags with the things they thrift. “I did not think we could get this much!”, said Rich. “You can when you thrift!” said Mom. “It is a thrill to get a lot of stuff!”, said Rich.`},{id:"53",title:"Ping and Tink",concept:"Digraphs Review 2",sourcePage:36,paragraphs:["Ping and Tink are in Miss Lang’s class. “What would you like to do, Ping?” asks Tink. “Let me think. I want to do stamps. Can you bring them to me?” asks Ping. Tink gets the stamps with the ink pads. “I have the stamps plus a tub of felt tip pens,” says Tink. “I will get the blank books from the shelf,” says Ping.","“What should we stamp in our books?” asks Tink. “Let’s stamp what we wish for. I wish I had six dogs,” says Ping. “I wish I could go to a brick shop. I would get bins and bins of bricks,” says Tink. The kids stamp and stamp. Then, Ping looks sad. “This is a big mess! The dogs look mad! Can you help me, Tink?” Tink stamps on Ping’s book. “There you go! The dogs are glad.” “Thank you so much! You are the best pal!” says Ping."],text:`Ping and Tink

Ping and Tink are in Miss Lang’s class. “What would you like to do, Ping?” asks Tink. “Let me think. I want to do stamps. Can you bring them to me?” asks Ping. Tink gets the stamps with the ink pads. “I have the stamps plus a tub of felt tip pens,” says Tink. “I will get the blank books from the shelf,” says Ping.
“What should we stamp in our books?” asks Tink. “Let’s stamp what we wish for. I wish I had six dogs,” says Ping. “I wish I could go to a brick shop. I would get bins and bins of bricks,” says Tink. The kids stamp and stamp. Then, Ping looks sad. “This is a big mess! The dogs look mad! Can you help me, Tink?” Tink stamps on Ping’s book. “There you go! The dogs are glad.” “Thank you so much! You are the best pal!” says Ping.`},{id:"54",title:"The Lost Case",concept:"a_e /ā/",sourcePage:37,paragraphs:["Chase has a gift from his dad. It is a black case with a red lock. He can lock his things in the case so they are safe. He drops the case by the gate in the sun. Then he goes to snack on his grapes.","When Chase goes back to the gate, he can not find the case. “Who would take this case?” says Chase. His sis, Mave, waves from the path to the gate.","“Did you take the case Dad gave me?” Chase asks Mave. “No!” Mave said with a shake. “This is not a game!” Chase states. “I did not take the case!” Mave yells.","Mom walks up to them. “What is it?” “Mave hid the case dad gave me, and she will not tell me where it is.” said Chase. “I did not take the case! This is just a tale from Chase!” said Mave.","Mom takes a look at Chase and grins. “Chase, what Mave said is not fake. I have the case. It is in the shade so it would not fade in the sun.”","“See!” says Mave, “I would not take your case.” “I made a mess of this,” said Chase. Mave hugs Chase. Chase hugs Mave back. Mom, Chase, and Mave go sit in the shade with Chase’s case."],text:`The Lost Case

Chase has a gift from his dad. It is a black case with a red lock. He can lock his things in the case so they are safe. He drops the case by the gate in the sun. Then he goes to snack on his grapes.
When Chase goes back to the gate, he can not find the case. “Who would take this case?” says Chase. His sis, Mave, waves from the path to the gate.
“Did you take the case Dad gave me?” Chase asks Mave. “No!” Mave said with a shake. “This is not a game!” Chase states. “I did not take the case!” Mave yells.
Mom walks up to them. “What is it?” “Mave hid the case dad gave me, and she will not tell me where it is.” said Chase. “I did not take the case! This is just a tale from Chase!” said Mave.
Mom takes a look at Chase and grins. “Chase, what Mave said is not fake. I have the case. It is in the shade so it would not fade in the sun.”
“See!” says Mave, “I would not take your case.” “I made a mess of this,” said Chase. Mave hugs Chase. Chase hugs Mave back. Mom, Chase, and Mave go sit in the shade with Chase’s case.`},{id:"55",title:"Let’s Go on a Bike Ride",concept:"i_e",sourcePage:38,paragraphs:["Blake and Mike plan to go on a long bike ride. They want to go fast to save time. “We could bring my kite and have fun with it”, said Blake. “I like that!” said Mike.","They bike up the wide hill. “Let’s ride up fast!” said Blake. “Yes, we have a mile left to go,” said Mike. “Look!” said Blake. Blake and Mike pass by five kids on bikes. They are on a bike ride up the same hill. “Fast, fast, fast! We want to save time for fun with the kite!” said Blake.","Oh no! They crash into a shrub. “Help!” whines Mike. Blake helps Mike get back on his bike. “Thanks. You are such a pal!” said Mike. “This is quite a bike ride!” said Blake. “What a thrill!” said Mike. Blake and Mike ride to the top of the hill with their kite in hand. Blake and Mike had lots of fun!"],text:`Let’s Go on a Bike Ride

Blake and Mike plan to go on a long bike ride. They want to go fast to save time. “We could bring my kite and have fun with it”, said Blake. “I like that!” said Mike.
They bike up the wide hill. “Let’s ride up fast!” said Blake. “Yes, we have a mile left to go,” said Mike. “Look!” said Blake. Blake and Mike pass by five kids on bikes. They are on a bike ride up the same hill. “Fast, fast, fast! We want to save time for fun with the kite!” said Blake.
Oh no! They crash into a shrub. “Help!” whines Mike. Blake helps Mike get back on his bike. “Thanks. You are such a pal!” said Mike. “This is quite a bike ride!” said Blake. “What a thrill!” said Mike. Blake and Mike ride to the top of the hill with their kite in hand. Blake and Mike had lots of fun!`},{id:"56",title:"The Bone",concept:"o_e /ō/",sourcePage:39,paragraphs:["The phone rang. Cole woke in bed and sat up. “Who is it?” asks Cole. “It’s mom. Can you help me?” “With what?” asks Cole. “I went to get the bone for Stone, the pup, but it fell in a hole!” said Mom. “I can help!” said Cole.","Cole drove to Mom’s home as quick as he could to get the bone for Stone. “The bone is white. It got stuck in there!” said Mom. Cole dove in the hole to get the bone. Mom froze. Did Cole save Stone’s bone? Yes! Cole got the bone for Stone. “Thank you so much, Cole!” said Mom."],text:`The Bone

The phone rang. Cole woke in bed and sat up. “Who is it?” asks Cole. “It’s mom. Can you help me?” “With what?” asks Cole. “I went to get the bone for Stone, the pup, but it fell in a hole!” said Mom. “I can help!” said Cole.
Cole drove to Mom’s home as quick as he could to get the bone for Stone. “The bone is white. It got stuck in there!” said Mom. Cole dove in the hole to get the bone. Mom froze. Did Cole save Stone’s bone? Yes! Cole got the bone for Stone. “Thank you so much, Cole!” said Mom.`},{id:"57",title:"Make and Take",concept:"VCe Review 1; e_e /ē/",sourcePage:40,paragraphs:["Blaze and Slone are in a make and take class. Blaze looks at the list of things to make. “I would like to glitz up a frame. What do you want to do, Slone?”","Slone looks at the list. “I would like to glaze a cake,” she says, “Do we have time to do these things?” “I think we do. Let’s sit here on this bench,” Blaze adds.","Slone grabs the cake kit. She goes with a white and pink theme. She frosts the cake white. Then she pipes pink roses on the top. Blaze grabs the frame kit. They stick glass stones on the frame. Then they add shells.","“The frame looks fab!” said Slone. “The cake looks grand!” said Blaze. Slone hands the cake to Blaze. “A gift for you,” she says with a smile. Blaze grins back and gifts Slone the frame."],text:`Make and Take

Blaze and Slone are in a make and take class. Blaze looks at the list of things to make. “I would like to glitz up a frame. What do you want to do, Slone?”
Slone looks at the list. “I would like to glaze a cake,” she says, “Do we have time to do these things?” “I think we do. Let’s sit here on this bench,” Blaze adds.
Slone grabs the cake kit. She goes with a white and pink theme. She frosts the cake white. Then she pipes pink roses on the top. Blaze grabs the frame kit. They stick glass stones on the frame. Then they add shells.
“The frame looks fab!” said Slone. “The cake looks grand!” said Blaze. Slone hands the cake to Blaze. “A gift for you,” she says with a smile. Blaze grins back and gifts Slone the frame.`},{id:"57",title:"Bash with a Theme",concept:"VCe Review 1; e_e /ē/",sourcePage:41,paragraphs:["Steve wants to have a big bash with a theme. He asks his pal Cade to do it with him. Steve said, “Let’s use this twine to make nine spheres.” “Yes! We can make them look like globes.” says Cade. “Do you think we have time to make a dome cake?” ask Steve. “Yes! We can make it shine like the sun!” Cade states. “My, my, that would be quite a fine cake for the theme!”","“Would you like it if Mike came?” asks Steve. “I could call him on the phone.” “Yes, tell him the date. He likes a fun theme” says Cade. On the date of the bash, Mike got on his bike and rode to Steve’s home. The mates had quite the time at the bash with the theme! What do you think the theme was?"],text:`Bash with a Theme

Steve wants to have a big bash with a theme. He asks his pal Cade to do it with him. Steve said, “Let’s use this twine to make nine spheres.” “Yes! We can make them look like globes.” says Cade. “Do you think we have time to make a dome cake?” ask Steve. “Yes! We can make it shine like the sun!” Cade states. “My, my, that would be quite a fine cake for the theme!”
“Would you like it if Mike came?” asks Steve. “I could call him on the phone.” “Yes, tell him the date. He likes a fun theme” says Cade. On the date of the bash, Mike got on his bike and rode to Steve’s home. The mates had quite the time at the bash with the theme! What do you think the theme was?`},{id:"58",title:"Dane the Duke",concept:"u_e /ū/, /yū/",sourcePage:42,paragraphs:["Once there was a fine duke. His name was Dane. Dane was not the same as the rest of the dukes in his land. Dane was the one duke that was a bit odd. Dane chose to ride a mule. The rest of the dukes did not ride mules. When Dane sat on his throne, he would hum tunes. The rest of the dukes did not hum tunes on their thrones. The dukes were all rude to Dane for his mules and his tunes. Yet, Dane was not rude to them.","Once, a duke fell off his bike in a sand dune. Dane was the one who gave the duke a hand. When the duke got up, he said thank you to Dane. “I can see what a brave pal you are,” said the duke. We should not be so rude to you. “Thanks,” said Dane, “would you like a ride home on my mule?”"],text:`Dane the Duke

Once there was a fine duke. His name was Dane. Dane was not the same as the rest of the dukes in his land. Dane was the one duke that was a bit odd. Dane chose to ride a mule. The rest of the dukes did not ride mules. When Dane sat on his throne, he would hum tunes. The rest of the dukes did not hum tunes on their thrones. The dukes were all rude to Dane for his mules and his tunes. Yet, Dane was not rude to them.
Once, a duke fell off his bike in a sand dune. Dane was the one who gave the duke a hand. When the duke got up, he said thank you to Dane. “I can see what a brave pal you are,” said the duke. We should not be so rude to you. “Thanks,” said Dane, “would you like a ride home on my mule?”`},{id:"59",title:"Shane and Tate Hike",concept:"VCe Review 2",sourcePage:43,paragraphs:["Shane and Tate like to go for hikes in the grove. They like to hike as the sun sets. Once, they went for a hike and came back with quite the tale.","They were a mile into the hike when Shane said they should take a rest. “If we stop, we will be home late,” said Tate with a wise tone. “It is not that late yet,” said Shane with a wave. “I vote we rest.” “Fine,” said Tate, “but just for a bit.”","Shane and Tate sat on a pine log. Just then, Shane felt a poke on his leg. He rose with a shock. The poke was a sting! “Get up,” yells Shane, “we sat in a hive!” Tate and Shane sprint from the hive. They did not stop til they got to the end of the hike. Tate and Shane huff and puff as they walk back home from their hike. Shane lifts his pant leg and looks at his sting. “So much for a nice rest.”"],text:`Shane and Tate Hike

Shane and Tate like to go for hikes in the grove. They like to hike as the sun sets. Once, they went for a hike and came back with quite the tale.
They were a mile into the hike when Shane said they should take a rest. “If we stop, we will be home late,” said Tate with a wise tone. “It is not that late yet,” said Shane with a wave. “I vote we rest.” “Fine,” said Tate, “but just for a bit.”
Shane and Tate sat on a pine log. Just then, Shane felt a poke on his leg. He rose with a shock. The poke was a sting! “Get up,” yells Shane, “we sat in a hive!” Tate and Shane sprint from the hive. They did not stop til they got to the end of the hike. Tate and Shane huff and puff as they walk back home from their hike. Shane lifts his pant leg and looks at his sting. “So much for a nice rest.”`},{id:"59",title:"My Wife, Suze",concept:"VCe Review 2",sourcePage:44,paragraphs:["My wife, Suze, was once a cute bride. On the eve we wed, Suze chose to standby my side as my date for life. We ate lime cake with my best mates. We got nine gifts. One mate gave us a rose vase. We had quite a fine time! At the end of the bash, we gave one last wave to the mates.","Next, we rode home in a fine white truck. We sat close while we spoke of the fun time we had. We still have that white truck. When I ride in it, I smile and think of that time with pride. I was wise to make Suze my bride for life!"],text:`My Wife, Suze

My wife, Suze, was once a cute bride. On the eve we wed, Suze chose to standby my side as my date for life. We ate lime cake with my best mates. We got nine gifts. One mate gave us a rose vase. We had quite a fine time! At the end of the bash, we gave one last wave to the mates.
Next, we rode home in a fine white truck. We sat close while we spoke of the fun time we had. We still have that white truck. When I ride in it, I smile and think of that time with pride. I was wise to make Suze my bride for life!`},{id:"62",title:"Dove Love",concept:"VCe Review 3, VCe Exceptions",sourcePage:45,paragraphs:["I have some doves that live by my home. I love to give the doves some white rice as a snack. I sit on the bench and toss rice in the grass. Some have come close to me as they munch on their rice. They like to come close when I sit still. Once, one of the doves sat by my side while he ate.","When they are done with their snacks, they take their place back on the line by my home. Then they flock to the nests where they live. If they could talk, I think they would thank me. I just love those doves!"],text:`Dove Love

I have some doves that live by my home. I love to give the doves some white rice as a snack. I sit on the bench and toss rice in the grass. Some have come close to me as they munch on their rice. They like to come close when I sit still. Once, one of the doves sat by my side while he ate.
When they are done with their snacks, they take their place back on the line by my home. Then they flock to the nests where they live. If they could talk, I think they would thank me. I just love those doves!`},{id:"63",title:"Benches for the Shop",concept:"-es",sourcePage:46,paragraphs:["Chase and Kate have skills with axes. They can use their axes to chop and slice and make nice things. Their bosses ask them to use their axes to make two benches for their shop. Chase and Kate grab their glasses to be safe. Chase slashes up a slab of pine with his ax. Kate makes frames for the benches and then they add the legs.","Kate brushes the dust off the benches and Chase rushes to bag up the trash. They are all done. Kate does not think the benches look bad at all. Their bosses love the benches and ask if they can make a shelf next."],text:`Benches for the Shop

Chase and Kate have skills with axes. They can use their axes to chop and slice and make nice things. Their bosses ask them to use their axes to make two benches for their shop. Chase and Kate grab their glasses to be safe. Chase slashes up a slab of pine with his ax. Kate makes frames for the benches and then they add the legs.
Kate brushes the dust off the benches and Chase rushes to bag up the trash. They are all done. Kate does not think the benches look bad at all. Their bosses love the benches and ask if they can make a shelf next.`},{id:"63",title:"The Boxes",concept:"-es",sourcePage:47,paragraphs:["“Brice, can you help me?” calls dad. Brice looks up. He sees two boxes. “What can I help you with?” asks Brice. “We have to look at the stuff in these boxes to see what we can get rid of.” Dad hands a box to Brice. “You look in this one and I will look in that one.”","Brice looks in his box. He sees some of his mom’s dresses. “Dad, does mom still want these dresses?” “Let’s ask. Set those dresses to the side.” Brice looks back in the box. He sees a set of dishes. “Dad, should we toss these dishes?” “No, I like those.” said dad, “Set them to the side.”","Brice sees one last thing in the box. It’s a set of glasses. “Dad, should we get rid of these glasses?” “No, we can’t get rid of those, they match the dishes. Set them to the side.” Brice taps his hand to his face and grins. “Dad, we did not get rid of one thing!”"],text:`The Boxes

“Brice, can you help me?” calls dad. Brice looks up. He sees two boxes. “What can I help you with?” asks Brice. “We have to look at the stuff in these boxes to see what we can get rid of.” Dad hands a box to Brice. “You look in this one and I will look in that one.”
Brice looks in his box. He sees some of his mom’s dresses. “Dad, does mom still want these dresses?” “Let’s ask. Set those dresses to the side.” Brice looks back in the box. He sees a set of dishes. “Dad, should we toss these dishes?” “No, I like those.” said dad, “Set them to the side.”
Brice sees one last thing in the box. It’s a set of glasses. “Dad, should we get rid of these glasses?” “No, we can’t get rid of those, they match the dishes. Set them to the side.” Brice taps his hand to his face and grins. “Dad, we did not get rid of one thing!”`},{id:"64",title:"Brent’s Snacks",concept:"-ed",sourcePage:48,paragraphs:["Brent loves snacks. His dad packed him many things that filled up his lunch bag. Brent crunched and chomped on his snacks at lunch. As he munched, Brent looked at his mates. They did not have any snacks. They looked like they wanted some of his snacks.","Brent does not like to give up his snacks. His dad hinted that he should check to see if his mates wanted any. Brent just grunted at his dad. Brent’s dad added two snacks to his bag just in case.","Brent looked at the two snacks and called to his mates. He asked if they wanted any. The mates said “YES!” Brent handed them the frosted snacks. They chanted, “Many thanks, Brent!” Brent was shocked that it felt so nice to give his snacks to his mates."],text:`Brent’s Snacks

Brent loves snacks. His dad packed him many things that filled up his lunch bag. Brent crunched and chomped on his snacks at lunch. As he munched, Brent looked at his mates. They did not have any snacks. They looked like they wanted some of his snacks.
Brent does not like to give up his snacks. His dad hinted that he should check to see if his mates wanted any. Brent just grunted at his dad. Brent’s dad added two snacks to his bag just in case.
Brent looked at the two snacks and called to his mates. He asked if they wanted any. The mates said “YES!” Brent handed them the frosted snacks. They chanted, “Many thanks, Brent!” Brent was shocked that it felt so nice to give his snacks to his mates.`},{id:"64",title:"A Get Well Note",concept:"-ed",sourcePage:49,paragraphs:["Miss Hall called the names on the class list, “Jane.” “Here!” “Quin.” “Here!” “Hope, Hope?” “She is still at home sick. She has a stuffed up nose, and a flushed face,” said Tate.","Quin asked, “Can we make Hope a get well note?” Luke added, “Let’s bring Hope a stuffed dog as a get well gift.” “That is a fine plan,” said Miss Hall.","“What should we write in the note?” asked Jane. The kids looked at Miss Hall for help. Miss Hall said, “To Hope. We want you to get well fast. We send you lots of hugs. We miss you. Best wishes. From, Miss Hall’s class.” Tate said, “You rocked it, Miss Hall!” The kids all missed Hope. They were pumped to send the note and gift."],text:`A Get Well Note

Miss Hall called the names on the class list, “Jane.” “Here!” “Quin.” “Here!” “Hope, Hope?” “She is still at home sick. She has a stuffed up nose, and a flushed face,” said Tate.
Quin asked, “Can we make Hope a get well note?” Luke added, “Let’s bring Hope a stuffed dog as a get well gift.” “That is a fine plan,” said Miss Hall.
“What should we write in the note?” asked Jane. The kids looked at Miss Hall for help. Miss Hall said, “To Hope. We want you to get well fast. We send you lots of hugs. We miss you. Best wishes. From, Miss Hall’s class.” Tate said, “You rocked it, Miss Hall!” The kids all missed Hope. They were pumped to send the note and gift.`},{id:"65",title:"The Best Job For Me",concept:"-ing",sourcePage:50,paragraphs:["I have a job selling plants, but I do not like it much. I have been thinking of looking for a job in singing and acting. I have been selling plants a long time, but it is not my calling. I want to sing and act on a stage.","I do a fine job selling plants, but it does not make me glad. I could be bad at singing and acting, but I must give it a shot. I will stop wishing for what I want and make a change. The stage is calling my name."],text:`The Best Job For Me

I have a job selling plants, but I do not like it much. I have been thinking of looking for a job in singing and acting. I have been selling plants a long time, but it is not my calling. I want to sing and act on a stage.
I do a fine job selling plants, but it does not make me glad. I could be bad at singing and acting, but I must give it a shot. I will stop wishing for what I want and make a change. The stage is calling my name.`},{id:"65",title:"Packing for the Trip",concept:"-ing",sourcePage:51,paragraphs:["We are going on a trip to the Gulf. Dad rented an RV for the five of us. We were all helping to pack. I was stuffing the sun hats in a bag. We would use those for our ride on the shrimp ship. Jace was looking for the rake and dip net so we could dig for clams. Kim was packing the mesh bag and sifting pans for shelling.","Mom was checking the list. “We missed some stuff. Jace, bring the rods for fishing. Kim, grab the snacks for camping.” Dad came into the RV and said, “We did a nice job packing, kids. This trip will be smashing!”"],text:`Packing for the Trip

We are going on a trip to the Gulf. Dad rented an RV for the five of us. We were all helping to pack. I was stuffing the sun hats in a bag. We would use those for our ride on the shrimp ship. Jace was looking for the rake and dip net so we could dig for clams. Kim was packing the mesh bag and sifting pans for shelling.
Mom was checking the list. “We missed some stuff. Jace, bring the rods for fishing. Kim, grab the snacks for camping.” Dad came into the RV and said, “We did a nice job packing, kids. This trip will be smashing!”`},{id:"66",title:"Camping in the Grove",concept:"Closed & Open Syllables",sourcePage:52,paragraphs:["“Hi! Jan! Do you want to go on a camping trip with me?” Luke asks his friend. “What do you do when you go camping?” asks Jan.","“We can bring a tent to camp in, nap sacks for resting, and snacks for snacking. We can ride bikes, go swim in the lake, and look for bugs,” said Luke.","“Hmm,” Jan thinks. “I like to ride bikes, but I cannot swim, and I do not like bugs. What else can we do?”","“Hmm,” Luke thinks. “We can take a walk next to the lake and look for rocks not bugs.”","“Yes, I like that plan,” said Jan. Let’s go camping!","The two friends have a blast on the camping trip. They ride bikes and spot rocks in the tall grass. They snack on chips, then get in the nap sacks to chat and rest. When the sun sets, they get in their tents and go to bed."],text:`Camping in the Grove

“Hi! Jan! Do you want to go on a camping trip with me?” Luke asks his friend. “What do you do when you go camping?” asks Jan.
“We can bring a tent to camp in, nap sacks for resting, and snacks for snacking. We can ride bikes, go swim in the lake, and look for bugs,” said Luke.
“Hmm,” Jan thinks. “I like to ride bikes, but I cannot swim, and I do not like bugs. What else can we do?”
“Hmm,” Luke thinks. “We can take a walk next to the lake and look for rocks not bugs.”
“Yes, I like that plan,” said Jan. Let’s go camping!
The two friends have a blast on the camping trip. They ride bikes and spot rocks in the tall grass. They snack on chips, then get in the nap sacks to chat and rest. When the sun sets, they get in their tents and go to bed.`},{id:"66",title:"My Pet Po",concept:"Closed & Open Syllables",sourcePage:53,paragraphs:["I have a cute dog. His name is Po. We met when he was one. We have been best friends since then. Po is not a fan of walks and does not like runs. If it was up to him, he would just nap all the time.","It is my job to make Po go for a walk. I can get him to come when the sun is up. We walk for a bit but then he stops. He sniffs the grass and then sits. I call him but he will not come to me. He just looks up at me and smiles.","I can’t help but smile back at him. He is just so cute. In fact, the sun is quite nice. I sit on the grass next to Po. We can take a walk in a bit."],text:`My Pet Po

I have a cute dog. His name is Po. We met when he was one. We have been best friends since then. Po is not a fan of walks and does not like runs. If it was up to him, he would just nap all the time.
It is my job to make Po go for a walk. I can get him to come when the sun is up. We walk for a bit but then he stops. He sniffs the grass and then sits. I call him but he will not come to me. He just looks up at me and smiles.
I can’t help but smile back at him. He is just so cute. In fact, the sun is quite nice. I sit on the grass next to Po. We can take a walk in a bit.`},{id:"67a",title:"Sage and Stepmom Pack Lunch",concept:"Compound Words",sourcePage:54,paragraphs:["“Sage, would you like to bring a friend with us to the pond?” Stepmom asked. Sage said, “Yes, I will ask Jane to come.” Stepmom said, “OK, we must make a list of things to take in the backpack for lunch. Can you help me do that?” Sage said, “Yes, when I am done looking for my laptop login.”","“Are you all set to help me, Sage?” asked Stepmom. “Here I am! What do you have on the list?” “I have milkshakes, hotdogs, and chips. Is there something else you would like to add?” asked Stepmom. “Jane likes cupcakes. I love drumsticks!” said Sage. Stepmom smiled and said, “I will add those things because I love you.” Sage grinned and gave Stepmom a big hug.","When Sage, Jane, and Stepmom got to the pond, they ate their lunch and tossed the softball. Sometimes they stay at the pond til sunset, but this time they left at two because Jane had to get home. Sage and Jane thanked Stepmom for helping them have such a fun trip to the pond."],text:`Sage and Stepmom Pack Lunch

“Sage, would you like to bring a friend with us to the pond?” Stepmom asked. Sage said, “Yes, I will ask Jane to come.” Stepmom said, “OK, we must make a list of things to take in the backpack for lunch. Can you help me do that?” Sage said, “Yes, when I am done looking for my laptop login.”
“Are you all set to help me, Sage?” asked Stepmom. “Here I am! What do you have on the list?” “I have milkshakes, hotdogs, and chips. Is there something else you would like to add?” asked Stepmom. “Jane likes cupcakes. I love drumsticks!” said Sage. Stepmom smiled and said, “I will add those things because I love you.” Sage grinned and gave Stepmom a big hug.
When Sage, Jane, and Stepmom got to the pond, they ate their lunch and tossed the softball. Sometimes they stay at the pond til sunset, but this time they left at two because Jane had to get home. Sage and Jane thanked Stepmom for helping them have such a fun trip to the pond.`},{id:"67a",title:"The Big Game",concept:"Compound Words",sourcePage:55,paragraphs:["I love softball. Once, many of my friends said they were going to the big softball game. I asked my mom to take me. My mom could not take me because she had to pick up my sis from kickball. I was upset. Then, mom made a phone call. “Your stepdad will take you to the game, my love.” I got my backpack and left for the game with my stepdad.","When we got there, we went to the snack stand. My stepdad got a drumstick for himself and a hotdog for me. We walked uphill to the stands at sunset. The softball game is going. When they hit a home run, we all yelled. I felt like I hit the jackpot. My stepdad and I got a snapshot to send to mom. We had the best time at the softball game."],text:`The Big Game

I love softball. Once, many of my friends said they were going to the big softball game. I asked my mom to take me. My mom could not take me because she had to pick up my sis from kickball. I was upset. Then, mom made a phone call. “Your stepdad will take you to the game, my love.” I got my backpack and left for the game with my stepdad.
When we got there, we went to the snack stand. My stepdad got a drumstick for himself and a hotdog for me. We walked uphill to the stands at sunset. The softball game is going. When they hit a home run, we all yelled. I felt like I hit the jackpot. My stepdad and I got a snapshot to send to mom. We had the best time at the softball game.`},{id:"67b",title:"A Sunset Picnic",concept:"Closed/Closed",sourcePage:56,paragraphs:["Janet and Robin are best friends. They are planning a sunset picnic. “We can set up the picnic next to the sandbox,” said Janet. “We can pack a basket full of snacks and a big sandwich to munch on”, said Robin.","Robin packs the basket with the snacks and a sandwich to split. Janet packs the drinks and a blanket. Robin adds plates. Janet adds napkins. “We are all set to have a picnic!”","The friends walk to the sandbox and set up the blanket. Then, they grab the plates and napkins for the snacks. “Look at the sunset!” said Janet. The friends have fun at the picnic. “I want to do this often!”, said Robin. “That is a grand plan!”, said Janet."],text:`A Sunset Picnic

Janet and Robin are best friends. They are planning a sunset picnic. “We can set up the picnic next to the sandbox,” said Janet. “We can pack a basket full of snacks and a big sandwich to munch on”, said Robin.
Robin packs the basket with the snacks and a sandwich to split. Janet packs the drinks and a blanket. Robin adds plates. Janet adds napkins. “We are all set to have a picnic!”
The friends walk to the sandbox and set up the blanket. Then, they grab the plates and napkins for the snacks. “Look at the sunset!” said Janet. The friends have fun at the picnic. “I want to do this often!”, said Robin. “That is a grand plan!”, said Janet.`},{id:"67b",title:"The Game of Tennis",concept:"Closed/Closed",sourcePage:57,paragraphs:["Tennis is quite a fun game. It looks complex, but I can give you some tips. The game calls for a net, ball, and racket. You use the racket to hit the ball across the net. When your racket makes contact with the ball, swing fast.","In a tennis contest, you must win six games to win a set. Then, you must win two sets to win it all. The game goes fast and can be a bit hectic. Do not panic, you will get the hang of it. I must admit, a rapid tennis game is fun to witness. So, grab a friend and give tennis a go!"],text:`The Game of Tennis

Tennis is quite a fun game. It looks complex, but I can give you some tips. The game calls for a net, ball, and racket. You use the racket to hit the ball across the net. When your racket makes contact with the ball, swing fast.
In a tennis contest, you must win six games to win a set. Then, you must win two sets to win it all. The game goes fast and can be a bit hectic. Do not panic, you will get the hang of it. I must admit, a rapid tennis game is fun to witness. So, grab a friend and give tennis a go!`},{id:"68",title:"Fun Moments with Noel and Keke",concept:"Open/Closed",sourcePage:58,paragraphs:["Noel and Keke are done with class. The friends want to find something fun to do. Noel gives Keke a list of things they could do. Keke looks at the list. “I would like to go to the Bash and Splash! We can get a suntan and swim in the lake.”","Noel nods at Keke. “Yes, Bash and Splash will be fun. I also want to do a U-Pick. We can pick lemons at Levi’s Ranch. I like a splash of fresh lemon in my drink.”","Keke grins. “Yes, we can do the U-Pick. Last, I want to go to Swing Zone. The zip line is so fast!”","“Okay,” said Noel, “We have to get going if we want to have time to do all of these fun things!”","“Well then, let’s go!” said Keke.","The friends had a blast at the Bash and Splash, the U- Pick, and the Swing Zone. They were so glad class was done so they could do these fun things!"],text:`Fun Moments with Noel and Keke

Noel and Keke are done with class. The friends want to find something fun to do. Noel gives Keke a list of things they could do. Keke looks at the list. “I would like to go to the Bash and Splash! We can get a suntan and swim in the lake.”
Noel nods at Keke. “Yes, Bash and Splash will be fun. I also want to do a U-Pick. We can pick lemons at Levi’s Ranch. I like a splash of fresh lemon in my drink.”
Keke grins. “Yes, we can do the U-Pick. Last, I want to go to Swing Zone. The zip line is so fast!”
“Okay,” said Noel, “We have to get going if we want to have time to do all of these fun things!”
“Well then, let’s go!” said Keke.
The friends had a blast at the Bash and Splash, the U- Pick, and the Swing Zone. They were so glad class was done so they could do these fun things!`},{id:"68",title:"The Pumpkin Place",concept:"Open/Closed",sourcePage:59,paragraphs:["Raven loves pumpkins. When it is Fall, Raven likes to go to The Pumpkin Place to get a pumpkin. This is where all the best pumpkins are. Raven gets in the truck and drives to The Pumpkin Place. She walks in and takes a moment to look at all the pumpkins. She sees they are lined up by size.","Raven must find the best pumpkin to take home. It must be big, but not so big that she cannot pick it up. She spots one that looks nice. When she picks it up, she sees that it has a scratch on the side. “This is not my pumpkin,” she thinks. Then she spots it. The best pumpkin. She looks at it from all sides. No spots, no scratches. “This is it!” Raven yelps with pride.","Raven puts the pumpkin in the truck. She stops to get a hot drink and a donut for a snack. As she munches on the donut, she thinks of where she will put her pumpkin when she gets home."],text:`The Pumpkin Place

Raven loves pumpkins. When it is Fall, Raven likes to go to The Pumpkin Place to get a pumpkin. This is where all the best pumpkins are. Raven gets in the truck and drives to The Pumpkin Place. She walks in and takes a moment to look at all the pumpkins. She sees they are lined up by size.
Raven must find the best pumpkin to take home. It must be big, but not so big that she cannot pick it up. She spots one that looks nice. When she picks it up, she sees that it has a scratch on the side. “This is not my pumpkin,” she thinks. Then she spots it. The best pumpkin. She looks at it from all sides. No spots, no scratches. “This is it!” Raven yelps with pride.
Raven puts the pumpkin in the truck. She stops to get a hot drink and a donut for a snack. As she munches on the donut, she thinks of where she will put her pumpkin when she gets home.`},{id:"72",title:"Hide and Find",concept:"Long VCC",sourcePage:60,paragraphs:["Colt is a wild child. He likes to hide from his friends. Colt was at his old friend Keon’s home. When Keon was not looking, Colt hid behind a hutch.","“Where did you go?” Keon yelled. Colt did not call back. When Keon walked past the hutch, Colt bolted and hid behind a gold desk.","“Colt, I do not like this game. It’s time to stop!” Keon yelled. But Colt did not stop. He ran from the gold desk and hid in the tall hedge. Keon got a glimpse of Colt’s jacket behind the hedge. “There you are!”","“Colt, I told you I do not like this game,” Keon scolds, “I do not like it when you hide or when I have to find you.” “I did not think you would be mad. I think the game is fun,” Colt said.","“That is because you are a wild child and I am not,” Keon responds. Keon and Colt both felt bad. The two friends made up and switched to a game they both like."],text:`Hide and Find

Colt is a wild child. He likes to hide from his friends. Colt was at his old friend Keon’s home. When Keon was not looking, Colt hid behind a hutch.
“Where did you go?” Keon yelled. Colt did not call back. When Keon walked past the hutch, Colt bolted and hid behind a gold desk.
“Colt, I do not like this game. It’s time to stop!” Keon yelled. But Colt did not stop. He ran from the gold desk and hid in the tall hedge. Keon got a glimpse of Colt’s jacket behind the hedge. “There you are!”
“Colt, I told you I do not like this game,” Keon scolds, “I do not like it when you hide or when I have to find you.” “I did not think you would be mad. I think the game is fun,” Colt said.
“That is because you are a wild child and I am not,” Keon responds. Keon and Colt both felt bad. The two friends made up and switched to a game they both like.`},{id:"76",title:"Henry and the Sock",concept:"Ending Patterns Review",sourcePage:61,paragraphs:["Henry is a funny puppy. He is the only pet in the Tobinsky family. He does what he is told…most of the time. You see, Henry loves socks. If Henry finds a sock, he takes hold of it and will not let it go. The Tobinskys try to mind Henry all the time so he cannot snatch their socks.","One day, the Tobinskys sat at the dining table to do a simple puzzle. Henry was on the rug next to the table. This was Henry’s lucky moment. At the edge of the rug, there was an old pink sock. Henry’s body wiggles and he jolts up to get the sock. All of a sudden, Poppa Tobinsky spots Henry and lifts him up with a giggle. The silly puppy did not get the sock, but he did get some belly rubs."],text:`Henry and the Sock

Henry is a funny puppy. He is the only pet in the Tobinsky family. He does what he is told…most of the time. You see, Henry loves socks. If Henry finds a sock, he takes hold of it and will not let it go. The Tobinskys try to mind Henry all the time so he cannot snatch their socks.
One day, the Tobinskys sat at the dining table to do a simple puzzle. Henry was on the rug next to the table. This was Henry’s lucky moment. At the edge of the rug, there was an old pink sock. Henry’s body wiggles and he jolts up to get the sock. All of a sudden, Poppa Tobinsky spots Henry and lifts him up with a giggle. The silly puppy did not get the sock, but he did get some belly rubs.`},{id:"82",title:"The Nurse Workshop",concept:"er, ir, ur, w + or /er/",sourcePage:62,paragraphs:["Lenora is a nurse. She is going to a workshop to sharpen her skills. As she enters the workshop, she sees a girl in a pink shirt. That is her friend, Birdy. Lenora taps Birdy and murmurs hello. Birdy perks up. “This is superb!” she says, “I am so happy to see another friend here.”","In the first part of the workshop, Lenora and Birdy take turns checking their vitals. Next, they work on mending burns. Third, they work on fixing broken bones. The girls are thrilled. “What a perfect workshop. I love being a nurse.” says Lenora. “Will I see you at the next one?” asks Birdy. “Do not worry, I would not miss it,” Lenora confirms."],text:`The Nurse Workshop

Lenora is a nurse. She is going to a workshop to sharpen her skills. As she enters the workshop, she sees a girl in a pink shirt. That is her friend, Birdy. Lenora taps Birdy and murmurs hello. Birdy perks up. “This is superb!” she says, “I am so happy to see another friend here.”
In the first part of the workshop, Lenora and Birdy take turns checking their vitals. Next, they work on mending burns. Third, they work on fixing broken bones. The girls are thrilled. “What a perfect workshop. I love being a nurse.” says Lenora. “Will I see you at the next one?” asks Birdy. “Do not worry, I would not miss it,” Lenora confirms.`},{id:"83",title:"Backyard Garden",concept:"R-Controlled Vowels Review",sourcePage:63,paragraphs:["Zury loves to work in the backyard garden with her father. There is nothing quite like it. The birds chirp under the sun and the buds are pretty in the garden. Zury has worked in the garden since she was a little girl. One of her first chores was to spend mornings in the garden.","She has found that there is an art to garden work. It is not hard, but you have to be smart. Her father has a chart that tells them when to water the plants. Zury is in charge of the reports on the chart. The reports tell which part of the dirt is fine for plants and which part could use some help. Zury thinks this is the best kind of work in the world. She is happy to have a part in the garden with her father."],text:`Backyard Garden

Zury loves to work in the backyard garden with her father. There is nothing quite like it. The birds chirp under the sun and the buds are pretty in the garden. Zury has worked in the garden since she was a little girl. One of her first chores was to spend mornings in the garden.
She has found that there is an art to garden work. It is not hard, but you have to be smart. Her father has a chart that tells them when to water the plants. Zury is in charge of the reports on the chart. The reports tell which part of the dirt is fine for plants and which part could use some help. Zury thinks this is the best kind of work in the world. She is happy to have a part in the garden with her father.`},{id:"84",title:"Playing at the Arcade",concept:"ai, ay /ā/",sourcePage:64,paragraphs:["Today is Faith’s birthday. Cain has paid for them to go to the arcade. As Faith and Cain walk inside, they see a lot of different games. “I’m going to play Pac- Man! I love the theme song,” said Faith. Cain runs over to a pinball game. “This one makes clacks, dings, and pops. It’s so much fun!” he yells.","Next, Faith and Cain play the crane game. Cain wants to win a stuffed animal for Faith. He sees a black and tan snail. He moves the crane back and forth, but it sways. The crane drops the snail. The first try is a fail. He has another go at it and wins!","Before the kids go to lunch, they stop by the photo stand. “Your birthday is a very important day, Faith. Let’s take a photo together,” says Cain. The kids take lots of snap shots. “This has to be my best birthday ever!” said Faith. “I’m glad!” said Cain."],text:`Playing at the Arcade

Today is Faith’s birthday. Cain has paid for them to go to the arcade. As Faith and Cain walk inside, they see a lot of different games. “I’m going to play Pac- Man! I love the theme song,” said Faith. Cain runs over to a pinball game. “This one makes clacks, dings, and pops. It’s so much fun!” he yells.
Next, Faith and Cain play the crane game. Cain wants to win a stuffed animal for Faith. He sees a black and tan snail. He moves the crane back and forth, but it sways. The crane drops the snail. The first try is a fail. He has another go at it and wins!
Before the kids go to lunch, they stop by the photo stand. “Your birthday is a very important day, Faith. Let’s take a photo together,” says Cain. The kids take lots of snap shots. “This has to be my best birthday ever!” said Faith. “I’m glad!” said Cain.`},{id:"85",title:"Jay’s Jeep",concept:"ee, ea, ey /ē/",sourcePage:65,paragraphs:["Jay dreamed of being sixteen for a long time. When he turned sixteen, he could finally drive all by himself. In the weeks before Jay’s sixteenth birthday, his father spent time teaching him to drive. He had to keep both hands on the wheel. He had to have his seatbelt on and limit his speed. “When you drive, being safe is important above all else,” Jay’s father told him.","On Jay’s sixteenth birthday, he and his father went to the car dealership. Jay saved his money for weeks and weeks. He could not wait to spend it on a car. Among the sea of cars in the lot, Jay saw a neon green Jeep. He peeked inside and held the steering wheel. He beeped the horn and beamed. “This is the one I want,” he screamed.","When Jay saw the fee for the Jeep, his face fell. “This Jeep is not cheap. I need to pick another one.” “Wait,” said Jay’s father, “I will give you the extra money you need. Consider it your birthday treat.” Jay was so stunned he could not speak. He got to keep the Jeep!","“Who will you take on the first ride?” asked Jay’s father. “You!” beamed Jay, “Let’s take a ride to the beach.”"],text:`Jay’s Jeep

Jay dreamed of being sixteen for a long time. When he turned sixteen, he could finally drive all by himself. In the weeks before Jay’s sixteenth birthday, his father spent time teaching him to drive. He had to keep both hands on the wheel. He had to have his seatbelt on and limit his speed. “When you drive, being safe is important above all else,” Jay’s father told him.
On Jay’s sixteenth birthday, he and his father went to the car dealership. Jay saved his money for weeks and weeks. He could not wait to spend it on a car. Among the sea of cars in the lot, Jay saw a neon green Jeep. He peeked inside and held the steering wheel. He beeped the horn and beamed. “This is the one I want,” he screamed.
When Jay saw the fee for the Jeep, his face fell. “This Jeep is not cheap. I need to pick another one.” “Wait,” said Jay’s father, “I will give you the extra money you need. Consider it your birthday treat.” Jay was so stunned he could not speak. He got to keep the Jeep!
“Who will you take on the first ride?” asked Jay’s father. “You!” beamed Jay, “Let’s take a ride to the beach.”`},{id:"86",title:"The Snowy Coast",concept:"oa, ow, oe /ō/",sourcePage:66,paragraphs:["The drive to the coast was long and slow. The roadside was filled with heaps of snow. Snowflakes were still floating from the sky above. Joan groaned in the back seat. “Are we there yet?” she asked again. “Not yet. Maybe you and Rowan can play games,” said mom. Joan and Rowan start with a bubble gum blowing contest. Joan blows the bigger bubble and wins! Next, they look for things out the window. Joan sees a boat tugging coal on the water.","Rowan sees a yellow train covered in snow on the long railroad. Dad asks Joan and Rowan if they saw the doe with the spotted coat eating oats by the road. “What is a doe?” asks Rowan. “A doe is a female deer” says dad. Joan leans against the window so she can see better. “That doe is thirsty, look at her drink!” says Joan. The snow keeps falling harder and faster. “When we get to the coast, we will need to unload the car quickly because it is very cold!” said Rowan. “Are we there yet?” Joan asks again."],text:`The Snowy Coast

The drive to the coast was long and slow. The roadside was filled with heaps of snow. Snowflakes were still floating from the sky above. Joan groaned in the back seat. “Are we there yet?” she asked again. “Not yet. Maybe you and Rowan can play games,” said mom. Joan and Rowan start with a bubble gum blowing contest. Joan blows the bigger bubble and wins! Next, they look for things out the window. Joan sees a boat tugging coal on the water.
Rowan sees a yellow train covered in snow on the long railroad. Dad asks Joan and Rowan if they saw the doe with the spotted coat eating oats by the road. “What is a doe?” asks Rowan. “A doe is a female deer” says dad. Joan leans against the window so she can see better. “That doe is thirsty, look at her drink!” says Joan. The snow keeps falling harder and faster. “When we get to the coast, we will need to unload the car quickly because it is very cold!” said Rowan. “Are we there yet?” Joan asks again.`},{id:"87",title:"Night Light",concept:"ie, igh /ī/",sourcePage:67,paragraphs:["I have always been afraid of the dark. I do not like nighttime because it is so dark. Again and again, I find myself in a state of fright each night. I do not want to be afraid of the dark. I want to fight this fright. I go to my mother for some insight. “I am tired of being afraid of nighttime,” I cry. She sighs and pats my thigh. “What if I told you there was a way to see some light at night?”","At nightfall my mother calls me over to the window. I come close to her, and she holds me tight. “I am always with you,” she says as she turns off the light. I try my best to fight the fright I feel without the light. Just then, lightning flashes in the sky above. It is so bright it seems to light up the whole world. To my delight, the lightning strikes again and again. It lights up the sky each time. I turn to my mother and smile. “Thank you for your insight. Why are moms always right?” She grins and hugs me tight. We watch the lightning until I fall asleep. When the sun comes back up, I almost miss the night."],text:`Night Light

I have always been afraid of the dark. I do not like nighttime because it is so dark. Again and again, I find myself in a state of fright each night. I do not want to be afraid of the dark. I want to fight this fright. I go to my mother for some insight. “I am tired of being afraid of nighttime,” I cry. She sighs and pats my thigh. “What if I told you there was a way to see some light at night?”
At nightfall my mother calls me over to the window. I come close to her, and she holds me tight. “I am always with you,” she says as she turns off the light. I try my best to fight the fright I feel without the light. Just then, lightning flashes in the sky above. It is so bright it seems to light up the whole world. To my delight, the lightning strikes again and again. It lights up the sky each time. I turn to my mother and smile. “Thank you for your insight. Why are moms always right?” She grins and hugs me tight. We watch the lightning until I fall asleep. When the sun comes back up, I almost miss the night.`},{id:"89",title:"Firewood",concept:"oo, u /oo/",sourcePage:68,paragraphs:["Woody wanted to make a campfire in his backyard. The only problem was that he did not have any firewood. He went door to door to ask his friends if they had any firewood. One friend said, “I do not have firewood, but I could use your help. I need to remove this bush from my yard.” Woody agrees to help his friend. He pushed and pulled but the bush would not budge. Woody took a rest and looked for some tips on his phone.","“I can use a hook to get rid of the bush,” Woody said as he returned to the stubborn bush. He put the hook on the trunk of the bush and pushed, pulled, and shook. It took a lot of work, but the bush gave way.","Woody cut up the wood from the bush and went back to his friend’s door. “You poor thing! That was one mean fight!” said his friend. “Let me give you some money for your hard work.” Woody shook his head. “It was hard but look, I turned the bush into firewood.” Woody and his friend took the firewood to Woody’s backyard and made a big campfire."],text:`Firewood

Woody wanted to make a campfire in his backyard. The only problem was that he did not have any firewood. He went door to door to ask his friends if they had any firewood. One friend said, “I do not have firewood, but I could use your help. I need to remove this bush from my yard.” Woody agrees to help his friend. He pushed and pulled but the bush would not budge. Woody took a rest and looked for some tips on his phone.
“I can use a hook to get rid of the bush,” Woody said as he returned to the stubborn bush. He put the hook on the trunk of the bush and pushed, pulled, and shook. It took a lot of work, but the bush gave way.
Woody cut up the wood from the bush and went back to his friend’s door. “You poor thing! That was one mean fight!” said his friend. “Let me give you some money for your hard work.” Woody shook his head. “It was hard but look, I turned the bush into firewood.” Woody and his friend took the firewood to Woody’s backyard and made a big campfire.`},{id:"90",title:"Raccoon in the Garden",concept:"oo /ū/",sourcePage:69,paragraphs:["Everyone on my street loves to garden. Each Spring, there is a contest to see who has the best garden. I think my garden can win. My plants are in bloom. I have had my tools in hand and my work boots on all day for many days now. My son has even been helping me. The plants that are blooming the best are my mushrooms.","Today was the day of the contest. My son and I looked at the garden from the window. My son shook my arm. “Racoon!” he yelled. I turned and there was a racoon sniffing at the mushrooms! We zoomed out the door to shoo the raccoon away before it could scoop up a mushroom.","“Scoot!” I yelled. The raccoon got spooked and ran away. “Good!” said my son, “the raccoon left.” I looked at the garden. “Not good,” I grumbled, “the racoon stomped on the mushrooms.”","“Stay cool. We can fix this!” my son said. He picked up a tool and removed the broken mushrooms. Then we smoothed all the dirt in place. We got the garden fixed just in time for the contest.","The judge came over to look at the garden. She took a photo of the mushrooms and told us that we won!"],text:`Raccoon in the Garden

Everyone on my street loves to garden. Each Spring, there is a contest to see who has the best garden. I think my garden can win. My plants are in bloom. I have had my tools in hand and my work boots on all day for many days now. My son has even been helping me. The plants that are blooming the best are my mushrooms.
Today was the day of the contest. My son and I looked at the garden from the window. My son shook my arm. “Racoon!” he yelled. I turned and there was a racoon sniffing at the mushrooms! We zoomed out the door to shoo the raccoon away before it could scoop up a mushroom.
“Scoot!” I yelled. The raccoon got spooked and ran away. “Good!” said my son, “the raccoon left.” I looked at the garden. “Not good,” I grumbled, “the racoon stomped on the mushrooms.”
“Stay cool. We can fix this!” my son said. He picked up a tool and removed the broken mushrooms. Then we smoothed all the dirt in place. We got the garden fixed just in time for the contest.
The judge came over to look at the garden. She took a photo of the mushrooms and told us that we won!`},{id:"91",title:"Dewey’s Birthday Lunch",concept:"ew, ui, ue /ū/",sourcePage:70,paragraphs:["Dewey’s birthday is this month. His crew wants to find a new place to have a birthday lunch for him. Sue thinks they should go to the place she visited last Tuesday. It had tasty cheeseburgers. Dave thinks they should go to the place he went last Thursday. It had amazing nachos. Sue’s burger place won.","On Dewey’s birthday, the whole group was ordering food and drinks. Dewey got an apple juice to start. Then he ordered a cheeseburger with a side of fruit. Sue ordered grapefruit juice and blue crab soup. Dave ordered a meaty stew. The crew chewed and chewed until the bill was due. Then the staff came with a free cake with a candle on it. The crew sang and Dewey made a wish on the candle. Happy Birthday, Dewey!"],text:`Dewey’s Birthday Lunch

Dewey’s birthday is this month. His crew wants to find a new place to have a birthday lunch for him. Sue thinks they should go to the place she visited last Tuesday. It had tasty cheeseburgers. Dave thinks they should go to the place he went last Thursday. It had amazing nachos. Sue’s burger place won.
On Dewey’s birthday, the whole group was ordering food and drinks. Dewey got an apple juice to start. Then he ordered a cheeseburger with a side of fruit. Sue ordered grapefruit juice and blue crab soup. Dave ordered a meaty stew. The crew chewed and chewed until the bill was due. Then the staff came with a free cake with a candle on it. The crew sang and Dewey made a wish on the candle. Happy Birthday, Dewey!`},{id:"93",title:"The Art Contest",concept:"au, aw, augh /aw/",sourcePage:71,paragraphs:["Lawson loves to draw. He is self-taught, which means he has never had a formal art lesson. He has spent many hours over the last few months sharpening his raw talent. He has drawn hawks with claws, a fawn at dawn, and a racoon that he saw in his yard. Each time he draws, his skills increase.","Once day, Lawson went to the art supply store to get some fresh markers for his drawings. There he saw a flyer for a drawing contest in August. The contest was to draw a family portrait. Lawson was good at drawing animals, but he had never drawn people before. He felt a bit intimidated by the contest, but he chose to be brave and enter.","Next, he launched a mission to find a family to draw. He explained the contest to one of his friends. His friend offered himself and his baby son as models. This caused Lawson to leap with delight. Now he was ready to pursue the prize.","Lawson had his friend hold the baby and stand on the lawn. Lawson started to draw, but then the baby bawled. “Try to sit instead,” said Lawson. They sat, but then the baby started to crawl. Lawson got the baby a ball to hold. The baby took the ball and held still. At last, Lawson could draw the family portrait. He created the perfect piece to enter the contest.","Lawson hauled his drawing to the art store. The judge was thrilled with his work. Lawson won the contest, and the judge presented him with the prize."],text:`The Art Contest

Lawson loves to draw. He is self-taught, which means he has never had a formal art lesson. He has spent many hours over the last few months sharpening his raw talent. He has drawn hawks with claws, a fawn at dawn, and a racoon that he saw in his yard. Each time he draws, his skills increase.
Once day, Lawson went to the art supply store to get some fresh markers for his drawings. There he saw a flyer for a drawing contest in August. The contest was to draw a family portrait. Lawson was good at drawing animals, but he had never drawn people before. He felt a bit intimidated by the contest, but he chose to be brave and enter.
Next, he launched a mission to find a family to draw. He explained the contest to one of his friends. His friend offered himself and his baby son as models. This caused Lawson to leap with delight. Now he was ready to pursue the prize.
Lawson had his friend hold the baby and stand on the lawn. Lawson started to draw, but then the baby bawled. “Try to sit instead,” said Lawson. They sat, but then the baby started to crawl. Lawson got the baby a ball to hold. The baby took the ball and held still. At last, Lawson could draw the family portrait. He created the perfect piece to enter the contest.
Lawson hauled his drawing to the art store. The judge was thrilled with his work. Lawson won the contest, and the judge presented him with the prize.`},{id:"94",title:"The Surprise Breakfast",concept:"ea /ĕ/, a /ŏ/",sourcePage:72,paragraphs:["On Monday, Seth headed home with a note. The class breakfast party was on Wednesday, and it was Seth’s turn to cook. His father read the note, shook his head, and began to sweat. “Today is Tuesday! I do not have time to prep! Could we swap days with someone else?”","Seth looked at his father with dread. “No! I made a promise to the squad that you would cook for them on Wednesday.” His father was swamped but he did not want to let his son down. He leapt up and took a sip of water and a deep breath. “Let’s head to the shop. We have an hour to wander.”","At the shop, Seth wanted to grab bread for French toast. Father said, “Squash that idea! We do not have time.” Then, Seth wanted to grab items to make waffles. “Get the frozen ones instead!” his father shouted. On their way out, they snatched some grape spread and fruit. “Waffles with grape spread and fruit on top will be healthy and easy,” said Seth. Wednesday morning Seth watched with a smile as his father cooked breakfast at dawn to feed his classmates."],text:`The Surprise Breakfast

On Monday, Seth headed home with a note. The class breakfast party was on Wednesday, and it was Seth’s turn to cook. His father read the note, shook his head, and began to sweat. “Today is Tuesday! I do not have time to prep! Could we swap days with someone else?”
Seth looked at his father with dread. “No! I made a promise to the squad that you would cook for them on Wednesday.” His father was swamped but he did not want to let his son down. He leapt up and took a sip of water and a deep breath. “Let’s head to the shop. We have an hour to wander.”
At the shop, Seth wanted to grab bread for French toast. Father said, “Squash that idea! We do not have time.” Then, Seth wanted to grab items to make waffles. “Get the frozen ones instead!” his father shouted. On their way out, they snatched some grape spread and fruit. “Waffles with grape spread and fruit on top will be healthy and easy,” said Seth. Wednesday morning Seth watched with a smile as his father cooked breakfast at dawn to feed his classmates.`},{id:"95",title:"Delroy and Booker at Camp",concept:"oi, oy /oi/",sourcePage:73,paragraphs:["Delroy and Booker try to do all things with each other. In February they play hockey and in March they play football on the same teams. Yet, they spend every hour, even every minute waiting for June when they go to camp.","For a week each year they can boycott bedtime, dig in the soil with no voice saying no, join boys in fishing boats, run races, play tag at nighttime, and more.","This year their plans may be spoiled. On Monday, Delroy tells Booker that he will not be joining him at camp this June. Booker feels destroyed by Delroy’s choice. Delroy pointed to all the fun Booker would have at camp, but Booker waved away the noise of his voice. In the time leading up to June, Booker would not see Delroy once.","When Booker made it to camp, no boy could change his bad mood. He sulked to his cabin and slumped on to his bunk. He looked at his nightstand and saw a note with his name on it. He opened the note. It was from Delroy!","Dear Booker, I wish I could be at camp with you. I told the boys all of the fun things we do, and they promised to take my place. Have fun. I will see next month. Your friend, Delroy","Booker smiled. He was glad to have such a good friend."],text:`Delroy and Booker at Camp

Delroy and Booker try to do all things with each other. In February they play hockey and in March they play football on the same teams. Yet, they spend every hour, even every minute waiting for June when they go to camp.
For a week each year they can boycott bedtime, dig in the soil with no voice saying no, join boys in fishing boats, run races, play tag at nighttime, and more.
This year their plans may be spoiled. On Monday, Delroy tells Booker that he will not be joining him at camp this June. Booker feels destroyed by Delroy’s choice. Delroy pointed to all the fun Booker would have at camp, but Booker waved away the noise of his voice. In the time leading up to June, Booker would not see Delroy once.
When Booker made it to camp, no boy could change his bad mood. He sulked to his cabin and slumped on to his bunk. He looked at his nightstand and saw a note with his name on it. He opened the note. It was from Delroy!
Dear Booker, I wish I could be at camp with you. I told the boys all of the fun things we do, and they promised to take my place. Have fun. I will see next month. Your friend, Delroy
Booker smiled. He was glad to have such a good friend.`},{id:"96",title:"The Clown Show",concept:"ou, ow /ow/",sourcePage:74,paragraphs:["In February, there is a clown show downtown every Monday night. This is Scout’s favorite show in the world. His father vowed to take him each week. Scout counts down the hours and minutes until the show. When it is time to go, Scout bounces out of the house. He plows past the loud crowd and shouts when the clowns enter the outdoor stage. The first clown is dressed like a cowboy. He mounts his horse and rides around getting howls from the crowd. The next clown gives heart-shaped flowers to a clown with a frown. Somehow, the flower turns the clown’s frown upside down.","At the end of the show, all the clowns are jumping around on stage. Scout’s eyes cannot focus. There are too many clowns for him to count. Scout looks at his father and makes a heart shape with his hands. His father gives him a hug. Without a word, they head back to the house. What a great night at the clown show. Scout cannot wait to go back next week!"],text:`The Clown Show

In February, there is a clown show downtown every Monday night. This is Scout’s favorite show in the world. His father vowed to take him each week. Scout counts down the hours and minutes until the show. When it is time to go, Scout bounces out of the house. He plows past the loud crowd and shouts when the clowns enter the outdoor stage. The first clown is dressed like a cowboy. He mounts his horse and rides around getting howls from the crowd. The next clown gives heart-shaped flowers to a clown with a frown. Somehow, the flower turns the clown’s frown upside down.
At the end of the show, all the clowns are jumping around on stage. Scout’s eyes cannot focus. There are too many clowns for him to count. Scout looks at his father and makes a heart shape with his hands. His father gives him a hug. Without a word, they head back to the house. What a great night at the clown show. Scout cannot wait to go back next week!`},{id:"98",title:"Wadson Bakes Bread",concept:"kn /n/, wr /r/, mb /m/",sourcePage:75,paragraphs:["Wadson liked to bake. He was known for his bread. When his friends talked about his bread, they called it “the bomb!” He had a knack for kneading rolls with his knuckles. His friends could not ever stop eating his bread. They ate it as soon as he would make it and never left a crumb.","Wadson worked hard to make bread for his friends. One day, as he was kneading his rolls, something felt wrong. His wrists were so sore they were almost numb. He wrung his hands thinking of what he could do. He didn’t want to stop, but he could not keep working with sore wrists. He walked back and forth, back and forth just thinking of what he could do.","All of a sudden, he knew what to do! He took some note cards and pens and knelt at his desk. He wrote and wrote. He gave each of his friends a card with the steps for baking bread. Now he could rest his wrists while his friends kneaded the bread!"],text:`Wadson Bakes Bread

Wadson liked to bake. He was known for his bread. When his friends talked about his bread, they called it “the bomb!” He had a knack for kneading rolls with his knuckles. His friends could not ever stop eating his bread. They ate it as soon as he would make it and never left a crumb.
Wadson worked hard to make bread for his friends. One day, as he was kneading his rolls, something felt wrong. His wrists were so sore they were almost numb. He wrung his hands thinking of what he could do. He didn’t want to stop, but he could not keep working with sore wrists. He walked back and forth, back and forth just thinking of what he could do.
All of a sudden, he knew what to do! He took some note cards and pens and knelt at his desk. He wrote and wrote. He gave each of his friends a card with the steps for baking bread. Now he could rest his wrists while his friends kneaded the bread!`},{id:"99",title:"Art Class",concept:"-s/-es",sourcePage:76,paragraphs:["Joy and Shawn like going to art class. Miss Smith teaches them how to do many things such as sketch and paint. Today, they are going to paint animals in the snow. “First, you will sketch the foxes. Then you will use different shades of paint. Joy, can you get the brushes and paper? Shawn, can you get the paint sets and cups?” The kids pass out the art stuff and start to paint.","Joy asks, “Miss Smith, how do I make it look like snow is falling?” Miss Smith answers, “You can flick your brush like this.” Shawn mixes brown and white paint to make a light brown tint. Miss Smith said, “Shawn, don’t forget to use several coats on the foxes’ fur. It will make the fur look plush and full.”","At the end of class, Miss Smith says she likes the children’s art. Joy said, “We do good because you teach us well.” Miss Smith hugs the kids."],text:`Art Class

Joy and Shawn like going to art class. Miss Smith teaches them how to do many things such as sketch and paint. Today, they are going to paint animals in the snow. “First, you will sketch the foxes. Then you will use different shades of paint. Joy, can you get the brushes and paper? Shawn, can you get the paint sets and cups?” The kids pass out the art stuff and start to paint.
Joy asks, “Miss Smith, how do I make it look like snow is falling?” Miss Smith answers, “You can flick your brush like this.” Shawn mixes brown and white paint to make a light brown tint. Miss Smith said, “Shawn, don’t forget to use several coats on the foxes’ fur. It will make the fur look plush and full.”
At the end of class, Miss Smith says she likes the children’s art. Joy said, “We do good because you teach us well.” Miss Smith hugs the kids.`},{id:"100",title:"Wesley and Whitney",concept:"–er, -est",sourcePage:77,paragraphs:["Wesley and Whitney are twins who love to compete. Whitney boasts that she is two minutes older than Wesley and Wesley brags that he is one inch taller than Whitney.","They compete all day. At breakfast they each tried to eat the most. “I can eat the tallest waffle stack!” Wesley said. “That waffle stack is not the tallest, mine is taller!” Whitney said. At school, the twins always peeked at each other’s papers. “My work is neater than yours!” said Whitney. “No, my work is the neatest!” shouted Wesley. During math, they both called out the answers as fast as they could. “I have the sharpest mind!” yelped Wesley. “No, my mind is sharper!” Whitney responded. Being the best was important to the twins. That is until one Wednesday in February when everything changed.","Wesley and Whitney were at track practice. They both wanted to be the fastest. “On your mark, get set, go!” yelled Coach and they were off! The twins were neck and neck until a pebble flew up from the ground and hit Whitney. “My eye!” She yelled and fell down. Wesley slowed down. He looked back at his twin who was hurt. He did not want to be quicker than Whitney anymore. He helped her up and they finished the race together. The twins still like to compete, but now they know they are stronger and better when they help each other."],text:`Wesley and Whitney

Wesley and Whitney are twins who love to compete. Whitney boasts that she is two minutes older than Wesley and Wesley brags that he is one inch taller than Whitney.
They compete all day. At breakfast they each tried to eat the most. “I can eat the tallest waffle stack!” Wesley said. “That waffle stack is not the tallest, mine is taller!” Whitney said. At school, the twins always peeked at each other’s papers. “My work is neater than yours!” said Whitney. “No, my work is the neatest!” shouted Wesley. During math, they both called out the answers as fast as they could. “I have the sharpest mind!” yelped Wesley. “No, my mind is sharper!” Whitney responded. Being the best was important to the twins. That is until one Wednesday in February when everything changed.
Wesley and Whitney were at track practice. They both wanted to be the fastest. “On your mark, get set, go!” yelled Coach and they were off! The twins were neck and neck until a pebble flew up from the ground and hit Whitney. “My eye!” She yelled and fell down. Wesley slowed down. He looked back at his twin who was hurt. He did not want to be quicker than Whitney anymore. He helped her up and they finished the race together. The twins still like to compete, but now they know they are stronger and better when they help each other.`},{id:"101",title:"Nurse Kent",concept:"–ly",sourcePage:78,paragraphs:["Kent’s dream was to be a nurse. He wanted this job so badly. He felt like it would be the highest honor to be a nurse.","Kent decided to enroll in classes. He instantly loved what they were teaching him. It was a lot of work and very costly, but he bravely kept going. He was happy to show off his newly learned skills.","Kent goes to the hospital with his teacher to practice his nursing skills. It is his turn to demonstrate how to treat a sick child. He calmly walks up to the child’s bedside and puts on gloves to safely check for a fever. The child is slightly warm and has a bad rash. Kent quickly grabs some ointment and gently spreads it on the rash. Then he carefully covers the rash with gauze. Kent’s teacher is proud of his work.","After many years of studying, Kent passed all of his classes and exams. He is finally a nurse! He loves his highly demanding job and could not dream of doing anything else."],text:`Nurse Kent

Kent’s dream was to be a nurse. He wanted this job so badly. He felt like it would be the highest honor to be a nurse.
Kent decided to enroll in classes. He instantly loved what they were teaching him. It was a lot of work and very costly, but he bravely kept going. He was happy to show off his newly learned skills.
Kent goes to the hospital with his teacher to practice his nursing skills. It is his turn to demonstrate how to treat a sick child. He calmly walks up to the child’s bedside and puts on gloves to safely check for a fever. The child is slightly warm and has a bad rash. Kent quickly grabs some ointment and gently spreads it on the rash. Then he carefully covers the rash with gauze. Kent’s teacher is proud of his work.
After many years of studying, Kent passed all of his classes and exams. He is finally a nurse! He loves his highly demanding job and could not dream of doing anything else.`},{id:"103",title:"The Unkind Rumor",concept:"un-",sourcePage:79,paragraphs:["Today, Roscoe uncovered an unkind rumor about his friend, May. He wanted to find out the truth, so he went to speak to her directly.","When he asked her about the rumor, May exclaimed, “That is untrue! Where in the world did you hear such an unreal statement? Be honest, Roscoe!” Roscoe was unable to uncover where he had heard this hurtful tale. “Do you truly think this about me?” asks May. “Are you spreading this around town? This makes me very unhappy!”","“I did not trust what I was told. I think it is untrue,” explains Roscoe. “That’s why I came to you instead of letting the rumor spread.” May takes a breath and gives Roscoe a meaningful look. Roscoe is a true friend, and May is thankful for his honesty. Together, May and Roscoe squash this untrue rumor and unlock the truth once and for all."],text:`The Unkind Rumor

Today, Roscoe uncovered an unkind rumor about his friend, May. He wanted to find out the truth, so he went to speak to her directly.
When he asked her about the rumor, May exclaimed, “That is untrue! Where in the world did you hear such an unreal statement? Be honest, Roscoe!” Roscoe was unable to uncover where he had heard this hurtful tale. “Do you truly think this about me?” asks May. “Are you spreading this around town? This makes me very unhappy!”
“I did not trust what I was told. I think it is untrue,” explains Roscoe. “That’s why I came to you instead of letting the rumor spread.” May takes a breath and gives Roscoe a meaningful look. Roscoe is a true friend, and May is thankful for his honesty. Together, May and Roscoe squash this untrue rumor and unlock the truth once and for all.`},{id:"107",title:"Fritz and Nibs",concept:"Doubling Rule -ed, -ing",sourcePage:80,paragraphs:["Fritz and Nibs are Kate’s best friends. In the morning, you can find the dogs napping on their padded beds. When they see Kate filling up their bowls with food, they come running. As they gobble up the kibble, their tails are wagging, and they have a half-lidded gaze. They like to eat!","In the afternoon, Fritz and Nibs spend time napping and wait for Kate to come home from class. When she opens the door, they come whizzing over to her with glee. They give Kate lots of kisses and she gives them lots of belly scratches.","In the evening, Kate feeds the dogs again. Then, she plays fetch with them, only stopping when it is time to do homework. Fritz and Nibs keep Kate very busy. She loves spending lots of time with her dogs because they are her best friends."],text:`Fritz and Nibs

Fritz and Nibs are Kate’s best friends. In the morning, you can find the dogs napping on their padded beds. When they see Kate filling up their bowls with food, they come running. As they gobble up the kibble, their tails are wagging, and they have a half-lidded gaze. They like to eat!
In the afternoon, Fritz and Nibs spend time napping and wait for Kate to come home from class. When she opens the door, they come whizzing over to her with glee. They give Kate lots of kisses and she gives them lots of belly scratches.
In the evening, Kate feeds the dogs again. Then, she plays fetch with them, only stopping when it is time to do homework. Fritz and Nibs keep Kate very busy. She loves spending lots of time with her dogs because they are her best friends.`},{id:"108",title:"David and Poppy",concept:"Doubling Rule -er, -est",sourcePage:81,paragraphs:["David is just like his grandfather, Poppy. When Poppy was a kid, he batted for his baseball team. David is batting for his team now. When Poppy was a kid, he was known for running the fastest on his team. Now, David is the fastest runner on his team. Poppy was thinner than all the other players on his team but always wanted to be bigger. David is slimmer than the other players but wishes he was the biggest too! When Poppy gets angry, his cheeks always turn red. When David gets angry, his cheeks turn even redder than Poppy’s!","Today, Poppy and David love to play baseball together. Poppy even built a batting cage in his yard to use when David visits. They talk about building an even bigger one together next summer. When they play baseball together, they practice pitching. David always flatters Poppy by saying Poppy throws the fastest pitches. Poppy smiles knowing that one day David’s pitches will be faster than his."],text:`David and Poppy

David is just like his grandfather, Poppy. When Poppy was a kid, he batted for his baseball team. David is batting for his team now. When Poppy was a kid, he was known for running the fastest on his team. Now, David is the fastest runner on his team. Poppy was thinner than all the other players on his team but always wanted to be bigger. David is slimmer than the other players but wishes he was the biggest too! When Poppy gets angry, his cheeks always turn red. When David gets angry, his cheeks turn even redder than Poppy’s!
Today, Poppy and David love to play baseball together. Poppy even built a batting cage in his yard to use when David visits. They talk about building an even bigger one together next summer. When they play baseball together, they practice pitching. David always flatters Poppy by saying Poppy throws the fastest pitches. Poppy smiles knowing that one day David’s pitches will be faster than his.`},{id:"109",title:"Heaven’s Skating Gift",concept:"Drop-e rule",sourcePage:82,paragraphs:["Heaven has always dreamed of being an ice skater. The closest she has been to skating is dancing. She has danced her entire life but has never had the chance to put on ice skates and get in a rink.","On the morning of Heaven’s birthday, her mom woke her up extra early. “Happy birthday, Heaven!” she shouted. Heaven was still sleepy and a bit startled but slowly awoke. “Here,” mom said as she handed Heaven a card, “open your gift.” Heaven sat up, rubbed her eyes, and slowly opened her card. As Heaven read her card she gasped then smiled. “Skating lessons!” she squealed with delight. This was the nicest gift Heaven had ever gotten.","That afternoon, Heaven found herself at the skating rink for the very first time. She felt a bit timid at first and hoped she would meet a new skating friend. As she sat on the bench to put on her skates, the nicest girl sat beside her. They chatted and joked and soon Heaven felt braver.","Her ice-skating lesson went well. Heaven felt like she was dancing as she sliced across the rink. She loved that feeling. When the lesson was over Heaven hugged and thanked her mom. She would not have traded this gift for anything."],text:`Heaven’s Skating Gift

Heaven has always dreamed of being an ice skater. The closest she has been to skating is dancing. She has danced her entire life but has never had the chance to put on ice skates and get in a rink.
On the morning of Heaven’s birthday, her mom woke her up extra early. “Happy birthday, Heaven!” she shouted. Heaven was still sleepy and a bit startled but slowly awoke. “Here,” mom said as she handed Heaven a card, “open your gift.” Heaven sat up, rubbed her eyes, and slowly opened her card. As Heaven read her card she gasped then smiled. “Skating lessons!” she squealed with delight. This was the nicest gift Heaven had ever gotten.
That afternoon, Heaven found herself at the skating rink for the very first time. She felt a bit timid at first and hoped she would meet a new skating friend. As she sat on the bench to put on her skates, the nicest girl sat beside her. They chatted and joked and soon Heaven felt braver.
Her ice-skating lesson went well. Heaven felt like she was dancing as she sliced across the rink. She loved that feeling. When the lesson was over Heaven hugged and thanked her mom. She would not have traded this gift for anything.`},{id:"110",title:"Hobbies",concept:"Y to I Rule",sourcePage:83,paragraphs:["Do you know what a hobby is? Hobbies are activities you do just for fun. Hobbies can be anything like sports, games, music, or crafts. Next time you are even the tiniest bit bored, consider trying a new hobby.","My friend Everly has a ton of hobbies. She likes to play the piano, ride her bike, and read books. Everly is happiest when she gets to spend time on her hobbies.","When Everly plays her piano, she likes to pretend that she is a rock star in front of a huge crowd. She can even hear the cries of applause from her fans.","On the sunniest days, Everly rides her bike on trails. Most of the time she invites her buddies to join her. They like the bumpiest trails the best and race to see who is the fastest.","On days it is a bit cloudier, Everly likes to read. She finds her fluffiest blanket, makes herself a yummy snack, and curls up with a good book.","Everly’s hobbies make her happier. She says the key to finding a good hobby is picking something you love doing just for fun and just for yourself. What kind of hobby would you like to try?"],text:`Hobbies

Do you know what a hobby is? Hobbies are activities you do just for fun. Hobbies can be anything like sports, games, music, or crafts. Next time you are even the tiniest bit bored, consider trying a new hobby.
My friend Everly has a ton of hobbies. She likes to play the piano, ride her bike, and read books. Everly is happiest when she gets to spend time on her hobbies.
When Everly plays her piano, she likes to pretend that she is a rock star in front of a huge crowd. She can even hear the cries of applause from her fans.
On the sunniest days, Everly rides her bike on trails. Most of the time she invites her buddies to join her. They like the bumpiest trails the best and race to see who is the fastest.
On days it is a bit cloudier, Everly likes to read. She finds her fluffiest blanket, makes herself a yummy snack, and curls up with a good book.
Everly’s hobbies make her happier. She says the key to finding a good hobby is picking something you love doing just for fun and just for yourself. What kind of hobby would you like to try?`}],Dh="/classroom-tools/read-along-highlighter/assets/lost-case-gift-Fd8RcB-z.webp",Lh="/classroom-tools/read-along-highlighter/assets/lost-case-missing-Cx9np74J.webp",jh="/classroom-tools/read-along-highlighter/assets/lost-case-found-Dl0K7A77.webp",it=new Map,Ye=ot.find(({title:e})=>e==="The Lost Case");if(Ye){const e=a=>[Ye.title,...Ye.paragraphs.slice(0,a)].join(" ").trim().split(/\s+/).length;it.set(Ye.text,[{end:e(1),src:Dh,alt:"Chase sets his case by the garden gate."},{end:e(5),src:Lh,alt:"Chase asks Mave about the missing case."},{end:e(6),src:jh,alt:"Chase and Mave hug beside Mom and the case."}])}const Rh=Object.assign({"./pictures/ufli-original-54-cave-in-the-maze-1.webp":Ca,"./pictures/ufli-original-54-cave-in-the-maze-2.webp":Wa,"./pictures/ufli-original-54-cave-in-the-maze-3.webp":Ma,"./pictures/ufli-original-54-cave-in-the-maze-4.webp":Ba,"./pictures/ufli-original-54-cave-in-the-maze-5.webp":Ha,"./pictures/ufli-original-54-cave-in-the-maze-6.webp":Pa,"./pictures/ufli-original-54-cave-in-the-maze-7.webp":Aa,"./pictures/ufli-original-55-kites-for-sale-1.webp":Da,"./pictures/ufli-original-55-kites-for-sale-2.webp":La,"./pictures/ufli-original-55-kites-for-sale-3.webp":ja,"./pictures/ufli-original-55-kites-for-sale-4.webp":Ra,"./pictures/ufli-original-56-the-drive-home-1.webp":Ja,"./pictures/ufli-original-56-the-drive-home-2.webp":Ga,"./pictures/ufli-original-56-the-drive-home-3.webp":Na,"./pictures/ufli-original-56-the-drive-home-4.webp":Fa,"./pictures/ufli-original-56-the-drive-home-5.webp":Ea,"./pictures/ufli-original-56-the-drive-home-6.webp":za,"./pictures/ufli-original-57-five-mile-hike-1.webp":Ka,"./pictures/ufli-original-57-five-mile-hike-2.webp":Ya,"./pictures/ufli-original-57-five-mile-hike-3.webp":Oa,"./pictures/ufli-original-57-five-mile-hike-4.webp":qa,"./pictures/ufli-original-57-five-mile-hike-5.webp":Va,"./pictures/ufli-original-57-five-mile-hike-6.webp":Qa,"./pictures/ufli-original-57-five-mile-hike-7.webp":Ua,"./pictures/ufli-original-58-june-s-flute-1.webp":Za,"./pictures/ufli-original-58-june-s-flute-2.webp":Xa,"./pictures/ufli-original-58-june-s-flute-3.webp":$a,"./pictures/ufli-original-59-a-cake-for-tess-1.webp":es,"./pictures/ufli-original-59-a-cake-for-tess-2.webp":ts,"./pictures/ufli-original-59-a-cake-for-tess-3.webp":as,"./pictures/ufli-original-59-a-cake-for-tess-4.webp":ss,"./pictures/ufli-original-59-a-cake-for-tess-5.webp":ns,"./pictures/ufli-original-60-the-mice-can-race-1.webp":os,"./pictures/ufli-original-60-the-mice-can-race-2.webp":is,"./pictures/ufli-original-60-the-mice-can-race-3.webp":ls,"./pictures/ufli-original-60-the-mice-can-race-4.webp":hs,"./pictures/ufli-original-60-the-mice-can-race-5.webp":rs,"./pictures/ufli-original-61-pete-s-pet-snake-1.webp":ds,"./pictures/ufli-original-61-pete-s-pet-snake-2.webp":us,"./pictures/ufli-original-61-pete-s-pet-snake-3.webp":ps,"./pictures/ufli-original-62-june-s-bike-shop-1.webp":cs,"./pictures/ufli-original-62-june-s-bike-shop-2.webp":gs,"./pictures/ufli-original-62-june-s-bike-shop-3.webp":fs,"./pictures/ufli-original-63-two-foxes-1.webp":ms,"./pictures/ufli-original-63-two-foxes-2.webp":bs,"./pictures/ufli-original-63-two-foxes-3.webp":ws,"./pictures/ufli-original-64-will-the-whale-1.webp":ks,"./pictures/ufli-original-64-will-the-whale-2.webp":ys,"./pictures/ufli-original-64-will-the-whale-3.webp":_s,"./pictures/ufli-original-64-will-the-whale-4.webp":vs,"./pictures/ufli-original-64-will-the-whale-5.webp":Ts,"./pictures/ufli-original-65-we-love-camp-1.webp":xs,"./pictures/ufli-original-65-we-love-camp-2.webp":Is,"./pictures/ufli-original-65-we-love-camp-3.webp":Ss,"./pictures/ufli-original-66-jo-s-friend-russ-1.webp":Cs,"./pictures/ufli-original-66-jo-s-friend-russ-2.webp":Ws,"./pictures/ufli-original-67a-mo-and-the-sandbox-1.webp":Ms,"./pictures/ufli-original-67a-mo-and-the-sandbox-2.webp":Bs,"./pictures/ufli-original-67a-mo-and-the-sandbox-3.webp":Hs,"./pictures/ufli-original-67a-mo-and-the-sandbox-4.webp":Ps,"./pictures/ufli-original-67b-the-rocket-contest-1.webp":As,"./pictures/ufli-original-67b-the-rocket-contest-2.webp":Ds,"./pictures/ufli-original-67b-the-rocket-contest-3.webp":Ls,"./pictures/ufli-original-67b-the-rocket-contest-4.webp":js,"./pictures/ufli-original-68-music-class-1.webp":Rs,"./pictures/ufli-original-68-music-class-2.webp":Js,"./pictures/ufli-original-68-music-class-3.webp":Gs,"./pictures/ufli-original-69-catching-fish-1.webp":Ns,"./pictures/ufli-original-69-catching-fish-2.webp":Fs,"./pictures/ufli-original-69-catching-fish-3.webp":Es,"./pictures/ufli-original-69-catching-fish-4.webp":zs,"./pictures/ufli-original-69-catching-fish-5.webp":Ks,"./pictures/ufli-original-70-the-lodge-1.webp":Ys,"./pictures/ufli-original-70-the-lodge-2.webp":Os,"./pictures/ufli-original-70-the-lodge-3.webp":qs,"./pictures/ufli-original-71-robin-and-butch-1.webp":Vs,"./pictures/ufli-original-71-robin-and-butch-2.webp":Qs,"./pictures/ufli-original-71-robin-and-butch-3.webp":Us,"./pictures/ufli-original-71-robin-and-butch-4.webp":Zs,"./pictures/ufli-original-71-robin-and-butch-5.webp":Xs,"./pictures/ufli-original-72-the-gold-rush-1.webp":$s,"./pictures/ufli-original-72-the-gold-rush-2.webp":en,"./pictures/ufli-original-73-plane-race-1.webp":tn,"./pictures/ufli-original-73-plane-race-2.webp":an,"./pictures/ufli-original-73-plane-race-3.webp":sn,"./pictures/ufli-original-73-plane-race-4.webp":nn,"./pictures/ufli-original-74-lily-s-puppy-1.webp":on,"./pictures/ufli-original-74-lily-s-puppy-2.webp":ln,"./pictures/ufli-original-74-lily-s-puppy-3.webp":hn,"./pictures/ufli-original-74-lily-s-puppy-4.webp":rn,"./pictures/ufli-original-75-maple-fudge-1.webp":dn,"./pictures/ufli-original-75-maple-fudge-2.webp":un,"./pictures/ufli-original-75-maple-fudge-3.webp":pn,"./pictures/ufli-original-75-maple-fudge-4.webp":cn,"./pictures/ufli-original-75-maple-fudge-5.webp":gn,"./pictures/ufli-original-75-maple-fudge-6.webp":fn,"./pictures/ufli-original-76-a-trip-to-the-jungle-1.webp":mn,"./pictures/ufli-original-76-a-trip-to-the-jungle-2.webp":bn,"./pictures/ufli-original-76-a-trip-to-the-jungle-3.webp":wn,"./pictures/ufli-original-77-the-garden-1.webp":kn,"./pictures/ufli-original-77-the-garden-2.webp":yn,"./pictures/ufli-original-77-the-garden-3.webp":_n,"./pictures/ufli-original-78-marvel-at-the-shore-1.webp":vn,"./pictures/ufli-original-78-marvel-at-the-shore-2.webp":Tn,"./pictures/ufli-original-78-marvel-at-the-shore-3.webp":xn,"./pictures/ufli-original-79-trip-to-the-market-1.webp":In,"./pictures/ufli-original-79-trip-to-the-market-2.webp":Sn,"./pictures/ufli-original-79-trip-to-the-market-3.webp":Cn,"./pictures/ufli-original-79-trip-to-the-market-4.webp":Wn,"./pictures/ufli-original-80-my-sister-s-fern-1.webp":Mn,"./pictures/ufli-original-80-my-sister-s-fern-2.webp":Bn,"./pictures/ufli-original-80-my-sister-s-fern-3.webp":Hn,"./pictures/ufli-original-81-a-turtle-can-surf-1.webp":Pn,"./pictures/ufli-original-81-a-turtle-can-surf-2.webp":An,"./pictures/ufli-original-81-a-turtle-can-surf-3.webp":Dn,"./pictures/ufli-original-81-a-turtle-can-surf-4.webp":Ln,"./pictures/ufli-original-82-the-worst-pet-ever-1.webp":jn,"./pictures/ufli-original-82-the-worst-pet-ever-2.webp":Rn,"./pictures/ufli-original-82-the-worst-pet-ever-3.webp":Jn,"./pictures/ufli-original-82-the-worst-pet-ever-4.webp":Gn,"./pictures/ufli-original-82-the-worst-pet-ever-5.webp":Nn,"./pictures/ufli-original-83-fishing-at-the-port-1.webp":Fn,"./pictures/ufli-original-83-fishing-at-the-port-2.webp":En,"./pictures/ufli-original-83-fishing-at-the-port-3.webp":zn,"./pictures/ufli-original-83-fishing-at-the-port-4.webp":Kn,"./pictures/ufli-original-84-sunday-fun-1.webp":Yn,"./pictures/ufli-original-84-sunday-fun-2.webp":On,"./pictures/ufli-original-84-sunday-fun-3.webp":qn,"./pictures/ufli-original-84-sunday-fun-4.webp":Vn,"./pictures/ufli-original-85-deep-in-the-green-forest-1.webp":Qn,"./pictures/ufli-original-85-deep-in-the-green-forest-2.webp":Un,"./pictures/ufli-original-85-deep-in-the-green-forest-3.webp":Zn,"./pictures/ufli-original-85-deep-in-the-green-forest-4.webp":Xn,"./pictures/ufli-original-85-deep-in-the-green-forest-5.webp":$n,"./pictures/ufli-original-86-a-trip-to-the-coast-1.webp":eo,"./pictures/ufli-original-86-a-trip-to-the-coast-2.webp":to,"./pictures/ufli-original-86-a-trip-to-the-coast-3.webp":ao,"./pictures/ufli-original-86-a-trip-to-the-coast-4.webp":so,"./pictures/ufli-original-87-the-right-job-1.webp":no,"./pictures/ufli-original-87-the-right-job-2.webp":oo,"./pictures/ufli-original-87-the-right-job-3.webp":io,"./pictures/ufli-original-87-the-right-job-4.webp":lo,"./pictures/ufli-original-87-the-right-job-5.webp":ho,"./pictures/ufli-original-88-aiden-s-goal-1.webp":ro,"./pictures/ufli-original-88-aiden-s-goal-2.webp":uo,"./pictures/ufli-original-88-aiden-s-goal-3.webp":po,"./pictures/ufli-original-88-aiden-s-goal-4.webp":co,"./pictures/ufli-original-88-aiden-s-goal-5.webp":go,"./pictures/ufli-original-88-aiden-s-goal-6.webp":fo,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-1.webp":mo,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-10.webp":bo,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-2.webp":wo,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-3.webp":ko,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-4.webp":yo,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-5.webp":_o,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-6.webp":vo,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-7.webp":To,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-8.webp":xo,"./pictures/ufli-supplemental-55-let-s-go-on-a-bike-ride-9.webp":Io,"./pictures/ufli-supplemental-56-the-bone-1.webp":So,"./pictures/ufli-supplemental-56-the-bone-2.webp":Co,"./pictures/ufli-supplemental-56-the-bone-3.webp":Wo,"./pictures/ufli-supplemental-56-the-bone-4.webp":Mo,"./pictures/ufli-supplemental-56-the-bone-5.webp":Bo,"./pictures/ufli-supplemental-56-the-bone-6.webp":Ho,"./pictures/ufli-supplemental-56-the-bone-7.webp":Po,"./pictures/ufli-supplemental-56-the-bone-8.webp":Ao,"./pictures/ufli-supplemental-57-bash-with-a-theme-1.webp":Do,"./pictures/ufli-supplemental-57-bash-with-a-theme-2.webp":Lo,"./pictures/ufli-supplemental-57-bash-with-a-theme-3.webp":jo,"./pictures/ufli-supplemental-57-bash-with-a-theme-4.webp":Ro,"./pictures/ufli-supplemental-57-bash-with-a-theme-5.webp":Jo,"./pictures/ufli-supplemental-57-bash-with-a-theme-6.webp":Go,"./pictures/ufli-supplemental-57-make-and-take-1.webp":No,"./pictures/ufli-supplemental-57-make-and-take-2.webp":Fo,"./pictures/ufli-supplemental-57-make-and-take-3.webp":Eo,"./pictures/ufli-supplemental-57-make-and-take-4.webp":zo,"./pictures/ufli-supplemental-57-make-and-take-5.webp":Ko,"./pictures/ufli-supplemental-57-make-and-take-6.webp":Yo,"./pictures/ufli-supplemental-57-make-and-take-7.webp":Oo,"./pictures/ufli-supplemental-58-dane-the-duke-1.webp":qo,"./pictures/ufli-supplemental-58-dane-the-duke-2.webp":Vo,"./pictures/ufli-supplemental-58-dane-the-duke-3.webp":Qo,"./pictures/ufli-supplemental-58-dane-the-duke-4.webp":Uo,"./pictures/ufli-supplemental-58-dane-the-duke-5.webp":Zo,"./pictures/ufli-supplemental-59-my-wife-suze-1.webp":Xo,"./pictures/ufli-supplemental-59-my-wife-suze-2.webp":$o,"./pictures/ufli-supplemental-59-my-wife-suze-3.webp":ei,"./pictures/ufli-supplemental-59-my-wife-suze-4.webp":ti,"./pictures/ufli-supplemental-59-shane-and-tate-hike-1.webp":ai,"./pictures/ufli-supplemental-59-shane-and-tate-hike-2.webp":si,"./pictures/ufli-supplemental-59-shane-and-tate-hike-3.webp":ni,"./pictures/ufli-supplemental-59-shane-and-tate-hike-4.webp":oi,"./pictures/ufli-supplemental-59-shane-and-tate-hike-5.webp":ii,"./pictures/ufli-supplemental-59-shane-and-tate-hike-6.webp":li,"./pictures/ufli-supplemental-62-dove-love-1.webp":hi,"./pictures/ufli-supplemental-62-dove-love-2.webp":ri,"./pictures/ufli-supplemental-62-dove-love-3.webp":di,"./pictures/ufli-supplemental-63-benches-for-the-shop-1.webp":ui,"./pictures/ufli-supplemental-63-benches-for-the-shop-2.webp":pi,"./pictures/ufli-supplemental-63-benches-for-the-shop-3.webp":ci,"./pictures/ufli-supplemental-63-the-boxes-1.webp":gi,"./pictures/ufli-supplemental-63-the-boxes-2.webp":fi,"./pictures/ufli-supplemental-63-the-boxes-3.webp":mi,"./pictures/ufli-supplemental-63-the-boxes-4.webp":bi,"./pictures/ufli-supplemental-63-the-boxes-5.webp":wi,"./pictures/ufli-supplemental-63-the-boxes-6.webp":ki,"./pictures/ufli-supplemental-63-the-boxes-7.webp":yi,"./pictures/ufli-supplemental-63-the-boxes-8.webp":_i,"./pictures/ufli-supplemental-64-a-get-well-note-1.webp":vi,"./pictures/ufli-supplemental-64-a-get-well-note-2.webp":Ti,"./pictures/ufli-supplemental-64-a-get-well-note-3.webp":xi,"./pictures/ufli-supplemental-64-a-get-well-note-4.webp":Ii,"./pictures/ufli-supplemental-64-a-get-well-note-5.webp":Si,"./pictures/ufli-supplemental-64-a-get-well-note-6.webp":Ci,"./pictures/ufli-supplemental-64-a-get-well-note-7.webp":Wi,"./pictures/ufli-supplemental-64-brent-s-snacks-1.webp":Mi,"./pictures/ufli-supplemental-64-brent-s-snacks-2.webp":Bi,"./pictures/ufli-supplemental-64-brent-s-snacks-3.webp":Hi,"./pictures/ufli-supplemental-64-brent-s-snacks-4.webp":Pi,"./pictures/ufli-supplemental-64-brent-s-snacks-5.webp":Ai,"./pictures/ufli-supplemental-65-packing-for-the-trip-1.webp":Di,"./pictures/ufli-supplemental-65-packing-for-the-trip-2.webp":Li,"./pictures/ufli-supplemental-65-packing-for-the-trip-3.webp":ji,"./pictures/ufli-supplemental-65-packing-for-the-trip-4.webp":Ri,"./pictures/ufli-supplemental-65-the-best-job-for-me-1.webp":Ji,"./pictures/ufli-supplemental-65-the-best-job-for-me-2.webp":Gi,"./pictures/ufli-supplemental-65-the-best-job-for-me-3.webp":Ni,"./pictures/ufli-supplemental-66-camping-in-the-grove-1.webp":Fi,"./pictures/ufli-supplemental-66-camping-in-the-grove-2.webp":Ei,"./pictures/ufli-supplemental-66-camping-in-the-grove-3.webp":zi,"./pictures/ufli-supplemental-66-camping-in-the-grove-4.webp":Ki,"./pictures/ufli-supplemental-66-camping-in-the-grove-5.webp":Yi,"./pictures/ufli-supplemental-66-camping-in-the-grove-6.webp":Oi,"./pictures/ufli-supplemental-66-my-pet-po-1.webp":qi,"./pictures/ufli-supplemental-66-my-pet-po-2.webp":Vi,"./pictures/ufli-supplemental-66-my-pet-po-3.webp":Qi,"./pictures/ufli-supplemental-66-my-pet-po-4.webp":Ui,"./pictures/ufli-supplemental-66-my-pet-po-5.webp":Zi,"./pictures/ufli-supplemental-66-my-pet-po-6.webp":Xi,"./pictures/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-1.webp":$i,"./pictures/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-2.webp":el,"./pictures/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-3.webp":tl,"./pictures/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-4.webp":al,"./pictures/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-5.webp":sl,"./pictures/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-6.webp":nl,"./pictures/ufli-supplemental-67a-sage-and-stepmom-pack-lunch-7.webp":ol,"./pictures/ufli-supplemental-67a-the-big-game-1.webp":il,"./pictures/ufli-supplemental-67a-the-big-game-2.webp":ll,"./pictures/ufli-supplemental-67a-the-big-game-3.webp":hl,"./pictures/ufli-supplemental-67a-the-big-game-4.webp":rl,"./pictures/ufli-supplemental-67a-the-big-game-5.webp":dl,"./pictures/ufli-supplemental-67b-a-sunset-picnic-1.webp":ul,"./pictures/ufli-supplemental-67b-a-sunset-picnic-2.webp":pl,"./pictures/ufli-supplemental-67b-a-sunset-picnic-3.webp":cl,"./pictures/ufli-supplemental-67b-a-sunset-picnic-4.webp":gl,"./pictures/ufli-supplemental-67b-a-sunset-picnic-5.webp":fl,"./pictures/ufli-supplemental-67b-the-game-of-tennis-1.webp":ml,"./pictures/ufli-supplemental-67b-the-game-of-tennis-2.webp":bl,"./pictures/ufli-supplemental-67b-the-game-of-tennis-3.webp":wl,"./pictures/ufli-supplemental-67b-the-game-of-tennis-4.webp":kl,"./pictures/ufli-supplemental-68-fun-moments-with-noel-and-keke-1.webp":yl,"./pictures/ufli-supplemental-68-fun-moments-with-noel-and-keke-2.webp":_l,"./pictures/ufli-supplemental-68-fun-moments-with-noel-and-keke-3.webp":vl,"./pictures/ufli-supplemental-68-fun-moments-with-noel-and-keke-4.webp":Tl,"./pictures/ufli-supplemental-68-fun-moments-with-noel-and-keke-5.webp":xl,"./pictures/ufli-supplemental-68-fun-moments-with-noel-and-keke-6.webp":Il,"./pictures/ufli-supplemental-68-fun-moments-with-noel-and-keke-7.webp":Sl,"./pictures/ufli-supplemental-68-the-pumpkin-place-1.webp":Cl,"./pictures/ufli-supplemental-68-the-pumpkin-place-2.webp":Wl,"./pictures/ufli-supplemental-68-the-pumpkin-place-3.webp":Ml,"./pictures/ufli-supplemental-68-the-pumpkin-place-4.webp":Bl,"./pictures/ufli-supplemental-68-the-pumpkin-place-5.webp":Hl,"./pictures/ufli-supplemental-68-the-pumpkin-place-6.webp":Pl,"./pictures/ufli-supplemental-68-the-pumpkin-place-7.webp":Al,"./pictures/ufli-supplemental-72-hide-and-find-1.webp":Dl,"./pictures/ufli-supplemental-72-hide-and-find-2.webp":Ll,"./pictures/ufli-supplemental-72-hide-and-find-3.webp":jl,"./pictures/ufli-supplemental-72-hide-and-find-4.webp":Rl,"./pictures/ufli-supplemental-72-hide-and-find-5.webp":Jl,"./pictures/ufli-supplemental-72-hide-and-find-6.webp":Gl,"./pictures/ufli-supplemental-72-hide-and-find-7.webp":Nl,"./pictures/ufli-supplemental-76-henry-and-the-sock-1.webp":Fl,"./pictures/ufli-supplemental-76-henry-and-the-sock-2.webp":El,"./pictures/ufli-supplemental-76-henry-and-the-sock-3.webp":zl,"./pictures/ufli-supplemental-76-henry-and-the-sock-4.webp":Kl,"./pictures/ufli-supplemental-82-the-nurse-workshop-1.webp":Yl,"./pictures/ufli-supplemental-82-the-nurse-workshop-2.webp":Ol,"./pictures/ufli-supplemental-82-the-nurse-workshop-3.webp":ql,"./pictures/ufli-supplemental-82-the-nurse-workshop-4.webp":Vl,"./pictures/ufli-supplemental-82-the-nurse-workshop-5.webp":Ql,"./pictures/ufli-supplemental-82-the-nurse-workshop-6.webp":Ul,"./pictures/ufli-supplemental-83-backyard-garden-1.webp":Zl,"./pictures/ufli-supplemental-83-backyard-garden-2.webp":Xl,"./pictures/ufli-supplemental-83-backyard-garden-3.webp":$l,"./pictures/ufli-supplemental-83-backyard-garden-4.webp":eh,"./pictures/ufli-supplemental-84-playing-at-the-arcade-1.webp":th,"./pictures/ufli-supplemental-84-playing-at-the-arcade-2.webp":ah,"./pictures/ufli-supplemental-84-playing-at-the-arcade-3.webp":sh,"./pictures/ufli-supplemental-84-playing-at-the-arcade-4.webp":nh,"./pictures/ufli-supplemental-84-playing-at-the-arcade-5.webp":oh,"./pictures/ufli-supplemental-84-playing-at-the-arcade-6.webp":ih,"./pictures/ufli-supplemental-84-playing-at-the-arcade-7.webp":lh,"./pictures/ufli-supplemental-84-playing-at-the-arcade-8.webp":hh,"./pictures/ufli-supplemental-85-jay-s-jeep-1.webp":rh,"./pictures/ufli-supplemental-85-jay-s-jeep-2.webp":dh,"./pictures/ufli-supplemental-85-jay-s-jeep-3.webp":uh,"./pictures/ufli-supplemental-85-jay-s-jeep-4.webp":ph,"./pictures/ufli-supplemental-85-jay-s-jeep-5.webp":ch,"./pictures/ufli-supplemental-85-jay-s-jeep-6.webp":gh,"./pictures/ufli-supplemental-85-jay-s-jeep-7.webp":fh,"./pictures/ufli-supplemental-85-jay-s-jeep-8.webp":mh,"./pictures/ufli-supplemental-86-the-snowy-coast-1.webp":bh,"./pictures/ufli-supplemental-86-the-snowy-coast-2.webp":wh,"./pictures/ufli-supplemental-86-the-snowy-coast-3.webp":kh,"./pictures/ufli-supplemental-86-the-snowy-coast-4.webp":yh,"./pictures/ufli-supplemental-86-the-snowy-coast-5.webp":_h,"./pictures/ufli-supplemental-86-the-snowy-coast-6.webp":vh,"./pictures/ufli-supplemental-86-the-snowy-coast-7.webp":Th,"./pictures/ufli-supplemental-86-the-snowy-coast-8.webp":xh,"./pictures/ufli-supplemental-87-night-light-1.webp":Ih,"./pictures/ufli-supplemental-87-night-light-2.webp":Sh,"./pictures/ufli-supplemental-87-night-light-3.webp":Ch,"./pictures/ufli-supplemental-87-night-light-4.webp":Wh,"./pictures/ufli-supplemental-87-night-light-5.webp":Mh,"./pictures/ufli-supplemental-87-night-light-6.webp":Bh,"./pictures/ufli-supplemental-87-night-light-7.webp":Hh,"./pictures/ufli-supplemental-87-night-light-8.webp":Ph}),Jh=Ah;for(const{type:e,title:a,id:o,scenes:t}of Jh){const l=(e==="original"?Bt:ot).find(i=>i.id===o&&i.title===a);l&&it.set(l.text,t.map(({file:i,end:s,alt:r})=>({end:s,alt:r,src:Rh["./pictures/"+i]})))}const Gh={54:["Why did Dale and Jade go into the maze?","What finally opened the gate?","What did Jade say to help Dale keep going?"],55:["How did Mike attach the kites to his bike?","What happened to the kites as Mike rode?","What did the kids do after Mike called out that the kites were for sale?"],56:["What did Hope spot on the way home?","What did Dad do when they found the shop on fire?","How did the fire trucks help save the shop?"],57:["Who asked Chan to go on a hike?","What could Eve and Chan see from the top of the hill?","What did Chan say or do at the end that shows he enjoyed the hike?"],58:["How did June and Luke make music together at lunch?","Why was the last song special to June?"],59:["Why did Niles and Blake want to make a white cake for Tess?","What did they ask Dad to help with?","Why did Blake tell Niles to leave the cake whole?"],60:["How did Grace know she had enough money for the mice?","What did Grace make for the mice when she got home?","What did the mice do when Grace said “GO”?"],61:["Why does Pete lock Steve’s cage?","What can Steve do near the rocks in his cage?","How does Pete feel about Steve even when his skin starts to shed?"],62:["What did Steve and Grace each like about the bike they chose?","How can you tell Steve and Grace were happy when they left the shop?"],63:["Where do the foxes live?","How does Alex treat the foxes when he goes for a walk?","Why doesn’t Alex get to see the foxes as often as he wants to?"],64:["What did Will and his pod find when they reached the cove?","What did the fish do when the whales splashed them?","What were the shrimp doing while the whales and fish played?"],65:["What are two different ways the kids spend time at camp?","How do the kids feel about camp ending?"],66:["What do Jo and Russ do together in the fall and in the spring?","How do they share the work of bringing food and drinks to the lake?"],"67a":["What was Mo doing when Grandmom called him for his bath?","Why did Grandmom say Mo needed a bath?","How did Mo feel about the bath after he took it?"],"67b":["What did a rocket have to do to win the prize?","How did Denzel and Edwin get ready to watch the contest?","Which rocket won?"],68:["Why does the narrator like music class so much?","What does the narrator pretend during a solo?","What do the narrator’s friends do after the solo?"]},Nh={37:["Who does Chase think took his case?","Why did Mom move the case?","How can you tell Chase and Mave made up?"],38:["Why did Blake and Mike want to ride fast?","How did Blake help Mike after they crashed?","Where did the two friends end up with their kite?"],39:["Why did Mom call Cole?","What did Cole do to get the bone back?","What did Mom say after Cole got the bone?"],40:["How did Slone decorate her cake in white and pink?","What did they add to the frame to decorate it?","What did Blaze and Slone do with the things they made at the end?"],41:["What shape did Steve and Cade want to make the cake?","How did Steve plan to invite Mike?","What do you think the party theme was? Which detail gives you a clue?"],42:["What did Dane do that the other dukes did not do?","How did Dane help the duke who fell off his bike?","What did that duke come to understand about Dane?"],43:["Why did Tate want to keep hiking instead of stopping to rest?","What made Shane jump up from the log?","What did the friends do after Shane realized they had sat in a hive?"],44:["What is one thing the narrator remembers about the wedding party?","Why does riding in the white truck still make the narrator smile?"],45:["What does the narrator do that helps the doves come close?","Where do the doves go after they finish eating?"],46:["What did the bosses ask Chase and Kate to make?","How did Chase and Kate work together to make the benches?","What did the bosses ask them to make next?"],47:["What were Dad and Brice trying to do when they opened the boxes?","Why did Dad want to keep the glasses?","What was funny about how Brice’s sorting turned out?"],48:["Why did Dad put two extra snacks in Brent’s bag?","What did Brent do when he saw his friends had no snacks?","What surprised Brent about sharing his snacks?"],49:["Why was Hope away from school?","What did the class plan to send to Hope?","What did Miss Hall want Hope to know from the note?"],50:["How does the narrator feel about selling plants?","What kind of work does the narrator want to try?","What is the narrator worried might happen in the new job?"],51:["What did Dad rent for the trip?","Why was Jace looking for a rake and a dip net?","What did Mom notice when she checked the packing list?"],52:["Which of Luke’s first ideas did Jan want to skip?","How did Luke change the plan so Jan would want to go?","What did the friends do when the sun set?"],53:["What would Po rather do than go for a walk?","What does Po do after he stops walking?","Why do you think the narrator decides to sit beside Po?"],54:["How did Sage and Stepmom make the lunch special for Jane?","What did the group do at the pond after lunch?","Why did they leave the pond earlier than usual?"],55:["Why couldn’t Mom take the narrator to the game?","How did the narrator get to go to the game anyway?","How did the narrator and Stepdad share their trip with Mom?"],56:["How did Janet and Robin share the job of packing?","What did Robin say that shows she enjoyed the picnic?"],57:["What equipment does the passage say you need to play tennis?","What do you use the racket to do?","According to the passage, how many games do you need to win a set?"],58:["Why did Noel want to visit Levi’s Ranch?","Why did the friends need to get going quickly?"],59:["Why did Raven leave the first pumpkin behind?","What made the next pumpkin a good choice for Raven?","What did Raven think about after she put the pumpkin in her truck?"]},lt=new Map;for(const e of Bt){const a=Gh[e.id];a&&lt.set(e.text,a)}for(const e of ot){const a=Nh[e.sourcePage];a&&lt.set(e.text,a)}const M={lastText:"readAlong:lastText",pictureMode:"readAlong:pictureMode",textColor:"readAlong:textColor",backgroundColor:"readAlong:backgroundColor",highlightBgColor:"readAlong:highlightBgColor",highlightTextColor:"readAlong:highlightTextColor",fontSize:"readAlong:fontSize",wordSpacing:"readAlong:wordSpacing",characterSpacing:"readAlong:characterSpacing",lineSpacing:"readAlong:lineSpacing",minimapVisible:"readAlong:minimapVisible",minimapSide:"readAlong:minimapSide",minimapDefaultsVersion:"readAlong:minimapDefaults:v2",showLeadingWord:"readAlong:showLeadingWord",showComprehensionQuestions:"readAlong:showComprehensionQuestions"},Fh=`This is an example text.

Use the arrow keys to move the highlight through the words. Hold Shift with the left or right arrow to move letter by letter, and adjust settings using the sidebar.

Click any word to jump to it. The active word remains centred as you progress.`,G={textColor:"#ffffff",backgroundColor:"#000000",highlightBgColor:"#003366",highlightTextColor:"#ffffff",fontSize:36,wordSpacing:0,characterSpacing:0,lineSpacing:1.6,minimapVisible:!0,minimapSide:"left",showLeadingWord:!0},$t=[{inputId:"text-color",cssProperty:"--text-color",storageKey:M.textColor,fallback:G.textColor},{inputId:"background-color",cssProperty:"--background-color",storageKey:M.backgroundColor,fallback:G.backgroundColor},{inputId:"highlight-bg-color",cssProperty:"--highlight-bg-color",storageKey:M.highlightBgColor,fallback:G.highlightBgColor},{inputId:"highlight-text-color",cssProperty:"--highlight-text-color",storageKey:M.highlightTextColor,fallback:G.highlightTextColor}],T=e=>{const a=document.getElementById(e);if(!a)throw new Error(`Missing #${e}`);return a},v=T("text-container"),be=T("sidebar"),Ze=T("sidebar-toggle"),Eh=T("sidebar-close"),U=T("fullscreen-toggle"),bt=T("fullscreen-status"),E=T("text-input"),We=T("picture-mode"),ge=T("story-picture");let Ht;function ea(){const e=We.checked&&Ht?.find(({end:a})=>x<a);if(!e){ge.hidden=!0;return}ge.getAttribute("src")!==e.src&&(ge.src=e.src,ge.alt=e.alt),ge.hidden=!1}const zh=T("ufli-open"),X=T("ufli-dialog"),Kt=T("ufli-grid"),wt=T("text-status"),we=T("font-size-range"),Ie=T("font-size-number"),ht=T("word-spacing-range"),Kh=T("word-spacing-value"),rt=T("character-spacing-range"),Yh=T("character-spacing-value"),dt=T("line-spacing-range"),Oh=T("line-spacing-value"),J=T("minimap"),Yt=T("minimap-content"),vt=T("minimap-viewport"),Se=T("minimap-visible"),Xe=T("minimap-side"),Me=T("show-leading-word"),Be=T("show-comprehension-questions"),j=T("colour-popover"),qh=T("colour-popover-title"),Vh=T("colour-popover-done"),se=T("colour-field"),Ot=T("colour-field-cursor"),Tt=T("colour-hue"),He=T("colour-saturation"),xt=T("colour-brightness"),F=T("colour-hex"),ut=Array.from(document.querySelectorAll(".colour-trigger"));let W=[],he=[],$e=[],Qe=-1,fe=-1,It=-1,Ue=-1,xe=0,Pe=!1,ie=null,q=null,St="",Oe=null,Ct=[],et="",ve=null,me=null;const _e=5e3,kt=512;let x=0,D=0,le=null,Wt=null,qe=null,Pt=!1,re=null,tt=null,Ae=null,ke=0,de=0,ue=1;function at(){wt.textContent=Pe?"Preparing text…":St,wt.hidden=!wt.textContent}function pt(){if(q!==null&&clearTimeout(q),q=null,!nt){try{localStorage.setItem(M.lastText,E.value),St=""}catch{St="This text could not be saved in your browser. Keep a copy before closing the page."}at()}}function K(e,a){if(!nt)try{localStorage.setItem(e,a)}catch{}}const Ve=(e,a,o,t)=>{const n=Number.parseFloat(localStorage.getItem(e)??"");return Number.isFinite(n)?Math.min(t,Math.max(o,n)):a},yt=e=>e.toFixed(2).replace(/\.00$/,"").replace(/(\.\d)0$/,"$1"),$=(e,a=0,o=1)=>Math.min(o,Math.max(a,e)),Je=e=>{const a=e.trim().replace(/^#/,"");return/^[0-9a-f]{6}$/i.test(a)?`#${a.toUpperCase()}`:null},ta=e=>{const a=Je(e)??"#000000",o=Number.parseInt(a.slice(1,3),16)/255,t=Number.parseInt(a.slice(3,5),16)/255,n=Number.parseInt(a.slice(5,7),16)/255,l=Math.max(o,t,n),i=Math.min(o,t,n),s=l-i;let r=0;return s>0&&(l===o?r=60*((t-n)/s%6):l===t?r=60*((n-o)/s+2):r=60*((o-t)/s+4)),r<0&&(r+=360),{hue:r,saturation:l===0?0:s/l,brightness:l}},Qh=(e,a,o)=>{const t=(e%360+360)%360,n=o*a,l=n*(1-Math.abs(t/60%2-1)),i=o-n;let s=0,r=0,m=0;return t<60?[s,r]=[n,l]:t<120?[s,r]=[l,n]:t<180?[r,m]=[n,l]:t<240?[r,m]=[l,n]:t<300?[s,m]=[l,n]:[s,m]=[n,l],`#${[s,r,m].map(b=>Math.round((b+i)*255).toString(16).padStart(2,"0")).join("")}`.toUpperCase()},Uh=(e,a)=>{const o=ut.find(n=>n.dataset.colourFor===e);if(!o)return;o.querySelector(".colour-trigger-swatch")?.style.setProperty("--swatch-colour",a);const t=o.querySelector("output");t&&(t.value=a),o.setAttribute("aria-label",`Choose ${o.dataset.colourLabel??"colour"}, currently ${a}`)},At=(e,a)=>{const o=Je(a),t=$t.find(l=>l.inputId===e);if(!o||!t)return!1;const n=T(e);return n.value=o,document.documentElement.style.setProperty(t.cssProperty,o),K(t.storageKey,o),Uh(e,o),!0},Dt=()=>{j.style.setProperty("--picker-hue",String(ke)),Tt.value=String(Math.round(ke)),He.value=String(Math.round(de*100)),xt.value=String(Math.round(ue*100)),Ot.style.left=`${de*100}%`,Ot.style.top=`${(1-ue)*100}%`},ct=()=>{if(!re)return;const e=Qh(ke,de,ue);At(re.id,e),F.value=e,F.removeAttribute("aria-invalid"),Dt()},st=()=>{if(!tt||!j.matches(":popover-open"))return;const e=tt.getBoundingClientRect(),a=j.getBoundingClientRect(),o=8,t=7,n=$(e.right-a.width,o,Math.max(o,window.innerWidth-a.width-o)),l=e.bottom+t,i=l+a.height<=window.innerHeight-o?l:e.top-a.height-t,s=$(i,o,Math.max(o,window.innerHeight-a.height-o));j.style.left=`${n}px`,j.style.top=`${s}px`},Zh=e=>{const a=e.dataset.colourFor;if(!a)return;const o=T(a),t=ta(o.value);re=o,tt=e,ke=t.hue,de=t.saturation,ue=t.brightness,qh.textContent=e.dataset.colourLabel??"Choose colour",F.value=Je(o.value)??"#000000",F.removeAttribute("aria-invalid"),ut.forEach(n=>n.setAttribute("aria-expanded",String(n===e))),Dt(),j.matches(":popover-open")?(st(),He.focus({preventScroll:!0})):(j.style.visibility="hidden",j.showPopover(),requestAnimationFrame(()=>{st(),j.style.visibility="visible",He.focus({preventScroll:!0})}))},Lt=e=>{const a=se.getBoundingClientRect();de=$((e.clientX-a.left)/Math.max(1,a.width)),ue=1-$((e.clientY-a.top)/Math.max(1,a.height)),ct()},Ge=e=>{be.classList.toggle("open",e),be.setAttribute("aria-hidden",String(!e)),Ze.setAttribute("aria-expanded",String(e)),Ze.setAttribute("aria-label",e?"Close settings":"Open settings"),!e&&j.matches(":popover-open")&&j.hidePopover()},jt=()=>{const e=Se.checked,a=Xe.value==="left"?"left":"right";J.hidden=!e,J.className=a,v.classList.toggle("minimap-visible",e),v.classList.toggle("minimap-left",e&&a==="left"),v.classList.toggle("minimap-right",e&&a==="right"),K(M.minimapVisible,String(e)),K(M.minimapSide,a),pe()},aa=()=>{K(M.showLeadingWord,String(Me.checked)),gt()},De=()=>{me!==null&&clearTimeout(me),me=null;const e=Math.min(120,Math.max(12,Number.parseFloat(we.value)||G.fontSize)),a=Number.parseFloat(ht.value)||0,o=Number.parseFloat(rt.value)||0,t=Number.parseFloat(dt.value)||G.lineSpacing;we.value=String(e),Ie.value=String(e),Kh.value=`${yt(a)} em`,Yh.value=`${yt(o)} em`,Oh.value=`${yt(t)}×`,v.style.fontSize=`${e}px`,v.style.wordSpacing=`${a}em`,v.style.letterSpacing=`${o}em`,v.style.lineHeight=String(t),K(M.fontSize,String(e)),K(M.wordSpacing,String(a)),K(M.characterSpacing,String(o)),K(M.lineSpacing,String(t)),pe(),requestAnimationFrame(Ee)},Ne=()=>{me!==null&&clearTimeout(me),W.length>_e?me=window.setTimeout(De,120):De()};function Xh(){We.checked=localStorage.getItem(M.pictureMode)==="true";const e=localStorage.getItem(M.lastText)??Fh,a=e.replace(/\n{2,}/g,`
`),o=je.find(n=>n.text.replace(/\n{2,}/g,`
`)===a);E.value=nt?.text??o?.text??e,E.value!==e&&pt(),$t.forEach(({inputId:n,storageKey:l,fallback:i})=>{At(n,localStorage.getItem(l)??i)}),we.value=String(Ve(M.fontSize,G.fontSize,12,120)),ht.value=String(Ve(M.wordSpacing,G.wordSpacing,0,2)),rt.value=String(Ve(M.characterSpacing,G.characterSpacing,0,.25)),dt.value=String(Ve(M.lineSpacing,G.lineSpacing,1,3)),localStorage.getItem(M.minimapDefaultsVersion)!=="2"?(Se.checked=G.minimapVisible,Xe.value=G.minimapSide,K(M.minimapDefaultsVersion,"2")):(Se.checked=localStorage.getItem(M.minimapVisible)!=="false",Xe.value=localStorage.getItem(M.minimapSide)==="right"?"right":G.minimapSide);const t=localStorage.getItem(M.showLeadingWord);Me.checked=t===null?G.showLeadingWord:t==="true",Be.checked=localStorage.getItem(M.showComprehensionQuestions)==="true",nt&&(We.checked=!1,Se.checked=!1,Me.checked=!1,Be.checked=!0),Jt(),De(),jt(),aa()}async function Le(e,a=!1){const o=++xe;Pe=!0,v.setAttribute("aria-busy","true"),at(),E.spellcheck=e.length<2e4;const t=[],n=[],l=[],i=document.createDocumentFragment();let s=performance.now();if(e){const g=e.replace(/\r\n?/g,`
`).split(`
`),p=g.length,k=Be.checked?lt.get(e):void 0,S=k?document.createElement("ol"):null;k&&g.push(...k);for(const[I,B]of g.entries()){const L=document.createElement("p"),z=t.length;if(!B.trim())L.className="empty-line",L.append(document.createElement("br"));else{const O=B.trim().split(/\s+/);for(let ce=0;ce<O.length;ce++){const V=O[ce],ne=document.createElement("span");if(ne.className="word",ne.textContent=V,ne.dataset.index=String(t.length),L.append(ne),ce<O.length-1&&L.append(document.createTextNode(" ")),t.push(ne),n.push(V),t.length%128===0&&performance.now()-s>=8){if(await new Promise(d=>setTimeout(d,0)),o!==xe)return;s=performance.now()}}}if(S&&I>=p){const O=document.createElement("li");O.append(L),S.append(O)}else i.append(L);if(l.push({element:L,startWordIndex:z,endWordIndex:t.length-1,characters:B.trim().length}),performance.now()-s>=8){if(await new Promise(O=>setTimeout(O,0)),o!==xe)return;s=performance.now()}}if(S){const I=document.createElement("section");I.className="comprehension-questions",I.setAttribute("aria-label","Comprehension questions"),I.append(S),i.append(I)}}if(o!==xe)return;Fe();const r=x,m=a?v.scrollTop:0;W=t,he=n,$e=l,Ht=it.get(e),v.replaceChildren(i),v.classList.toggle("large-document",W.length>_e),et="",Qe=fe=Ue=-1,It=-1,x=Math.min(x,Math.max(0,W.length-1));const b=Y(x).length;D=a&&x===r?Math.min(D,b):b,Pe=!1,v.setAttribute("aria-busy","false"),at(),sa(),gt(),a?v.scrollTop=m:Ee(),pe()}function Y(e){return Array.from(he[e]??"")}function $h(e,a){const o=Y(a),t=a<x||a===x&&D>=o.length;if(e.classList.toggle("highlighted",t),a!==x||D<=0||t){e.firstElementChild&&e.replaceChildren(he[a]??"");return}const n=document.createElement("span");n.className="character-highlighted",n.textContent=o.slice(0,D).join(""),e.replaceChildren(n,o.slice(D).join(""))}function gt(){(Ht||!ge.hidden)&&ea();const e=D<Y(x).length,a=x-(e?1:0);for(let t=Math.min(Qe,a)+1;t<=Math.max(Qe,a);t++)W[t]?.classList.toggle("highlighted",t<=a);if(Qe=a,fe!==x){const t=W[fe];t?.firstElementChild&&t.replaceChildren(he[fe])}if(fe!==x||It!==D){const t=W[x];t&&$h(t,x),fe=x,It=D}let o=-1;if(Me.checked)for(o=e?x:x+1;o<W.length&&Mt(he[o]);)o+=1;o!==Ue&&(W[Ue]?.classList.remove("leading-word"),W[o]?.classList.add("leading-word"),Ue=o),na()}function Mt(e){return/^[.,;:!?]+$/.test(e)}function Fe(){le!==null&&cancelAnimationFrame(le),le=null,Wt=null}function er(e,a,o){Wt=a;const t=()=>{const s=Wt?.()??e.scrollTop,r=Math.max(0,e.scrollHeight-e.clientHeight);return Math.min(r,Math.max(0,s))};if(Sa()){const s=t();Fe(),e.scrollTop=s;return}if(le!==null)return;let n=performance.now(),l=0;const i=s=>{const r=t(),m=r-e.scrollTop;if(Math.abs(m)<=1){e.scrollTop=r,l++,le=l<3?requestAnimationFrame(i):null;return}l=0;const b=Math.max(0,s-n);n=s;const g=Math.abs(m)*(1-Math.exp(-b/(o/4)));e.scrollTop+=Math.sign(m)*Math.min(Math.abs(m),Math.max(1,g)),le=requestAnimationFrame(i)};le=requestAnimationFrame(i)}function qt(){const e=W[x];if(!e)return v.scrollTop;W.length>_e&&e.parentElement!==ve&&(ve?.style.removeProperty("content-visibility"),ve=e.parentElement,ve&&(ve.style.contentVisibility="visible"));const a=e.offsetTop,o=e.offsetHeight,t=v.clientHeight,n=Math.min(o,t*.15,Math.max(0,(t-o)/2));return a<v.scrollTop+n?v.scrollTop=Math.max(0,a-n):a+o>v.scrollTop+t-n&&(v.scrollTop=a+o-t+n),a-t/2+o/2}function Ee(){W[x]&&(qt(),er(v,qt,320))}function sa(){if(W.length<=_e)return;const e=getComputedStyle(v),a=Math.max(1,v.clientWidth-parseFloat(e.paddingLeft)-parseFloat(e.paddingRight)),o=`${a}|${e.font}|${e.letterSpacing}|${e.wordSpacing}|${e.lineHeight}`;if(o===et)return;et=o;const t=document.createElement("canvas").getContext("2d");t&&(t.font=e.font);const n="The reader walked through the quiet village.",l=(t?.measureText(n).width??n.length*parseFloat(e.fontSize)*.5)/n.length,i=parseFloat(e.letterSpacing)||0,s=parseFloat(e.wordSpacing)||0,r=parseFloat(e.lineHeight);for(const m of $e){const b=Math.max(0,m.endWordIndex-m.startWordIndex+1),g=m.characters*(l+i)+b*s,p=Math.max(1,Math.ceil(g/(a*.9)))*r;m.element.style.containIntrinsicSize=`auto ${p}px`}}function pe(){Oe!==null&&clearTimeout(Oe),Oe=window.setTimeout(()=>{Oe=null,qe!==null&&cancelAnimationFrame(qe),qe=requestAnimationFrame(()=>{qe=null,!Pe&&(sa(),tr())})},120)}function tr(){if(J.hidden)return;const e=getComputedStyle(v),a=parseFloat(e.paddingLeft),o=Math.max(1,v.clientWidth-a-parseFloat(e.paddingRight)),t=v.getBoundingClientRect(),n=t.left+a;let l=[];if(W.length>_e){const b=$e.filter(k=>k.endWordIndex>=k.startWordIndex).map(k=>({...k,top:k.element.offsetTop,height:k.element.offsetHeight})),g=Math.max(1,Math.ceil(W.length/kt));let p=0;for(let k=0;k<W.length;k+=g){for(;p+1<b.length&&k>b[p].endWordIndex;)p++;const S=b[p];if(!S)break;const I=(k-S.startWordIndex)/Math.max(1,S.endWordIndex-S.startWordIndex+1);l.push({leftRatio:0,widthRatio:.9,densityRatio:.9,documentTop:S.top+I*S.height,startWordIndex:k,endWordIndex:Math.min(W.length-1,k+g-1)})}J.dataset.layoutEngine="paragraph-overview"}else{for(const b of $e){const g=new Map;for(let p=b.startWordIndex;p<=b.endWordIndex;p++)for(const k of W[p].getClientRects()){if(k.width<=0||k.height<=0)continue;const S=k.top-t.top+v.scrollTop,I=Math.round(S*2)/2,B=g.get(I);B?(B.left=Math.min(B.left,k.left),B.right=Math.max(B.right,k.right),B.end=p):g.set(I,{left:k.left,right:k.right,top:S,start:p,end:p})}for(const p of g.values()){const k=$((p.left-n)/o),S=Math.min(1-k,(p.right-p.left)/o);l.push({leftRatio:k,widthRatio:S,densityRatio:S,documentTop:p.top,startWordIndex:p.start,endWordIndex:p.end})}}J.dataset.layoutEngine="dom"}if(l.length>kt){const b=Math.ceil(l.length/kt),g=[];for(let p=0;p<l.length;p+=b)g.push({...l[p],endWordIndex:l[Math.min(l.length-1,p+b-1)].endWordIndex});l=g}const i=document.createDocumentFragment(),s=Math.max(1,Yt.clientHeight),r=Math.max(1,v.scrollHeight),m=Math.min(6,Math.max(1,s/Math.max(1,l.length)*.48));Ct=[];for(const b of l){const g=document.createElement("span");g.className="minimap-line",g.style.top=`${$(b.documentTop/r*s,0,s-m)}px`,g.style.left=`${b.leftRatio*100}%`,g.style.width=`${Math.max(5,b.widthRatio*100)}%`,g.style.height=`${m}px`,i.append(g),Ct.push({element:g,start:b.startWordIndex,end:b.endWordIndex,progress:-1})}Yt.replaceChildren(i),na(),oa()}function na(){if(J.hidden)return;const e=D/Math.max(1,Y(x).length);for(const a of Ct){const o=$((x-a.start+e)/Math.max(1,a.end-a.start+1));o!==a.progress&&(a.progress=o,a.element.style.setProperty("--read-progress",`${o*100}%`),a.element.classList.toggle("read",o===1),a.element.classList.toggle("reading",o>0&&o<1))}}function oa(){if(J.hidden)return;const e=J.clientHeight,a=Math.max(0,v.scrollHeight-v.clientHeight),o=Math.min(1,v.clientHeight/Math.max(1,v.scrollHeight)),t=Math.min(e,Math.max(24,e*o)),n=a===0?0:v.scrollTop/a*(e-t);vt.style.height=`${t}px`,vt.style.transform=`translateY(${n}px)`}function ia(e){const a=J.getBoundingClientRect(),o=vt.getBoundingClientRect().height,t=Math.max(1,a.height-o),n=Math.min(t,Math.max(0,e.clientY-a.top-o/2)),l=Math.max(0,v.scrollHeight-v.clientHeight);v.scrollTop=n/t*l}Ze.addEventListener("click",()=>Ge(!be.classList.contains("open")));Eh.addEventListener("click",()=>Ge(!1));const je=[...Bt.map(e=>({...e,supplemental:!1})),...ot.map(e=>({...e,supplemental:!0}))].sort((e,a)=>e.id.localeCompare(a.id,"en",{numeric:!0})),ft=T("passage-qr"),ar=va(ft,{app:"read-along-highlighter",title:"UFLI passage"}),Re=T(ft.getAttribute("aria-controls"));document.body.append(Re);const Rt=T("projected-qr"),la=T("projected-qr-expand"),sr=T("projected-qr-close"),ze=document.createElement("button");ze.type="button";ze.className="passage-qr-minimize";ze.textContent="Minimize";Re.querySelector("button").before(ze);ze.addEventListener("click",()=>{const e=Re.querySelector(".tool-qr-code svg");e&&(la.replaceChildren(e.cloneNode(!0)),Re.close(),Ge(!1),Rt.hidden=!1,v.focus({preventScroll:!0}))});la.addEventListener("click",()=>ft.click());sr.addEventListener("click",()=>{Rt.hidden=!0,v.focus({preventScroll:!0})});function ha(e){return`#${e.supplemental?"supplemental":"ufli"}=${encodeURIComponent(e.id)}`}const nt=je.find(e=>ha(e)===window.location.hash);function Jt(){Rt.hidden=!0;const e=je.find(a=>a.text===E.value);ft.hidden=!e,e&&ar.update({app:"read-along-highlighter",title:e.title,hash:ha(e)})}function nr(){Kt.replaceChildren();const e=E.value,a=je.find(t=>t.text===e);let o;for(const t of je){const n=document.createElement("button");n.type="button",n.textContent=t.id,n.classList.toggle("supplemental-passage",t.supplemental),n.title=(t.supplemental?"Supplemental lesson ":"Lesson ")+t.id+": "+t.title,n.setAttribute("aria-label",n.title),it.has(t.text)&&(n.classList.add("has-pictures"),n.setAttribute("aria-description","Includes illustrations")),t===a&&(n.setAttribute("aria-current","true"),o=n),n.addEventListener("click",()=>{ie!==null&&clearTimeout(ie),q!==null&&clearTimeout(q),ie=null,q=null,E.value=t.text,Jt(),x=0,D=0,pt(),Le(t.text),X.close(),Ge(!1),v.focus({preventScroll:!0})}),Kt.append(n)}j.matches(":popover-open")&&j.hidePopover(),X.showModal(),o?.focus()}zh.addEventListener("click",nr);T("ufli-close").addEventListener("click",()=>X.close());X.addEventListener("click",e=>{if(e.target!==X)return;const a=X.getBoundingClientRect();(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)&&X.close()});function or(){const e=!!document.fullscreenElement,a=e?"Exit fullscreen":"Enter fullscreen";U.setAttribute("aria-label",a),U.setAttribute("aria-pressed",String(e)),U.title=a,U.querySelector(".fullscreen-enter")?.toggleAttribute("hidden",e),U.querySelector(".fullscreen-exit")?.toggleAttribute("hidden",!e)}U.disabled=!document.fullscreenEnabled;U.disabled&&(U.title="Fullscreen is not available in this browser");document.addEventListener("fullscreenchange",or);U.addEventListener("click",async()=>{bt.hidden=!0;try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{bt.textContent="Fullscreen could not be changed. Please try again.",bt.hidden=!1}});document.addEventListener("pointerdown",e=>{if(!be.classList.contains("open"))return;const a=e.target;a instanceof Node&&(be.contains(a)||Ze.contains(a)||j.contains(a)||X.open||Ge(!1))});E.addEventListener("input",()=>{Jt(),++xe,ie!==null&&clearTimeout(ie),q!==null&&clearTimeout(q);const e=E.value;E.spellcheck=e.length<2e4,q=window.setTimeout(pt,700),e.length>=2e4?(Pe=!0,v.setAttribute("aria-busy","true"),at(),ie=window.setTimeout(()=>{ie=null,Le(e)},150)):Le(e)});window.addEventListener("pagehide",()=>{q!==null&&pt()});v.addEventListener("click",e=>{const a=e.target;if(!(a instanceof Element))return;const o=a.closest(".word");!o||!v.contains(o)||(x=Number(o.dataset.index),D=Y(x).length,gt(),Ee())});we.addEventListener("input",Ne);Ie.addEventListener("input",()=>{Ie.value&&(we.value=Ie.value,Ne())});Ie.addEventListener("change",De);ht.addEventListener("input",Ne);rt.addEventListener("input",Ne);dt.addEventListener("input",Ne);for(const e of[we,ht,rt,dt])e.addEventListener("change",De);ut.forEach(e=>{e.setAttribute("aria-expanded","false"),e.addEventListener("click",()=>Zh(e))});j.addEventListener("toggle",()=>{j.matches(":popover-open")||(ut.forEach(e=>e.setAttribute("aria-expanded","false")),Ae=null)});Vh.addEventListener("click",()=>{const e=tt;j.hidePopover(),e?.focus()});se.addEventListener("pointerdown",e=>{Ae=e.pointerId,se.setPointerCapture(e.pointerId),Lt(e)});se.addEventListener("pointermove",e=>{Ae===e.pointerId&&Lt(e)});const ra=e=>{Ae===e.pointerId&&(e.type==="pointerup"&&Lt(e),se.hasPointerCapture(e.pointerId)&&se.releasePointerCapture(e.pointerId),Ae=null)};se.addEventListener("pointerup",ra);se.addEventListener("pointercancel",ra);Tt.addEventListener("input",()=>{ke=Number.parseFloat(Tt.value)||0,ct()});He.addEventListener("input",()=>{de=$((Number.parseFloat(He.value)||0)/100),ct()});xt.addEventListener("input",()=>{ue=$((Number.parseFloat(xt.value)||0)/100),ct()});F.addEventListener("input",()=>{const e=Je(F.value);if(!e||!re){F.setAttribute("aria-invalid","true");return}const a=ta(e);ke=a.hue,de=a.saturation,ue=a.brightness,F.value=e,F.removeAttribute("aria-invalid"),At(re.id,e),Dt()});F.addEventListener("change",()=>{!Je(F.value)&&re&&(F.value=re.value,F.removeAttribute("aria-invalid"))});We.addEventListener("change",()=>{K(M.pictureMode,String(We.checked)),ea(),Ee()});Se.addEventListener("change",jt);Xe.addEventListener("change",jt);Me.addEventListener("change",aa);Be.addEventListener("change",()=>{K(M.showComprehensionQuestions,String(Be.checked)),lt.has(E.value)&&Le(E.value,!0)});v.addEventListener("scroll",()=>{oa(),W.length>_e&&!J.hidden&&pe()},{passive:!0});v.addEventListener("wheel",Fe,{passive:!0});v.addEventListener("pointerdown",Fe,{passive:!0});J.addEventListener("pointerdown",e=>{Fe(),Pt=!0,J.setPointerCapture(e.pointerId),ia(e)});J.addEventListener("pointermove",e=>{Pt&&ia(e)});J.addEventListener("pointerup",e=>{Pt=!1,J.releasePointerCapture(e.pointerId)});function Vt(e){const a=Y(x).length;if(e>0){D<a?D+=1:x<W.length-1&&(x+=1,D=Math.min(1,Y(x).length));return}D>0?D-=1:x>0&&(x-=1,D=Math.max(0,Y(x).length-1))}document.addEventListener("keydown",e=>{if(!(X.open||Re.open||e.target.matches("input, textarea, select, button"))&&W[x]){if(e.key==="ArrowRight")if(e.shiftKey)Vt(1);else{let o=x+1;for(;o<W.length&&Mt(he[o]);)o+=1;o<W.length&&(x=o,D=Y(x).length)}else if(e.key==="ArrowLeft")if(e.shiftKey)Vt(-1);else{let o=x-1;for(;o>=0&&Mt(he[o]);)o-=1;o>=0&&(x=o,D=Y(x).length)}else if(e.key==="ArrowUp"||e.key==="ArrowDown"){const o=W[x].offsetTop,t=e.key==="ArrowUp"?-1:1;for(let n=x+t;n>=0&&n<W.length;n+=t)if(t<0&&W[n].offsetTop<o||t>0&&W[n].offsetTop>o){x=n,D=Y(x).length;break}}else return;gt(),Ee(),e.preventDefault()}});window.addEventListener("resize",()=>{pe(),st()});be.addEventListener("scroll",st,{passive:!0});const ir=new ResizeObserver(pe);ir.observe(v);window.addEventListener("load",()=>{Xh(),Le(E.value),document.fonts.ready.then(()=>{et="",pe()})});
