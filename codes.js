const C128=["212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312", "132212", "221213", "221312", "231212", "112232", "122132", "122231", "113222", "123122", "123221", "223211", "221132", "221231", "213212", "223112", "312131", "311222", "321122", "321221", "312212", "322112", "322211", "212123", "212321", "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313", "231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121", "313121", "211331", "231131", "213113", "213311", "213131", "311123", "311321", "331121", "312113", "312311", "332111", "314111", "221411", "431111", "111224", "111422", "121124", "121421", "141122", "141221", "112214", "112412", "122114", "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111", "111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112", "421211", "212141", "214121", "412121", "111143", "111341", "131141", "114113", "114311", "411113", "411311", "113141", "114131", "311141", "411131", "211412", "211214", "211232", "2331112"];
const FORMATS={qr_code:'QR-code',ean_13:'EAN-13',ean_8:'EAN-8',upc_a:'UPC-A',code_128:'Code 128',code_39:'Code 39',itf:'ITF',codabar:'Codabar',image:'Afbeelding'};
const L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const parity=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
const inv=s=>s.replace(/[01]/g,x=>x==='0'?'1':'0');
function checkDigit(s){return String((10-[...s].reverse().reduce((a,c,i)=>a+Number(c)*(i%2===0?3:1),0)%10)%10)}
function normalized(format,value){
 if(format==='image'){if(!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value)||value.length>7500000)throw Error('Ongeldige of te grote afbeelding.');return value}
 if(!value||value.length>1400)throw Error('Vul een geldige code in.');
 if(format==='qr_code'){if(new TextEncoder().encode(value).length>1400)throw Error('QR-code is te lang.');return value}
 if(['ean_13','ean_8','upc_a'].includes(format)){const n={ean_13:13,ean_8:8,upc_a:12}[format];if(!/^\d+$/.test(value)||![n-1,n].includes(value.length))throw Error('Gebruik '+n+' cijfers (of '+(n-1)+' zonder controlecijfer).');if(value.length===n-1)return value+checkDigit(value);if(checkDigit(value.slice(0,-1))!==value.at(-1))throw Error('Het controlecijfer klopt niet. Controleer het kaartnummer.');return value}
 if(format==='code_128'&&!/^[\x20-\x7e]{1,80}$/.test(value))throw Error('Code 128: maximaal 80 gewone ASCII-tekens.');
 if(format==='code_39'&&!/^[0-9A-Z .$/+%\-]{1,40}$/.test(value))throw Error('Code 39: gebruik hoofdletters, cijfers en toegestane tekens.');
 if(format==='itf'&&(!/^\d{2,80}$/.test(value)||value.length%2))throw Error('ITF vereist een even aantal cijfers.');
 if(format==='codabar'&&!/^[ABCD][0-9\-$:/.+]{1,40}[ABCD]$/.test(value))throw Error('Codabar: start en eindig met A, B, C of D.');
 if(!FORMATS[format])throw Error('Onbekend codeformaat.');
 return value;
}
function widthsToBits(widths){return [...widths].map((n,i)=>(i%2?'0':'1').repeat(Number(n))).join('')}
function barcodeBits(format,value){
 let v=normalized(format,value);
 if(format==='upc_a'){v='0'+v;format='ean_13'}
 if(format==='ean_13'){return '101'+[...v.slice(1,7)].map((c,i)=>parity[Number(v[0])][i]==='L'?L[c]:inv(L[c]).split('').reverse().join('')).join('')+'01010'+[...v.slice(7)].map(c=>inv(L[c])).join('')+'101'}
 if(format==='ean_8')return '101'+[...v.slice(0,4)].map(c=>L[c]).join('')+'01010'+[...v.slice(4)].map(c=>inv(L[c])).join('')+'101';
 if(format==='code_128'){let vals;if(/^\d+$/.test(v)&&v.length%2===0)vals=[105,...v.match(/../g).map(Number)];else vals=[104,...[...v].map(c=>c.charCodeAt(0)-32)];const sum=vals.reduce((s,n,i)=>s+n*(i||1),0)%103;return [...vals,sum,106].map(i=>widthsToBits(C128[i])).join('')}
 if(format==='itf'){const p=['11331','31113','13113','33111','11313','31311','13311','11133','31131','13131'];let s='1010';for(let i=0;i<v.length;i+=2){s+=Array.from({length:5},(_,j)=>'1'.repeat(+p[v[i]][j])+'0'.repeat(+p[v[i+1]][j])).join('')}return s+'11101'}
 if(format==='code_39'){const chars='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%*';const nums=[0x034,0x121,0x061,0x160,0x031,0x130,0x070,0x025,0x124,0x064,0x109,0x049,0x148,0x019,0x118,0x058,0x00d,0x10c,0x04c,0x01c,0x103,0x043,0x142,0x013,0x112,0x052,0x007,0x106,0x046,0x016,0x181,0x0c1,0x1c0,0x091,0x190,0x0d0,0x085,0x184,0x0c4,0x0a8,0x0a2,0x08a,0x02a,0x094];return [...('*'+v+'*')].map(c=>widthsToBits(Array.from({length:9},(_,i)=>(nums[chars.indexOf(c)]&(1<<(8-i)))?'3':'1').join(''))).join('0')}
 if(format==='codabar'){const chars='0123456789-$:/.+ABCD';const nums=[3,6,9,96,18,66,33,36,48,72,12,24,69,81,84,21,26,41,11,14];return [...v].map(c=>widthsToBits(Array.from({length:7},(_,i)=>(nums[chars.indexOf(c)]&(1<<(6-i)))?'3':'1').join(''))).join('0')}
 throw Error('Onbekend formaat');
}
function codeSvg(format,value){
 if(format==='qr_code'){const q=new QRCodeLocal(-1,QRErrorCorrectLevel.M);q.addData(Array.from(new TextEncoder().encode(normalized(format,value)),b=>String.fromCharCode(b)).join(''));q.make();let n=q.getModuleCount(),paths='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))paths+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+paths+'" fill="black"/></svg>'}
 const bits=barcodeBits(format,value),quiet=12,w=bits.length+quiet*2;let d='';for(let x=0;x<bits.length;x++)if(bits[x]==='1')d+='M'+(x+quiet)+' 8h1v80h-1z';return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' 96" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+d+'" fill="black"/></svg>';
}
if(typeof module!=='undefined')module.exports={normalized,barcodeBits,checkDigit,codeSvg,FORMATS};
