import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
export const metadata = pageMetadata("/contact", "お問い合わせ案内", "復縁可能性診断のお問い合わせに関するご案内です。現在は窓口を準備中です。個別の復縁相談や医療・心理カウンセリングは受け付けていません。");
export default function Page() { return <PolicyPage title="お問い合わせ案内">
  <p>現在、お問い合わせ窓口を準備しています。連絡先が確定し次第、このページでご案内します。</p>
  <p>このサイトでは個別の復縁相談や、医療・心理カウンセリングは受け付けていません。</p>
  <p>診断の回答や個人情報を送信するフォームは設置していません。</p>
  </PolicyPage>; }
