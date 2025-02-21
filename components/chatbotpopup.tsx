"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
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
                                                              DESIGN_ASSISTANTNAME: "" });

  
  useEffect(() => {
    // Busca o conteúdo do arquivo content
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
 
    // Busca o conteúdo da parametrização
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
        <div className="w-80 h-96 shadow-lg rounded-xl overflow-hidden flex flex-col bg-white border border-gray-300">
          <div className="flex-1 overflow-auto p-2">
            {messages.map((msg, index) => (
              <div key={index} className={msg.role === "user" ? "text-right text-blue-600 mb-4" : "text-left text-gray-700 mb-4"}>
                <p dangerouslySetInnerHTML={{__html: msg.content.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")}}>
                </p>
              </div>
            ))}
            <p className="text-xs text-gray-400 mt-2 text-right">AI-generated content may be incorrect</p>  
          </div>
          <div className="p-2 border-t flex">
            <input 
              className="flex-1 border rounded p-1" 
              value={input} 
              onKeyDown={(e) => e.key ==="Enter"&& sendMessage()}
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Write your question..."
            />
            <button className="ml-2 px-3 py-1 bg-blue-500 text-white rounded" onClick={() => sendMessage()}>Send</button>
          </div>
        </div>
      )}
      <button className="mt-2 rounded-full p-3 bg-blue-500 text-white shadow-lg" onClick={() => setIsOpen(!isOpen)}>
        <MessageCircle size={24} />
      </button>
    </div>
  );
}
