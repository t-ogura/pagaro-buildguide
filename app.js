const $=s=>document.querySelector(s);let saved={};try{saved=JSON.parse(localStorage.getItem('pagaro-build-v1')||'{}')}catch{}let led=saved.led==='off'?'off':'on';let current=0;
function save(){try{localStorage.setItem('pagaro-build-v1',JSON.stringify(saved))}catch{}}

// 部品: [id, 名前, 個数, 備考, 条件('led' = キーLEDありのときだけ)]
const kit=[['main','Main 基板','1','裏面の表面実装部品（ダイオード、電源部品、FFC コネクタ）は実装済み。トラックボール LED 基板が付いています'],
['mcu','MCU 基板','1','表面の表面実装部品（AMOLED コネクタなど）は実装済み'],
['daughter','ドーター基板','1','部品は実装済み。パネルから切り離して使います'],
['pogof','ポゴ受け（メス・5 ピン）','1','Main 基板の J4 用（SAMZO PR5L4015-5P-C-F）'],
['pogom','ポゴピン（オス・5 ピン）','1','ドーター基板の J2 用'],
['millmax','Mill-Max ピンソケット','4','Mill-Max 3305-1-15-80-47-27-10-0。E と Shift の 2 キー（SW02・SW30）用'],
['header','ピンヘッダー（2 × 40）','1','PGA2350 用。切って使います'],
['ffc','FFC ケーブル 6 ピン 0.5 mm','2','長さ 8 cm、接点が両端とも同じ面。センサー用と LED 基板用'],
['sensor','PAW3222LU センサー','1','トラックボールのセンサー（6 ピン FFC でつなぐモジュール）'],
['tbled','トラックボール LED（WS2812B-2020）','1','LED 基板にはんだ付けします。とても小さい部品です'],
['ball','アクリルの透明ボール（おまけ）','1','直径 19 mm。DIY 用で、#1000〜2000 のやすりで磨いてから使います。数に限りがあり、なくなったら付きません']];
const extras=[['case','Agar Mini ケース（KBDfans）','1','色は 12 色。画面のテーマはケースの色に合わせてあります'],
['amoled','AMOLED パネル ID-021WVOSN009-C003B','1','2.1 インチ 480 × 480、タッチ付き。<b>ほかのパネルは使えません</b>（下の注意）'],
['pga','Pimoroni PGA2350','1','RP2350B のモジュール'],
['conthrough','コンスルー 20 ピン（高さ 2.5 mm）','2','MAC8 XB-3-2.5-20P（遊舎工房の「コンスルー / 20ピン（高さ2.5mm）」）'],
['socket','Kailh ホットスワップソケット（MX 用）','34','E と Shift 以外のキー'],
['switch','MX 互換スイッチ','36','E と Shift は Mill-Max に挿します'],
['keycap','キーキャップ','1 式','1U × 35、1.75U × 1（左下の Shift）'],
['encoder','ロータリーエンコーダ（EC11 互換・押しボタン付き）','2','押しボタン付き。お好きなものを選べます（工程 10）'],
['tball','トラックボール用のボール','1','直径 19 mm。お好きなものを選べます（下のお店など）。同梱のアクリルボール（おまけ）を磨いて使うこともできますが、おまけは数に限りがあります'],
['bearing','ベアリング（外径 4 mm）','3','ボールを受けます。作者は下の Amazon のものを使っています。同じ大きさのものなら、ほかのお店のものでも使えます'],
['screw','ネジ','3 種','すべてウィルコでそろいます。<b>M2 × 8 mm なべ 4 本</b>（MCU 基板とエンクロージャー、H1〜H4）、<b>M2 × 4 mm なべ 4 本</b>（トラックボールケース H5〜H7、LED 基板 H8）、<b>M1.4 × 4 mm 皿（精密機器用）3 本</b>（ベアリングの軸）。黒（鉄）かステンレスのどちらか。ウィルコは 10 本以上で 1 本あたりが安くなります。M2 は印刷オプションに付いてきます'],
['plate','トッププレート','1','公開データから注文するか印刷します（1. ケースと印刷品）'],
['tape','両面テープ','少し','AMOLED パネルをエンクロージャーに貼ります（工程 12）'],
['instape','絶縁テープ','少し','カプトンテープなど、電気を通さないテープ。PGA2350 の表側のピンを覆います（工程 6）'],
['usb','USB-C ケーブル','1','データ通信ができるもの']];
// 任意の部品（なくても組み立てて使えます）
const optional=[['keyled','キー LED SK6812MINI-E','36','キー LED を付けるとき（ページ上部で選びます）','led'],
['sideled','外周 LED SK6812SIDE-A','8','基板の縁に付ける横向きの LED。キー LED を付けるときだけ付けられます（工程 8）。予備があると安心です','led'],
['platefoam','プレート用静音フォーム','1 セット','TALPKEYBOARD の「Kelowna プレート用静音フォーム（1Ux40）3枚セット」。プレートの裏（基板側）に貼ります'],
['foam','ケースの底のフォーム','1','厚さ 2 mm。公開データ（<a href="https://github.com/t-ogura/pagaro-case-data/blob/main/v0.1/foam/foam_bottom_2mm.svg" target="_blank" rel="noopener">foam_bottom_2mm.svg</a>）を遊舎工房のレーザーカットに出して作ります。出し方は<a href="https://github.com/t-ogura/pagaro-case-data#foamフォーム遊舎工房のレーザーカット用" target="_blank" rel="noopener">データのリポジトリの説明</a>にあります'],
['cushion','クッションフォーム（スイッチの下）','1 パック','TALPKEYBOARD の「Kelowna スイッチ用クッションフォーム（0.5mm/120pcs/キースポロン）」。基板の表側にキーごとに貼り、Mill-Max のキーとの高さの差（0.2 mm）を吸収できます']];
// 入手先: id -> [[表示名, URL], ...]（2026-12-15 に各ページを開いて確認）
const links={case:[['KBDfans','https://kbdfans.com/products/agar-mini-keyboard-case']],
amoled:[['OLEDCORE（現在在庫切れ）','https://oledcore.com/products/2-1-inch-square-ltps-amoled-480x480-on-cell-touch']],
pga:[['千石電商','https://www.sengoku.co.jp/mod/sgk_cart/detail.php?code=EEHD-6H6N'],['スイッチサイエンス','https://www.switch-science.com/products/9907'],['Pimoroni（公式・英国）','https://shop.pimoroni.com/products/pga2350']],
conthrough:[['遊舎工房（20ピン・高さ2.5mm）','https://shop.yushakobo.jp/products/31?variant=40815840067745']],
socket:[['遊舎工房（MX用・10 個入り）','https://shop.yushakobo.jp/products/a01ps?variant=37665172521121']],
tball:[['そにっく工房（トムねこさん）','https://sonickobo.com/19mmtrackball/'],['そにっく工房・BOOTH','https://tomcat09131.booth.pm/items/8738863'],['shakupan さん・BOOTH','https://booth.pm/ja/items/7667439'],['shakupan さん（重いボール）・BOOTH','https://booth.pm/ja/items/9175151'],['ゆshop さん・BOOTH','https://booth.pm/ja/items/8697940']],
keyled:[['遊舎工房（10 個入り）','https://shop.yushakobo.jp/products/sk6812mini-e-10']],
sideled:[['LCSC（C5378721、5 個単位）','https://www.lcsc.com/product-detail/C5378721.html']],
platefoam:[['TALPKEYBOARD','https://shop.talpkeyboard.com/products/kelowna-plateform-1ux40']],
cushion:[['TALPKEYBOARD','https://shop.talpkeyboard.com/products/kelowna-film-keysporon-05-120']],
foam:[['遊舎工房 レーザーカット','https://yushakobo.jp/lasercut/']],
bearing:[['Amazon（作者のおすすめ）','https://www.amazon.co.jp/dp/B0CV75YFQY/']],
screw:[['ウィルコ M2 なべ・黒（F-0208EB / F-0204EB）','https://wilco.jp/products/F/F-EB.html'],['ウィルコ M2 なべ・ステンレス（U-0208 / U-0204）','https://wilco.jp/products/U/U.html'],['ウィルコ M1.4 皿・黒（FF-1440EB-01）','https://wilco.jp/products/F/FF-EB-01.html'],['ウィルコ M1.4 皿・ステンレス（UF-1440-01）','https://wilco.jp/products/U/UF--1.html']]};
const shops={pga:'売り切れのことがあります。複数のお店を確認してください'};
function parts(rows){return rows.filter(r=>!r[4]||(r[4]==='led'&&led==='on')).map(r=>`<div class="part"><input id="part-${r[0]}" type="checkbox" data-part="${r[0]}" ${saved['part-'+r[0]]?'checked':''}><span><label for="part-${r[0]}">${r[1]}</label><small>${r[3]}</small>${links[r[0]]?`<span class="supplier">入手先：${links[r[0]].map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('　')}</span>`:''}${shops[r[0]]?`<small class="shop">${links[r[0]]?'':'入手先：'}${shops[r[0]]}</small>`:''}</span><b>× ${r[2]}</b></div>`).join('')}

// 印刷品: [名前, 個数, モデル名(assets/models), 印刷オプション, 備考]
const printParts=[['トラックボールケース','1','trackball_case','○','センサーと LED 基板を収めます。M2 で Main 基板に固定'],
['ディスプレイのエンクロージャー','1','amoled_mount','○','AMOLED パネルを両面テープで貼り、MCU 基板の上で支えます'],
['エンクロージャー用のボタン','2','amoled_button','○','MCU 基板の BOOT と RESET を、エンクロージャーの上から押すためのボタン（1 個ずつ）'],
['ノブ（A：ドーム）','2','knob_a_dome','○','エンコーダ用'],
['スペーサー 2.5 mm','4','spacer_2_5','○','Main 基板と MCU 基板の間（H1〜H4）'],
['トッププレート 1.5 mm','1','plate','○（3 分割）','板金で注文するときはスイッチ穴 14.0 mm の版、印刷するときは 14.1 mm の版を使います。印刷用は左・中央の下・右の 3 つに分けたデータがあります']];
function renderPrint(){$('#case-list').innerHTML='<table class="print-table"><thead><tr><th></th><th>パーツ</th><th>個数</th><th>3D</th><th>印刷オプション</th><th>備考</th></tr></thead><tbody>'+printParts.map(r=>{const id='print-'+r[2];return `<tr><td><input id="part-${id}" type="checkbox" data-part="${id}" ${saved['part-'+id]?'checked':''}></td><td><label for="part-${id}">${r[0]}</label></td><td>× ${r[1]}</td><td><a href="#cad" data-model="${r[2]}">表示</a></td><td>${r[3]||'—'}</td><td>${r[4]}</td></tr>`}).join('')+'</tbody></table>';document.querySelectorAll('[data-model]').forEach(a=>a.onclick=()=>{const s=$('#model');s.value=a.dataset.model;s.dispatchEvent(new Event('change'))})}

// 図: R=3Dレンダリング(assets/steps/figs.js), P=写真
const R=(id,tab,cap,legend)=>({id,tab,cap,legend});
const P=(file,tab,cap)=>({photo:'assets/photos/'+file+'?v=2',tab,cap});
// 説明図（tools/ のスクリプトで作る SVG）。写真と同じように表示し、タブに写真の印は付けない
const D=(file,tab,cap)=>({photo:'assets/diagrams/'+file+'?v=1',tab,cap,diagram:true});
const OPEN='<span class="open-tag">確認中</span>';
const steps=[
{title:'準備と基板の確認',
 body:'<p>同梱物と、別途用意する部品を<a href="#parts">2. 必要な部品</a>で照合します。キー LED を付けるかどうかを、ページ上部で選んでください。</p><ol><li><b>Main 基板</b>：キーボード本体の基板。スイッチ、エンコーダ、トラックボールが載ります。</li><li><b>MCU 基板</b>：PGA2350 と AMOLED パネルが載る小さな基板。Main 基板の中央の穴の上に重ねます。</li><li><b>ドーター基板</b>：ケースの USB-C を受け持つ細長い基板。ポゴピンで Main 基板とつながります。</li></ol><p>作業中は USB を外しておきます。はんだ付けで Main 基板を裏返すときは、AMOLED パネルを外しておいてください。</p>',
 note:'図は KiCad の基板データを 3D レンダリングしたものです。黒い基板・白いシルクで描いています。FFC コネクタ・AMOLED コネクタ・USB-C などは形のデータがないため描いていません（パッドだけ見えます）。写真は作者の機体です。写真の印刷品の色は作者の機体のもので、印刷オプションの色は選べます（1. ケースと印刷品）。',
 figs:[R('main-top','Main 表','Main 基板の表側（スイッチを挿す面）'),R('main-bottom','Main 裏','Main 基板の裏側（はんだ付けする面）'),R('mcu-top','MCU 表','MCU 基板の表側','A：AMOLED コネクタ　R：RESET　B：BOOT'),R('mcu-bottom','MCU 裏','MCU 基板の裏側（PGA2350 を付ける面）','U：PGA2350　1：コンスルーの 1 番ピン'),R('daughter-top','ドーター','ドーター基板（パネルに付いた状態）','USB：USB-C　P：ポゴピン　J3：未使用（将来の無線用）'),P('main-bare-bottom.webp','写真','はんだ付けを始める前の Main 基板の裏側。中央の窓の中に LED 基板が付いています（工程 9 で折り取ります）')]},
{title:'キースイッチのソケット',
 body:'<ol><li>Kailh ホットスワップソケットを、Main 基板の<b>裏側</b>に 34 個はんだ付けします。シルクの枠に合わせます。</li><li><b>M の 2 か所（E と Shift）にはソケットを付けません</b>。ここは次の工程で Mill-Max を付けます。</li></ol>',
 note:'R のキー（SW03）のソケットは、工程 4 のポゴ受けより先に付けます。ポゴ受けの本体から 0.1〜0.3 mm しか離れていません。はんだは少なめにします。ポゴ受けを付けた後では、こてが入りにくくなります。',
 figs:[R('main-bottom-sockets','裏側','Main 基板の裏側 / ソケットは M 以外のすべてのキー','M：Mill-Max を付けるキー（ソケットなし）'),P('sockets-1-pretin.webp','写真 1','ソケットのパッドの片側に、先にはんだを盛ったところ'),P('sockets-2-done.webp','写真 2','ソケットを付け終えた裏側。縁の白い部品は外周 LED です（任意、工程 8）')]},
{title:'Mill-Max（E と Shift）',
 body:'<p>E と Shift のキーは、ケースの都合でホットスワップソケットが入りません。代わりに Mill-Max のピンソケットを 2 個ずつ使います。</p><ol><li>Mill-Max を<b>表側（スイッチ側）から</b>差し込みます。つばが表側に来ます。</li><li>スイッチの足に Mill-Max を挿したまま、表側から基板に差し込みます。こうするとピンソケットがまっすぐ立ちます（写真 1、2）。</li><li>裏側から、細いはんだで少しだけはんだ付けします（写真 3）。はんだがソケットの中に入ると、スイッチが挿さらなくなります。</li><li>スイッチを抜くと、表側にはつばだけが残ります（写真 4）。</li></ol>',
 note:'E（SW02）の Mill-Max は、ポゴ受けのパッドから 0.27 mm しか離れていません。<b>ポゴ受けより先に</b>付けてください。Mill-Max のキーは、つばの分だけほかのキーより 0.2 mm ほど高くなります。スイッチの下にクッションフォームを敷くと、この差を吸収できます（写真 5）。Shift（SW30）の Mill-Max は基板の下に出ますが、作者の機体ではケースの底に当たりませんでした。',
 warning:true,
 figs:[R('main-top-mm','表側','Main 基板の表側 / Mill-Max を付ける 2 キー','M：E（SW02）と Shift（SW30）'),R('main-bottom-pogo','裏 拡大','裏側の拡大 / E のキーとポゴ受けの位置','P：ポゴ受け（次の工程）　G：GND の端'),P('millmax-1-switch.webp','写真 1','スイッチの足に Mill-Max を挿したところ'),P('millmax-2-solder.webp','写真 2','スイッチごと表側から差し込み、基板を裏返して裏からはんだ付け（Shift、SW30）'),P('millmax-3-back.webp','写真 3','はんだ付けの後の裏側（Shift、SW30）'),P('millmax-4-top.webp','写真 4','表側に残るつば（E、SW02）。下の 5 つはポゴ受けのはんだ'),P('millmax-5-foam.webp','写真 5','スイッチの下のクッションフォーム。Mill-Max のつばの高さを吸収します')]},
{title:'ポゴ受け（J4）',
 body:'<ol><li>ポゴ受け（メス）を Main 基板の<b>裏側</b>から差し込みます。シルクの「G D+ D- V B」と、部品の向きを合わせます。</li><li>はんだ付けの前に、ドーター基板のポゴピン（オス）を当てて、<b>磁石が正しい向きで引き合う</b>ことを確かめます。</li><li>基板に密着させて、はんだ付けします。</li></ol>',
 note:'ポゴの 5 本は、USB の電源（V）と信号を通します。向きを間違えると電源が別のピンにかかります。'+OPEN+' 同梱のオスとメスの組み合わせは、まだ実機で確かめていません。',
 warning:true,
 figs:[R('main-bottom-pogo','裏側','Main 基板の裏側 / ポゴ受け J4','P：ポゴ受け　G：GND の端（シルク「G D+ D- V B」）'),P('pogo-1-tape.webp','写真 1','ポゴ受けをテープで基板に押さえて、はんだ付けするところ'),P('pogo-2-done.webp','写真 2','付け終えたポゴ受け J4（シルク「DAUGHTER」の横）')]},
{title:'ドーター基板',
 body:'<ol><li>ドーター基板をパネルから切り離します。</li><li>切り離した跡の出っ張りだけをやすりで削ります。<b>基板の縁までは削らないでください。</b>縁から 0.6 mm の所を USB の D− の配線が通っている所があります。</li><li>切り離してから、ポゴピン（オス）を J2 にはんだ付けします。向きはシルクの「G D+ D- V B」に合わせます。</li><li>テスターで、V（VBUS）と G、B（BAT_V）と G、V と B の間がショートしていないことを確かめます。</li></ol><p>J3（2 ピン）とジャンパー BYPASS（JP1）は、有線では使いません。BYPASS は開いたまま（出荷時のまま）にします。</p>',
 note:OPEN+' <b>このドーター基板は、まだ実機で動かしていません。</b>作者の 1 台目は、ケースに付属のドーター基板で動いています。頒布までに確認します。',
 warning:true,
 figs:[R('daughter-top','表側','ドーター基板（パネルに付いた状態）','USB：USB-C　P：ポゴピン J2　J3：未使用'),R('daughter-pogo','ポゴ 拡大','ポゴピン J2 の拡大','G：GND（四角のパッド）　B：BAT_V'),R('daughter-bottom','裏側','裏側から見た表示','P：ポゴピン J2')]},
{title:'PGA2350（MCU 基板の裏）',
 body:'<ol><li>2 × 40 のピンヘッダーを、2 × 10、2 × 10、2 × 6、2 × 6 に切ります。</li><li>PGA2350 を MCU 基板の<b>裏側</b>に付けます。<b>RP2350 のチップの面が下</b>（MCU 基板から離れる側）です。</li><li>シルクの A1・J1・A10・J10 の角と、モジュールの角を合わせます。GND のパッドが対称なので、テスターでは裏返しを見分けられません。<b>向きは目で確かめてください。</b></li><li>はんだ付けの前に仮に合わせて、ピンがモジュールの穴に入ること、モジュールが Main 基板の中央の穴に収まることを確かめます。穴は細いので、無理に押し込まないでください。</li><li>ヘッダーとモジュール、ヘッダーと MCU 基板の両方をはんだ付けします。</li><li>表側（AMOLED パネルの側）に出たピンの先を、ニッパーではんだの上で切ります。切りくずは飛ぶので、テープなどで受けて<b>残さず取り除きます</b>。</li><li>フラックスを IPA（イソプロピルアルコール）で拭き取ります。</li><li><b>表側のピン 64 本すべてを、カプトンテープなどの絶縁テープで覆います</b>（2 枚重ね）。AMOLED コネクタ（A）とその周りの部品は覆いません。パネルやフレキの裏には GND につながった金属があり、ピンに触れると、キーの縦 1 列が押されたままになったり、電源がショートしたりします。</li><li>テスターの導通（ブザー）モードで、GND（J1 の 9 番）と次の穴の間で、ブザーが鳴り続けないことを確かめます：J1 の 5 番（USB の 5V）、J1 の 10〜18 番（列と行）、J2 の 2〜6 番（列）。鳴り続けたら、ピンの間のはんだや切りくずを探します。</li></ol>',
 note:'作者の機体では、PGA2350 は Main 基板の中央の穴に問題なく収まっています（高さは実測していません）。テープを貼る前は、表側のピンに何かが触れて、キーの縦 1 列が押されたままになりました（画面の Shift・Ctrl や GUI が光ったままになり、その列のキーが効かない）。何が触れたかは特定できていませんが、テープを貼ってからは起きていません。',
 figs:[R('mcu-bottom','裏側','MCU 基板の裏側 / PGA2350 を付ける位置','U：PGA2350（角のシルク A1・J1・A10・J10）　1：コンスルーの 1 番'),R('mcu-top','表側','MCU 基板の表側 / ピンの先を切り、テープで覆う','A：AMOLED コネクタ（ここは覆わない）')]},
{title:'重ねて最初の書き込み',
 body:'<ol><li>重ねる前に、MCU 基板の裏のテストパッド「3V3」（TP15）と「GND」（TP16）の間がショートしていないことを、テスターで確かめます。</li><li>Main 基板の H1〜H4 にスペーサー（印刷品、2.5 mm）を置き、コンスルー 2 本で、MCU 基板を Main 基板の中央に重ねます。J1 が左、J2 が右、<b>1 番ピンが奥</b>です。ネジは工程 12 でエンクロージャーと一緒に留めるので、ここではまだ留めません。</li><li>ドーター基板のポゴピンを J4 に当て、USB を PC に<b>直接</b>つなぎます（KVM やブリッジは通しません）。</li><li>初めての PGA2350 は、PC に <code>RP2350</code> というドライブとして出ます。<a href="#firmware">ファームウェア</a>の UF2 ファイルをコピーします。</li><li>再起動したら、<a href="https://vial.rocks/" target="_blank" rel="noopener">Vial</a> などでキー入力を確かめます。スイッチを 1 個ずつ挿して確かめても構いません。</li></ol><p>AMOLED パネルは、まだつなぎません。</p>',
 note:'コンスルーは、はんだ付けしなくても動きます（作者の機体は差し込んだだけです）。気になる方は、どちらか片側だけはんだ付けしてください。Main 基板と MCU 基板の穴は同じ大きさ（0.85 mm）です。ドライブが出ないときは、USB を抜き、MCU 基板の BOOT を押したまま USB を挿し、BOOT を離します。',
 figs:[R('main-top-conthrough','Main 中央','Main 基板の表側 / コンスルーの位置','1：1 番ピン（奥）　20：20 番ピン（手前）'),R('mcu-top','MCU 表','MCU 基板の表側','R：RESET　B：BOOT　A：AMOLED コネクタ（まだつながない）'),P('stack-1-spacers.webp','写真 1','Main 基板の中央。MCU 基板の下に入れるスペーサー（印刷品）を置いたところ'),P('stack-2-mcu.webp','写真 2','MCU 基板を重ねたところ。PGA2350 のピンは、はんだの上で切ってあります')]},
{title:'キー LED・外周 LED（任意）',
 when:'on',
 body:'<ol><li>SK6812MINI-E を、Main 基板の<b>裏側から</b>窓に落とし込みます（逆付け）。</li><li><b>角が切れた足が GND</b> です。シルクの枠の、三角の印がある角に合わせます。</li><li><b>LED01（上の段の左から 6 番目、SW05 の窓）から</b>、シルクの番号の順に付けます。番号はつながっている順で、前の LED がすべて付いていないと、その先は光りません。</li><li>数個ずつ USB をつないで、光るか確かめながら進めます。はんだ付けのときは USB を外します。</li><li>こて：鉛フリーで 300〜320 °C、共晶で 270〜290 °C、1 パッド 2〜3 秒。フラックスを使います。</li></ol><p><b>外周 LED（任意）</b>：基板の縁に横向きの LED（SK6812SIDE-A）を 8 個付けると、基板の縁から外に向けて光ります。キットには含みません。キー LED の続きにつながっているので、<b>キー LED を 36 個すべて付けてから</b>付けます。</p><ol><li>裏側の「SIDE LED」のジャンパー（JP1、図の J）を、はんだで閉じます。閉じるまで、外周 LED には信号が届きません。</li><li>付ける場所は、裏側の縁の 8 か所です（図の 1〜8）。シルクに番号はありません。信号は 1 から 8 の順に流れるので、1 から順に付けます。2 と 7 の角は斜め（45°）です。</li><li><b>光る面を基板の外側に向けて</b>、はんだ付けします。こての温度はキー LED と同じです。</li><li>1 個付けるごとに USB をつないで、光るか確かめます。はんだ付けのときは USB を外します。</li></ol><p>外周 LED を付けないときは、ジャンパーは開いたままにします。</p>',
 note:'途中の 1 個が光らないときは、その LED か、1 つ前の LED のはんだ付けを見直します。外周 LED も同じです。作者の 2 台でも、外周 LED は何個かはんだ付けをやり直しました。1 と 8 の外周 LED は、近くのソケットのパッドから 2 mm 弱しか離れていないので、はんだは少なめにします。',
 figs:[R('main-bottom-led01','LED01','Main 基板の裏側 / 最初に付ける LED01','01：LED01（SW05 の窓）'),R('main-bottom','裏側全体','Main 基板の裏側 / 各キーの LED 番号はシルクに書いてあります'),P('keyled-1-part.webp','写真 1','キー LED（SK6812MINI-E）'),P('keyled-2-pad.webp','写真 2','LED35 の窓。パッドの 1 つに、先にはんだを盛ったところ'),P('keyled-3-done.webp','写真 3','付け終えたキー LED（LED11〜LED13）。シルクに「LED LEG WITH CUT CORNER (GND)」とあります'),R('main-bottom-side','外周 LED','Main 基板の裏側 / 外周 LED の 8 か所と SIDE LED ジャンパー','1〜8：外周 LED（信号の順）　J：SIDE LED ジャンパー（JP1）'),P('sideled-1-corner.webp','写真 4','角の外周 LED（2、斜め 45°）と、縁の外周 LED（1）'),P('sideled-2-fit.webp','写真 5','付けた外周 LED（基板の縁の白い部品）。光る面が基板の外側を向いています。左は、まだ開いている SIDE LED ジャンパー'),P('sideled-3-jumper.webp','写真 6','SIDE LED ジャンパー（JP1）を、はんだで閉じたところ')]},
{title:'キー LED',
 when:'off',
 body:'<p>キー LED を付けない構成なので、この工程はありません。キーを光らせない場合も、キーボードの動作には影響しません。</p><p>あとから付けたくなったときは、Main 基板の裏側から付けられます（ケースから出す必要があります）。</p><p>外周 LED（任意）はキー LED の続きにつながっているので、キー LED を付けない構成では付けられません。裏側の「SIDE LED」のジャンパーは開いたままにします。</p>',
 note:'ページ上部の「キー LED」で「付ける」を選ぶと、手順が表示されます。',
 figs:[R('main-bottom','裏側','Main 基板の裏側')]},
{title:'トラックボール LED 基板',
 body:'<ol><li>中央の穴の上辺に付いている小さな LED 基板を折り取ります。跡はやすりで平らにします。</li><li>LED 基板の裏側に、トラックボール LED（WS2812B-2020）をはんだ付けします。<b>LED の上面にある四角い印を、シルクの短い線の側に</b>向けます（図「LED の向き」）。この側に DI（データ入力）と GND の足が来ます。</li><li>とても小さい部品です。細いこて先とフラックス、できればホットエアーかホットプレートを使ってください。</li><li>FFC ケーブルで、Main 基板の J5（L）と LED 基板の J6 をつなぎます。この 2 か所はどちら向きのケーブルでも構いません。</li></ol>',
 note:'LED 基板はトラックボールケースの中に入り、M2 ネジで固定します（工程 11）。',
 figs:[R('main-bottom-ledboard','LED 基板','Main 基板の裏側 / 折り取る前の LED 基板','LED：WS2812B-2020　L：LED 基板の FFC コネクタ J6　JP1：SIDE LED ジャンパー（外周 LED を付けるときだけ閉じる、工程 8）'),D('ledboard-led-orientation.svg','LED の向き','左：LED 基板の裏側の LED の所。右：LED を上から見たところ（WS2812B-2020-V6 のデータシートより）。四角い印をシルクの線の側に向けます'),R('main-bottom-ffc','Main 側','Main 基板の裏側 / FFC コネクタ','L：LED 用 J5　S：センサー用 J3（工程 11）'),P('ledboard-1-off.webp','写真 1','折り取った LED 基板（LED はまだ付いていません）。横の小片は、折り取ったつなぎの部分'),P('ledboard-2-led.webp','写真 2','LED（左上）を付けた LED 基板')]},
{title:'エンコーダ',
 body:'<ol><li>エンコーダは、LED のはんだ付けが終わってから付けます。エンコーダは背が高く、付けると Main 基板を裏返して平らに置けなくなります。</li><li>Main 基板の<b>表側</b>から差し込み、裏側ではんだ付けします。</li><li>裏側に出た足や固定の爪が長いときは切ります。ケースの底との隙間はわずかです。</li><li>中央のエンコーダの足（B）は、SW33 のソケットから 1.56 mm です。ソケットの樹脂にこてを当てないようにします。</li></ol><p>使えるエンコーダ：EC11 と同じ足の配置で、押しボタン付きのもの。基板は Alps EC11E09244AQ に合わせて設計しています。プレートのエンコーダの穴は 15 mm です。</p>',
 note:'作者の機体では、エンコーダ 2 個とも回転と押し込みが動いています。',
 figs:[R('main-top-enc','表側','Main 基板の表側 / エンコーダの位置','E：エンコーダ（左と中央）'),R('main-bottom-enc','裏側','裏側から見た表示','E：エンコーダ　!：近くのソケット（SW33）')]},
{title:'トラックボール',
 body:'<ol><li>PAW3222LU センサーを、FFC ケーブルで Main 基板の J3（S）につなぎます。<b>接点が両端とも同じ面のケーブル</b>を使います（同梱品）。逆の面のケーブルだと、電源（3V3）と GND が入れ替わります。</li><li>トラックボールケースに、センサーと LED 基板を収めます。センサーはネジで留めず、差し込むだけです。高さは FFC ケーブルの折り目で保ちます（写真 2）。</li><li>ケースを M2 × 4 mm のネジ 3 本で Main 基板に固定します（H5〜H7）。LED 基板も M2 × 4 mm のネジ 1 本で固定します（H8）。</li><li>ベアリング 3 個を、M1.4 × 4 mm のネジを軸にしてケースに付けます。</li><li>ボール（19 mm）を入れます。</li></ol>',
 note:'おまけのアクリルボール（19 mm）は、#1000〜2000 のやすりで磨いてから使います。',
 warning:true,
 figs:[R('main-bottom-ffc','FFC','Main 基板の裏側 / センサー用と LED 用の FFC コネクタ','S：センサー用 J3　L：LED 用 J5'),P('trackball-1-parts.webp','写真 1','左はトラックボールケース。その右の上がセンサー、下が LED 基板で、どちらも FFC をつないだところ'),P('trackball-2-sensor.webp','写真 2','ケースの底側。センサーは差し込むだけで、FFC の折り目で高さを保ちます。角に見えるネジは、ケースを Main 基板に留める M2 × 4 mm の 1 本です'),P('keyled-3-done.webp','写真 3','Main 基板の裏側。FFC を SENSOR（J3）と LED（J5）につないだところ')]},
{title:'ディスプレイ',
 body:'<p>はんだ付けがすべて終わってから付けます。</p><ol><li>PGA2350 のピンを覆ったテープが、はがれたり破れたりしていないことを確かめます。</li><li>AMOLED パネルのフレキを、パネルの下に折り返し、MCU 基板の AMOLED コネクタ（A）に向けます。</li><li>コネクタの位置を合わせて、まっすぐ押し込みます。</li><li>パネルを両面テープでエンクロージャーに貼って固定します。</li><li>印刷品のボタン 2 個を、エンクロージャーの穴に入れます。エンクロージャーの上から MCU 基板の BOOT と RESET を押すためのものです。</li><li>エンクロージャーをかぶせ、M2 × 8 mm のネジ 4 本（H1〜H4）で、MCU 基板・スペーサーと一緒に留めます。</li></ol>',
 note:'タッチが効かなくなったり途切れたりするときは、USB を外し、「PGA2350（MCU 基板の裏）」の工程で貼ったテープがはがれていないか、AMOLED コネクタがまっすぐ挿さっているかを確かめてください。タッチの配線は、パネルの下のピンの中を通っています。作者の機体では、テープを貼ってから途切れがかなり減りました。'+OPEN+' まだ途切れることがないか、様子を見ています。',
 figs:[R('mcu-top','MCU 表','MCU 基板の表側 / AMOLED コネクタ','A：AMOLED コネクタ')]},
{title:'プレート・スイッチ・ケース',
 body:'<ol><li>クッションフォーム（任意）を使う場合は、基板の表側のキーの位置に貼ります。</li><li>プレート用静音フォーム（任意）を使う場合は、トッププレートの裏（基板側）に貼ります。プレートを基板に重ねます。</li><li>スイッチをプレートに挿し、ソケット（E と Shift は Mill-Max）に押し込みます。</li><li>ケースに付属のパーツを外して、Pagaro のドーター基板を取り付けます。固定用のネジはケースに付属しています。</li><li>ケースの底のフォーム（任意）を使う場合は、ケースの底に敷きます。基板をケースに入れます。ガスケット用のシリコンパーツもケースに付属しています。</li><li>キーキャップとノブを付けます。</li></ol>',
 note:'クッションフォームとプレート用静音フォームは、どちらも TALPKEYBOARD で手に入ります。',
 figs:[P('finished.jpg','完成例','完成例（黒いケース）')]},
{title:'動作確認',
 body:'<ol><li>36 キーと、エンコーダ 2 個の回転と押し込みを確かめます。</li><li>トラックボールでポインターが動くことを確かめます。</li><li>画面の表示とタッチを確かめます。</li><li>キー LED（と外周 LED）を付けた場合は、すべて光ることを確かめます。</li></ol><p>MCU 基板の STAT の LED が 2 秒ごとに 2 回点滅しているときは、ファームウェアが止まっています。USB を挿し直してください。</p><p>画面の Shift・Ctrl・GUI などが光ったままになり、そのキーの縦 1 列が効かないときは、PGA2350 のピンが何かに触れています。USB を外し、「PGA2350（MCU 基板の裏）」の工程のテープを見直してください。</p>',
 note:'うまく動かないときは USB を外し、該当する工程を見直してください。',
 figs:[P('finished.jpg','完成例','完成例')]}];
const visible=()=>steps.filter(s=>!s.when||s.when===led);
let fig=0;
const val=v=>typeof v==='function'?v():v;
function figHTML(f){if(f.photo)return `<a class="fig-stage photo" href="${f.photo}" target="_blank" rel="noopener"><img src="${f.photo}" alt="${f.cap}" loading="lazy"></a>`;const d=(window.FIGS||{})[f.id];if(!d)return `<p class="fig-missing">図を読み込めませんでした（${f.id}）</p>`;return `<div class="fig-stage render" style="aspect-ratio:${d.w}/${d.h};max-width:${Math.round(560*d.w/d.h)}px"><img src="${d.src}" width="${d.w}" height="${d.h}" alt="${f.cap}">${d.marks.map(m=>`<span class="mark${m.n.length>1?' wide':''}" style="left:${m.x}%;top:${m.y}%" aria-hidden="true">${m.n}</span>`).join('')}</div>`}
function renderFig(){const figs=val(visible()[current].figs);if(fig>=figs.length)fig=0;const f=figs[fig];$('#figure').innerHTML=`<div class="fig-tabs" role="tablist" aria-label="図の切り替え">${figs.map((g,i)=>`<button role="tab" aria-selected="${i===fig}" data-fig="${i}" class="${g.photo&&!g.diagram?'is-photo':''}">${g.tab}</button>`).join('')}</div>${figHTML(f)}<figcaption>${f.cap}${f.legend?`<span class="legend">${f.legend}</span>`:''}${f.photo?'':'<span class="legend">3D レンダリング（一部のコネクタは描いていません）</span>'}</figcaption>`;document.querySelectorAll('[data-fig]').forEach(el=>el.onclick=()=>{fig=Number(el.dataset.fig);renderFig()})}
function renderParts(){renderPrint();$('#kit').innerHTML=parts(kit);$('#extras').innerHTML=parts(extras);$('#optional').innerHTML=parts(optional);document.querySelectorAll('[data-part]').forEach(el=>el.onchange=()=>{saved['part-'+el.dataset.part]=el.checked;save()})}
const key=i=>'done-'+led+'-'+i;
function renderStep(){const list=visible();if(current>=list.length)current=list.length-1;const s=list[current];$('#steps').innerHTML=list.map((s,i)=>`<button class="${i===current?'active':''}" ${i===current?'aria-current="step"':''} data-step="${i}"><span>${String(i+1).padStart(2,'0')}</span>${s.title}${saved[key(i)]?' ✓':''}</button>`).join('');$('#progress').textContent=`${list.filter((_,i)=>saved[key(i)]).length} / ${list.length} 工程を確認`;$('#step-content').innerHTML=`<p class="step-top">STEP ${String(current+1).padStart(2,'0')} / キー LED ${led==='on'?'あり':'なし'}</p><h3>${s.title}</h3><div class="step-grid"><div><div class="step-copy">${val(s.body)}</div><div class="callout ${s.warning?'warning':''}">${val(s.note)}</div></div><figure class="board-figure" id="figure"></figure></div><div class="step-nav"><button id="prev" ${current===0?'disabled':''}>前の工程</button><label class="complete"><input id="done" type="checkbox" ${saved[key(current)]?'checked':''}>この工程を確認した</label><button id="next" ${current===list.length-1?'disabled':''}>次の工程</button></div>`;renderFig();document.querySelectorAll('[data-step]').forEach(el=>el.onclick=()=>{current=Number(el.dataset.step);fig=0;renderStep()});$('#prev').onclick=()=>{current--;fig=0;renderStep()};$('#next').onclick=()=>{current++;fig=0;renderStep()};$('#done').onchange=e=>{saved[key(current)]=e.target.checked;save();renderStep()}}
document.querySelectorAll('[data-power]').forEach(el=>el.onclick=()=>{led=el.dataset.power;saved.led=led;save();updateLed();renderParts();renderStep()});function updateLed(){document.querySelectorAll('[data-power]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.power===led)))}
$('#reset').onclick=()=>{if(confirm('部品と工程のチェックをリセットしますか？')){saved={led};save();renderParts();renderStep()}};updateLed();renderParts();renderStep();
