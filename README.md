# IgxDataChart 折れ線グラフでマーカーが端で切れてしまう場合

IgxDataChart の折れ線グラフで、X 軸の両端のマーカーが切れて表示されないときの対処を示すサンプルです。
カテゴリ X 軸 (`igx-category-x-axis`) の `useClusteringMode` を `true` にすると、データ点がカテゴリ幅の中央に配置されるため、両端のマーカーが切れずに表示されます。

詳しい解説は、KB 記事「[IgxDataChart 折れ線グラフでマーカーが端で切れてしまう場合](https://kb.jp.infragistics.com/?p=3807)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-category-x-axis` に `[useClusteringMode]="true"` を指定しています。2 本の折れ線 (`igx-line-series`) には、円形のマーカーを表示しています。
- [src/app/home/home.ts](src/app/home/home.ts): チャートにバインドする国別の人口データと、チャートのモジュールの import を定義しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
