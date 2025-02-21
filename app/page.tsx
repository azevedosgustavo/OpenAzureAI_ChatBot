import Head from "next/head";
import ChatbotPopup from "@/components/chatbotpopup";
import ChatbotPopup2 from "@/components/chatbotpopup2";
import ChatbotPopup3 from "@/components/chatbotpopup3";

export default function Home() {
  return (
    <>
      <Head>
        <title>HRBot - Techmer</title>
        <meta name="description" content="HR Bot Techmer PM GPT by Fusion Flow Software" />
      </Head>
      
      <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-100">
        <h1 className="text-3xl font-bold text-gray-900">Welcome to HR Bot Techmer PM </h1>
        <p className="text-lg text-gray-700 mt-2">Ask our HR Bot a question.</p>
        <ChatbotPopup2/>
      </div>
    </>
  );
}
