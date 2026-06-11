import { ChatProviders } from "./providers";

export function generateStaticParams() {
  return [];
}

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ChatProviders>{children}</ChatProviders>;
}
