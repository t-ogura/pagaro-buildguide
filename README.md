# Pagaro ビルドガイド

KBDfans の Agar Mini ケースに入る、AMOLED タッチ画面とトラックボール付きの 40 キーのキーボード「Pagaro」の組み立てガイドです。

公開ページ: https://t-ogura.github.io/pagaro-buildguide/

## 構成

ビルド不要の静的サイトです。`index.html` をそのまま GitHub Pages で配信します。

- `index.html` / `style.css` / `app.js` … ページ本体、部品表、組み立て手順
- `keymap.js` … 初めのキーマップの図（ファームウェア v0.2.0 のキーマップと同じ）
- `viewer.js` / `vendor/` … 印刷品の 3D ビューア（Three.js を同梱）
- `assets/steps/` … 工程ごとの基板の 3D レンダリングと、印の座標（`figs.js`）
- `assets/photos/` … 組み立て写真
- `assets/diagrams/` … 説明図
- `assets/models/` … 3D ビューア用の印刷品の STL
- `assets/screen/` … キーボードの画面の画像

ローカルで確認する場合は、このフォルダーで `python -m http.server 8000` を実行し、`http://localhost:8000/` を開きます。

## 関連リポジトリ

- ケース・印刷品・プレート・フォームのデータ: https://github.com/t-ogura/pagaro-case-data
- ファームウェア: https://github.com/t-ogura/rmk-keyboard-pagaro

## 出典とライセンス

- `assets/models/*.stl` は pagaro-case-data のデータから変換したもので、CC BY-NC-SA 4.0（商用利用不可）です。
- 工程の図は、作者の KiCad データを KiCad でレンダリングしたものです。図中の小さな部品（抵抗、コンデンサ、ダイオードなど）の形は、KiCad の標準ライブラリの 3D モデルです。
- トラックボール LED の向きの図は、Worldsemi の WS2812B-2020 のデータシートの上面図をもとに描いたものです。
- 写真は作者が撮ったものです。
- `assets/screen/` の画面の画像は、ファームウェア（[rmk-keyboard-pagaro](https://github.com/t-ogura/rmk-keyboard-pagaro) v0.2.0）の画面のプログラムを PC で動かして描いたものです。
- `vendor/` の Three.js は MIT ライセンスです（`vendor/LICENSE-three.txt`）。

図の出典は、ページ内の「図とモデルの出典」にも書いています。

## 参考にしたサイト

このガイドの構成と作り方は、作者の [Featherio のビルドガイド](https://github.com/t-ogura/featherio-buildguide) を元にしています。そのガイドが参考にしたサイトは次のとおりです。画像やコードは転載していません。

- NarehatePlayground のビルドガイド（te9no 氏）: https://te9no.github.io/NarehatePlayground/guides/equinox/
- karakuri_plus 氏の note 記事: https://note.com/karakuri_plus/n/n63c9c0c66ec6
