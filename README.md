# Calc Generator

ビューポート幅に応じてフォントサイズを可変にする CSS `calc()` 計算式を生成するツールです。

## 使い方

1. ビューポートの FROM / TO を px で入力（初期値：560 / 960）。
2. フォントサイズの単位（rem / px）を選び、FROM / TO を入力。単位切替時は 1rem = 10px として入力済みのサイズを自動換算します。
3. 「計算する」を押し、結果をコピー。

rem の前提：`html { font-size: 62.5%; }` で 1rem が 10px の環境（ブラウザ標準16pxの場合）。px はルートフォントサイズに依存しません。

例：560px → 960px、2.1rem → 3.1rem

```css
calc(2.1rem + (1vw - 0.56rem) * 2.5000)
```

px の例：1920px → 768px、16px → 12px

```css
calc(16px + (1vw - 19.2px) * 0.3472)
```

係数は小数点以下4桁に丸めます。ビューポートは FROM → TO の昇順・降順の両方に対応し、同じ幅の指定は不可です。フォントサイズの増加・減少・一定に対応します。指定範囲外を固定するにはメディアクエリ等が別途必要です。

## 公開方法

GitHub Pages の Settings → Pages → Deploy from a branch → main / (root) → Save。
ビルド不要。HTML・CSS・JS を同じフォルダに置いてローカルで開くこともできます。

## セキュリティ

外部ライブラリ・外部API・アクセス解析・データ送信・永続保存なし。CSP と no-referrer を設定し、JavaScript・CSS は同一オリジンからのみ読み込みます。入力と出力はブラウザ内で処理します。GitHub Pages 自体のアクセス記録やアカウント管理は別途考慮してください。

参考仕様：https://self-development.info/sv/calc/ （独自実装）
