"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { sendMessageOpenAI } from "../services/AzureOpenAI";

export default function ChatbotPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [systemContent, setSystemContent] = useState("Loading...");
  const [systemParameters, setSystemParameters] = useState({ 
                                                            AZUREOPENAI_URI: "", 
                                                            AZUREOPENAI_APIKEY: "", 
                                                            AZUREOPENAI_TEMPERATURE: "",
                                                            AZUREOPENAI_TOPP: "",
                                                            AZUREOPENAI_MAXTOKENS: "",
                                                            AZURESEARCHAI_URI: "", 
                                                            AZURESEARCHAI_INDEX: "", 
                                                            AZURESEARCHAI_APIKEY : "", 
                                                            DESIGN_WELCOME : "", 
                                                            DESIGN_BOTNAME: "",
                                                            DESIGN_ASSISTANTNAME: ""});
  
  useEffect(() => {
    const fetchSystemContent = async () => {
      try {
        const response = await fetch("/api/system-content");
        const data = await response.json();
        setSystemContent(data.content);
      } catch (error) {
        console.error("Erro System Content", error);
        setSystemContent("Error loading Guidelines.");
      }
    };
    fetchSystemContent();
 
    const fetchSystemParameters = async () => {
      try {
        const response = await fetch("/api/system-parameters");
        const data = await response.json();
        setSystemParameters(data.content);
        setMessages([{ role: "assistant", content: data.content.DESIGN_WELCOME}]);
      } catch (error) {
        console.error("Erro System Parameters", error);
      }
    };
    fetchSystemParameters();
  }, []);

  const sendMessage = async (
  ) => {
    sendMessageOpenAI(input, messages, setMessages, systemContent, systemParameters)
    setInput("");
  }

  return (
    <div className="fixed bottom-4 right-4 flex flex-col items-end">
      {isOpen && (
        <div className="w-96 h-[500px] shadow-xl rounded-xl overflow-hidden flex flex-col bg-white border border-gray-300">
          <div className="bg-blue-600 text-white p-3 flex justify-between items-center">
          <span className="font-semibold">{systemParameters.DESIGN_BOTNAME || "Chatbot"}</span>
            <button onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4 bg-gray-50">
            {messages.map((msg, index) => (
              <div key={index} className={msg.role === "user" ? "text-right text-blue-600 mb-4" : "text-left text-gray-700 mb-4"}>
                <p className="inline-block px-3 py-2 rounded-lg" style={{ backgroundColor: msg.role === "user" ? "#E0F2FE" : "#F3F4F6" }}
                   dangerouslySetInnerHTML={{__html: msg.content.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")}}>
                </p>
              </div>
            ))}
            <p className="text-xs text-gray-400 mt-2 text-right">AI-generated content may be incorrect</p>  
          </div>
          <div className="p-3 border-t flex items-center bg-white">
            <input 
              className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 
              bg-white text-gray-900 dark:bg-gray-800 dark:text-white" 
              value={input} 
              onKeyDown={(e) => e.key ==="Enter"&& sendMessage()}
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Write your question..."
            />
            <button className="ml-3 px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition" onClick={() => sendMessage()}>Send</button>
          </div>
        </div>
      )}
      <button className="mt-2 rounded-full p-4 bg-blue-500 text-white shadow-lg hover:bg-blue-600 transition" onClick={() => setIsOpen(!isOpen)}>
        <MessageCircle size={24} />
      </button>
    </div>
  );
}
