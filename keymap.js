// 「5. キーマップと設定」の初めのキーマップの図。
// キーの位置は rmk-keyboard-pagaro の vial.json（layouts.keymap）、各レイヤーの中身は
// v0.2.0 の rmk-keyboard-agar-mini/src/keymap.rs と同じ。記号は PC が JIS 配列のときの文字。
(function(){
const W=13,H=4;
// [行, 列, x, y, 幅, 種類]  種類: key / knob（エンコーダの押し込み）
const POS=[];
for(let r=0;r<3;r++)for(let c=0;c<10;c++)POS.push([r,c,c<5?c:c+3,r,1,'key']);
POS.push([3,0,1.25,3,1.75,'key']);
for(let c=1;c<=6;c++)POS.push([3,c,2+c,3,1,(c===1||c===4)?'knob':'key']);
POS.push([3,9,10.75,3,1,'key']);
const BALL={x:9,y:3,w:1.75};

// 各キー: [短く押したとき, 長押し, 種類]  種類: th（長押しで別の動き） / mouse / layer
// 書いていないキーは「下のレイヤーと同じ」
const LAYERS=[
{name:'0 Base',ball:'ポインタ',held:[],
 desc:'文字を打つレイヤーです。下に小さな文字があるキーは、長押しするとその動きになります（L1 などはレイヤー）。',
 keys:{'0,0':['Q'],'0,1':['W'],'0,2':['E'],'0,3':['R'],'0,4':['T'],'0,5':['Y'],'0,6':['U'],'0,7':['I'],'0,8':['O'],'0,9':['P'],
 '1,0':['A','Ctrl','th'],'1,1':['S'],'1,2':['D','L3','th'],'1,3':['F'],'1,4':['G'],'1,5':['H'],'1,6':['J'],'1,7':['K','L3','th'],'1,8':['L'],'1,9':['-','Ctrl','th'],
 '2,0':['Z','Shift','th'],'2,1':['X','Win','th'],'2,2':['C','Alt','th'],'2,3':['V'],'2,4':['B'],'2,5':['N'],'2,6':['M'],'2,7':[',','Alt','th'],'2,8':['.','Win','th'],'2,9':['/','Shift','th'],
 '3,0':['Shift'],'3,1':['ミュート','押す'],'3,2':['Space','L1','th'],'3,3':['半角/全角','L3','th'],'3,4':['中クリック','押す','mouse'],'3,5':['Back space'],'3,6':['Enter','L2','th'],'3,9':['L5','押す間','layer']}},
{name:'1 Function',ball:'ポインタ',held:['3,2'],
 desc:'<b>Space を押したまま</b>にすると出ます。F1〜F12、記号、矢印キーと、J・L のクリックです。',
 keys:{'0,0':['F1'],'0,1':['F2'],'0,2':['F3'],'0,3':['F4'],'0,4':['F5'],'0,5':['F6'],'0,6':['F7'],'0,7':['F8'],'0,8':['F9'],'0,9':['F10'],
 '1,0':[':'],'1,1':['!'],'1,2':['/'],'1,3':['('],'1,4':['['],'1,5':['_'],'1,6':['左クリック','','mouse'],'1,7':['↑'],'1,8':['右クリック','','mouse'],'1,9':['F11'],
 '2,0':[';'],'2,1':['?'],'2,2':['¥'],'2,3':[')'],'2,4':[']'],'2,5':['@'],'2,6':['←'],'2,7':['↓'],'2,8':['→'],'2,9':['F12']}},
{name:'2 Number',ball:'ポインタ',held:['3,6'],
 desc:'<b>Enter を押したまま</b>にすると出ます。左手が数字、右手が矢印キーとクリックです。親指に Esc、Delete、かな があります。',
 keys:{'0,0':['Tab'],'0,1':['7'],'0,2':['8'],'0,3':['9'],'0,4':['-'],'0,5':['['],'0,7':['中クリック','','mouse'],'0,9':['Esc'],
 '1,0':['.'],'1,1':['4'],'1,2':['5'],'1,3':['6'],'1,4':['+'],'1,5':['Shift+0','※'],'1,6':['左クリック','','mouse'],'1,7':['↑'],'1,8':['右クリック','','mouse'],'1,9':['+'],
 '2,0':['0'],'2,1':['1'],'2,2':['2'],'2,3':['3'],'2,4':['^'],'2,5':['{'],'2,6':['←'],'2,7':['↓'],'2,8':['→'],'2,9':['/'],
 '3,2':['Esc'],'3,3':['Delete'],'3,5':['かな']}},
{name:'3 Scroll',ball:'スクロール',held:['1,2','3,3'],
 desc:'<b>D、K、半角/全角 のどれかを押したまま</b>にすると出ます（図は D と 半角/全角 の場合。K で出したときは、K の位置の ↑ は使えません）。このレイヤーの間は、<b>ボールでスクロール</b>します。右手に戻る・進む、クリック、矢印キー、上の段に仮想デスクトップの切り替え（Windows）があります。左上の F21〜F24 は作者の KB Bridge（PC の切り替え器）用で、PC に直接つないだときは何も起きません。',
 keys:{'0,0':['F21'],'0,1':['F22'],'0,2':['F23'],'0,3':['F24'],'0,5':['Win+Ctrl+←'],'0,6':['Win+Tab'],'0,7':['中クリック','','mouse'],'0,9':['Win+Ctrl+→'],
 '1,5':['戻る','','mouse'],'1,6':['左クリック','','mouse'],'1,7':['↑'],'1,8':['右クリック','','mouse'],'1,9':['進む','','mouse'],
 '2,6':['←'],'2,7':['↓'],'2,8':['→']}},
{name:'4 Mouse',ball:'動かすと出る',held:[],
 desc:'<b>ボールを動かすと自動で出ます</b>（オートマウスレイヤー）。J が左クリック、L が右クリック、I が中クリックで、ほかのキーは Base と同じです。下の「オートマウスレイヤー」を見てください。',
 keys:{'0,7':['中クリック','','mouse'],'1,6':['左クリック','','mouse'],'1,8':['右クリック','','mouse']}},
{name:'5 LED settings',ball:'ポインタ',held:['3,9'],
 desc:'<b>右下のキーを押したまま</b>にすると出ます。<b>左のノブで LED の速さ、中央のノブで LED の明るさ</b>を変えます（画面に値が出ます）。キーは Base と同じです。レイヤー 6 と 7 は空きです（すべて下のレイヤーと同じ）。',
 keys:{'3,1':['LED の速さ','回す'],'3,4':['LED の明るさ','回す']}}
];

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const pct=(v,t)=>(v/t*100)+'%';
let cur=0;
function board(i){
  const L=LAYERS[i];
  let h='';
  for(const [r,c,x,y,w,kind] of POS){
    const id=r+','+c, k=L.keys[id], held=L.held.includes(id);
    const cls=['km-key',kind==='knob'?'knob':'',k?(k[2]||''):'t',held?'held':''].filter(Boolean).join(' ');
    const main=held?'押したまま':(k?k[0]:''), sub=held?'':(k&&k[1]?k[1]:'');
    h+=`<div class="${cls}" style="left:${pct(x,W)};top:${pct(y,H)};width:${pct(w,W)};height:${pct(1,H)}"><div><span>${esc(main)}</span>${sub?`<small>${esc(sub)}</small>`:''}</div></div>`;
  }
  h+=`<div class="km-key ball" style="left:${pct(BALL.x,W)};top:${pct(BALL.y,H)};width:${pct(BALL.w,W)};height:${pct(1,H)}"><div><span>ボール</span><small>${esc(L.ball)}</small></div></div>`;
  h+=`<div class="km-screen" style="left:${pct(5,W)};top:0;width:${pct(3,W)};height:${pct(3,H)}"><span>画面</span></div>`;
  return h;
}
function render(){
  const tabs=document.getElementById('keymap-tabs');if(!tabs)return;
  tabs.innerHTML=LAYERS.map((L,i)=>`<button role="tab" aria-selected="${i===cur}" data-layer="${i}">${L.name}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=+b.dataset.layer;render()});
  document.getElementById('keymap-board').innerHTML=board(cur);
  document.getElementById('keymap-desc').innerHTML=LAYERS[cur].desc;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();
