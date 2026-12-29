import { pageMetadata } from "@/lib/seo";
import { ReunionDiagnosisClient } from "@/components/ReunionDiagnosisClient";
import { PageHero } from "@/components/PageHero";
export const metadata = pageMetadata("/diagnosis", "10問で今の向き合い方を整理", "全10問の無料診断で、元恋人との距離感や連絡状況を振り返り、5つの向き合い方から今のあなたに合う行動のヒントをお伝えします。個人情報の入力は不要です。");
export default function DiagnosisPage() {
  return <><PageHero title="復縁可能性診断" eyebrow="Your pace, your choice" description="今のご自身に近い回答を選んでください。答えることがつらいときは、いつでも休んで大丈夫です。" /><div className="container main-content"><ReunionDiagnosisClient /></div></>;
}
