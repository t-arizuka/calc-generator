'use strict';

// 1rem = 10px の前提で、開始値と終了値を結ぶ一次式を生成する。
function calculate(viewFrom, viewTo, fontFrom, fontTo) {
    const values = [viewFrom, viewTo, fontFrom, fontTo];
    if (!values.every(value => typeof value === 'number' && Number.isFinite(value))) {
        throw new Error('4つの項目に数値を入力してください。');
    }
    if (viewFrom <= 0 || viewTo <= 0 || viewTo === viewFrom) {
        throw new Error('ビューポートは0より大きく、FROMとTOは異なる値にしてください。');
    }
    if (fontFrom < 0 || fontTo < 0) {
        throw new Error('フォントサイズは0以上の値にしてください。');
    }
    const factor = 1000 * ((fontTo - fontFrom) / (viewTo - viewFrom));
    if (!Number.isFinite(factor) || Math.abs(factor) >= 1e21) {
        throw new Error('計算できる範囲の数値を入力してください。');
    }
    // CSSの出力形式を揃える。極端な数値による精度低下を避ける。
    const offset = viewFrom / 1000;
    if (offset === 0 || offset >= 1e21 || fontFrom >= 1e21 || fontTo >= 1e21) {
        throw new Error('計算できる範囲の数値を入力してください。');
    }
    const rounded = factor.toFixed(4);
    const coefficient = Number(rounded) === 0 ? '0.0000' : rounded;
    return `calc(${fontFrom}rem + (1vw - ${offset}rem) * ${coefficient})`;
}

if (typeof document !== 'undefined') {
    const $ = id => document.getElementById(id);
    const fields = ['view-from', 'view-to', 'font-from', 'font-to'].map($);
    const form = $('calculator');
    const panel = $('result-panel');
    const result = $('result');
    const error = $('error');
    const status = $('status');
    const copy = $('copy');
    $('year').textContent = String(Math.max(2026, new Date().getFullYear()));

    function clearResult() {
        result.value = '';
        panel.hidden = true;
        error.hidden = true;
        error.textContent = '';
        status.textContent = '';
        fields.forEach(field => field.removeAttribute('aria-invalid'));
    }

    form.addEventListener('input', clearResult);
    form.addEventListener('submit', event => {
        event.preventDefault();
        clearResult();
        const values = fields.map(field => field.valueAsNumber);
        try {
            result.value = calculate(...values);
            panel.hidden = false;
        } catch (err) {
            const invalid = fields.filter((field, i) => !Number.isFinite(values[i]) || (i < 2 ? values[i] <= 0 : values[i] < 0));
            if (!invalid.length && values[1] === values[0]) invalid.push(fields[1]);
            invalid.forEach(field => field.setAttribute('aria-invalid', 'true'));
            error.textContent = err.message;
            error.hidden = false;
            invalid[0]?.focus();
        }
    });

    copy.addEventListener('click', async () => {
        const value = result.value;
        if (!value) return;
        try {
            await navigator.clipboard.writeText(value);
            status.textContent = 'コピーしました。';
        } catch {
            result.focus();
            result.select();
            let copied = false;
            try { copied = document.execCommand('copy'); } catch { /* 手動コピーへ */ }
            status.textContent = copied ? 'コピーしました。' : '選択したコードを Ctrl+C（Mac：⌘C）でコピーしてください。';
        }
    });
}
