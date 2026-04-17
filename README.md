# 📋 業務自動化・調査サポートツール

このツールは、**「システムの入力作業を自動化したいけれど、どの項目を狙えばいいか分からない」**という現場担当者のための調査補助ブックマークレットです。

このツールで抽出したコードをエンジニアに共有することで、開発者は「どの入力欄に、どのデータを入れればよいか」を正確に把握でき、自動入力ツールの作成がスムーズになります。

---

## 🚀 使い方（かんたん3ステップ）

### 1. ブラウザに登録する（初回のみ）
1. ブラウザ（Chromeなど）のブックマークバーで右クリックし、「ページを追加」または「編集」を選びます。
2. **名前**： `HTML調査ツール` など
3. **URL**： 下のコードをコピーして貼り付け、保存します。

```javascript
javascript:(function(){const s=window.getSelection();if(s.rangeCount===0||s.toString().trim()===""){alert("調べたい項目（ラベルや入力欄）をマウスで選択してください。");return;}const r=s.getRangeAt(0),c=document.createElement('div');c.appendChild(r.cloneContents());const h=`<div>\n${c.innerHTML}\n</div>`,o=document.createElement('div');o.style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);z-index:999999;display:flex;align-items:center;justify-content:center;font-family:sans-serif;";const m=document.createElement('div');m.style="background:#fff;padding:20px;border-radius:8px;width:90%;max-width:800px;box-shadow:0 10px 25px rgba(0,0,0,0.5);text-align:left;";m.innerHTML=`<h3 style="margin-top:0;color:#333;">【調査結果】このコードをコピーして共有してください</h3><p style="font-size:13px;color:#666;">選択した範囲のHTML構造が抽出されました。</p><textarea id="target-code" style="width:100%;height:300px;margin-bottom:10px;border:1px solid #ccc;padding:10px;background:#f9f9f9;font-family:monospace;font-size:13px;line-height:1.4;">${h.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</textarea><div style="text-align:right;"><button id="bm-copy" style="padding:10px 20px;margin-right:10px;cursor:pointer;background:#007bff;color:#fff;border:none;border-radius:4px;">コードをコピー</button><button id="bm-close" style="padding:10px 20px;cursor:pointer;background:#666;color:#fff;border:none;border-radius:4px;">閉じる</button></div>`;o.appendChild(m);document.body.appendChild(o);document.getElementById('bm-copy').onclick=()=>{const t=document.getElementById('target-code');t.select();document.execCommand('copy');alert('コピーしました！メールやチャットに貼り付けてエンジニアへ送ってください。');};document.getElementById('bm-close').onclick=()=>document.body.removeChild(o);o.onclick=(e)=>{if(e.target===o)document.body.removeChild(o);};})();
```

### 2. 調査したい項目を選択して実行
1. 業務システムの画面を開き、自動化したい「入力欄」や「項目名」をマウスでドラッグして**青く選択**します。
2. その状態で、作成したブックマークをクリックします。

### 3. エンジニアに必要な情報を伝える
ポップアップが表示されたら、**「コードをコピー」**ボタンを押してください。
コピーされた内容を、エンジニアへの依頼メールやチャットに貼り付けて送信します。

> **【伝え方の例】**
> 「XX番号の入力欄を抽出しました。ここを自動入力の対象にしたいです。」
> （貼り付けたコード）

---

## 💡 なぜこのツールを使うの？

エンジニアが自動入力スクリプトを作るには、システムの裏側に隠れている**「ID（アイディー）」**や**「Name（ネーム）」**という目印の情報が必要です。

* **これまでの方法**：右クリックで「検証」を開き、複雑なコードの山から目印を探す必要がありました。
* **このツール**：選んだ場所の「目印」だけをピンポイントで抜き出すため、専門知識がなくてもエンジニアに必要な情報を正確に届けられます。

---

## ⚠️ 注意事項
* **機密情報の取り扱い**：選択範囲に個人情報や機密内容が含まれている場合、そのまま抽出されてしまいます。エンジニアに送る際は、必要に応じて具体的な数値を伏字にするなどの配慮をしてください。
* **動かない場所**：システムのセキュリティ設定によっては、コードが抽出できない場合があります。その際は従来通り「検証」機能での確認を依頼してください。