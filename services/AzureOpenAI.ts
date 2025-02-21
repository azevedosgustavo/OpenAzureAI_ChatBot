export const sendMessageOpenAI = async (
    input: string,
    messages: { role: string; content: string }[],
    setMessages: React.Dispatch<React.SetStateAction<{ role: string; content: string }[]>>,
    systemContent: string,
    systemParameters: {
      AZUREOPENAI_URI: string;
      AZUREOPENAI_APIKEY: string;
      AZUREOPENAI_TEMPERATURE: string;
      AZUREOPENAI_TOPP: string;
      AZUREOPENAI_MAXTOKENS: string;
      AZURESEARCHAI_URI: string;
      AZURESEARCHAI_INDEX: string;
      AZURESEARCHAI_APIKEY: string;
      DESIGN_ASSISTANTNAME: string;
    }
  ) => {
    if (!input.trim()) return;
  
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
   
    var msgSystem = [{ role: "system", content: systemContent }];
    if (systemParameters.DESIGN_ASSISTANTNAME != "")
    {
      msgSystem = msgSystem.concat([{ role: "system", content: "Your Name is ".concat(systemParameters.DESIGN_ASSISTANTNAME) }]);
    }
   
    var msgSend = msgSystem.concat(messages)
    msgSend = msgSend.concat([{ role: "user", content: input }]);
    console.log(msgSend);
    try {
      const response = await fetch(systemParameters.AZUREOPENAI_URI, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": systemParameters.AZUREOPENAI_APIKEY,
        },
        body: JSON.stringify({
          messages: msgSend,
          data_sources: [
            {
              type: "azure_search",
              parameters: {
                endpoint: systemParameters.AZURESEARCHAI_URI,
                index_name: systemParameters.AZURESEARCHAI_INDEX,
                authentication: {
                  type: "api_key",
                  key: systemParameters.AZURESEARCHAI_APIKEY,
                },
              },
            },
          ],
          temperature: systemParameters.AZUREOPENAI_TEMPERATURE,
          max_tokens: systemParameters.AZUREOPENAI_MAXTOKENS,
          top_p: systemParameters.AZUREOPENAI_TOPP
        }),
      });
  
      const data = await response.json();
      const botMessage = {
        role: "assistant",
        content: data.choices[0]?.message?.content || "",
      };
      console.log(data);
      const botMessageFormatted = {
        role: botMessage.role,
        content: botMessage.content.replace(
          "The requested information is not found in the retrieved data. Please try another query or topic.",
          "Unfortunately I don't know how to answer this question, could you tell me another topic or question?"
        ),
      };
  
      setMessages((prev) => [...prev, botMessageFormatted]);
    } catch (error) {
      console.error("Error sending message", error);
    }
  };
  