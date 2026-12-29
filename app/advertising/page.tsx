import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
export const metadata = pageMetadata("/advertising", "広告・PRポリシー", "復縁可能性診断の広告・PR表示と診断結果の取り扱いに関する方針です。現在、広告や有料鑑定への誘導リンクは設置していません。");
export default function Page() { return <PolicyPage title="広告・PRポリシー">
  <h2>現在の掲載状況</h2><p>現在、広告・ASP・STORES・有料鑑定への誘導リンクは設置していません。ブログやnoteへの外部リンクも掲載していません。</p>
  <h2>広告・PRの表示</h2><p>今後広告やPRを掲載する場合は、広告であることが分かるように表示します。診断の回答によって商品購入を促したり、結果への不安をあおったりしません。</p>
  <h2>診断結果の扱い</h2><p>診断は気持ちや状況を整理するためのものです。商品・サービスの購入を結果の条件にせず、復縁の成功を保証する案内も行いません。</p>
  </PolicyPage>; }
