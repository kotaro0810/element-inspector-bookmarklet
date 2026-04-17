/**
 * HTML Structure Grabber for Workflow Automation
 * * 役割: 
 * 1. ユーザーが画面上で選択した範囲を特定する
 * 2. その範囲のHTML（タグ情報）を抽出する
 * 3. 画面上に専用のポップアップを表示し、エンジニア向けの調査結果を提示する
 */

(function() {
    // --- 1. ユーザーの選択範囲を取得 ---
    const selection = window.getSelection();
    
    // 何も選択されていない場合は警告を出して終了
    if (selection.rangeCount === 0 || selection.toString().trim() === "") {
        alert("調査したい項目（ラベルや入力欄など）をマウスで選択してから実行してください。");
        return;
    }

    // --- 2. 選択された部分のHTML構造を抜き出す ---
    const range = selection.getRangeAt(0);
    const container = document.createElement('div');
    
    // 選択範囲の内容をコピーして、一時的なdivの中に流し込む
    container.appendChild(range.cloneContents());
    
    // 全体を <div> で包み、見やすく改行を入れた文字列にする
    const outputHtml = `<div>\n${container.innerHTML}\n</div>`;

    // --- 3. 画面に表示するポップアップ（UI）の作成 ---
    
    // 背景の黒い透明レイヤー（オーバーレイ）
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.6); z-index: 999999;
        display: flex; align-items: center; justify-content: center;
        font-family: sans-serif;
    `;

    // 白いモーダルウィンドウ本体
    const modal = document.createElement('div');
    modal.style.cssText = `
        background: #fff; padding: 24px; border-radius: 12px;
        width: 90%; max-width: 700px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        text-align: left;
    `;

    // モーダルの中身（タイトル、説明、テキストエリア、ボタン）
    // ※ innerHTMLを使う際、抽出したHTMLコードは安全のためにエスケープ処理を施します
    const escapedHtml = outputHtml
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    modal.innerHTML = `
        <h3 style="margin: 0 0 10px 0; color: #333;">【調査結果】HTMLソース</h3>
        <p style="font-size: 13px; color: #666; margin-bottom: 15px;">
            以下のコードをコピーして、エンジニアへ共有してください。<br>
            システムのIDやName属性を確認するために使用します。
        </p>
        <textarea id="inspect-result" style="
            width: 100%; height: 250px; margin-bottom: 15px; 
            border: 1px solid #ddd; border-radius: 4px; padding: 12px;
            background: #f8f9fa; font-family: 'Courier New', monospace;
            font-size: 13px; line-height: 1.5; box-sizing: border-box;
        ">${escapedHtml}</textarea>
        <div style="text-align: right; gap: 10px; display: flex; justify-content: flex-end;">
            <button id="btn-copy" style="
                padding: 10px 20px; cursor: pointer; background: #007bff;
                color: #fff; border: none; border-radius: 6px; font-weight: bold;
            ">コードをコピー</button>
            <button id="btn-close" style="
                padding: 10px 20px; cursor: pointer; background: #6c757d;
                color: #fff; border: none; border-radius: 6px;
            ">閉じる</button>
        </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // --- 4. ボタンの動作設定 ---

    const textArea = modal.querySelector('#inspect-result');
    const copyBtn = modal.querySelector('#btn-copy');
    const closeBtn = modal.querySelector('#btn-close');

    // 「コードをコピー」ボタンを押した時
    copyBtn.onclick = () => {
        textArea.select();
        document.execCommand('copy');
        copyBtn.innerText = "コピー完了！";
        copyBtn.style.background = "#28a745";
        setTimeout(() => {
            copyBtn.innerText = "コードをコピー";
            copyBtn.style.background = "#007bff";
        }, 2000);
    };

    // 「閉じる」ボタン、または背景クリックで削除
    const removeUI = () => document.body.removeChild(overlay);
    closeBtn.onclick = removeUI;
    overlay.onclick = (e) => { if (e.target === overlay) removeUI(); };

})();