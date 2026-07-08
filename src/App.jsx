import { useEffect, useRef, useState } from "react"
import ChatbotIcon from "./components/ChatbotIcon"
import { ChatForm } from "./components/ChatForm"
import { ChatMessage } from "./components/ChatMessage"
import { Behavior, GoogleGenAI } from "@google/genai";

function App() {
  const [chatHistory, setChatHistory] = useState([]);
  const[showChatbot, setShowChatbot] = useState(false)
  const chatBodyRef = useRef();

const ai = new GoogleGenAI({apiKey:  import.meta.env.VITE_API_KEY});

const generateBotResponce = async (history) => {
  try {

    // Remove the "Thinking.." placeholder before sending to Gemini
    const validHistory = history.filter(
      chat => chat.text !== "Thinking.."
    );

    // Convert chat history to Gemini format
    const geminiHistory = validHistory.map(chat => ({
      role: chat.role,
      parts: [
        {
          text: chat.text
        }
      ]
    }));

    // Call Gemini
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: geminiHistory
    });

    const botReply = response.text;

    console.log(botReply);

    // Replace Thinking.. with actual response
    setChatHistory(history =>
      history.map((chat, index) =>
        index === history.length - 1
          ? {
              role: "model",
              text: botReply
            }
          : chat
      )
    );

  } catch (error) {

    console.log(error);

    setChatHistory(history =>
      history.map((chat, index) =>
        index === history.length - 1
          ? {
              role: "model",
              text: "Something went wrong."
            }
          : chat
      )
    );
  }
};

useEffect(()=>{
  // Autoscroll whenever chathistoryupdates
chatBodyRef.current.scrollTo({top:chatBodyRef.current.scrollHeight, behavior: 'smooth'})
},[chatHistory])

  return (
    <>
      <div className={`container ${showChatbot ? 'show-chatbot': ""}`}>
        <button onClick={()=> setShowChatbot(prev=> !prev)} id="chabot-toggler">
          <span className="material-symbols-outlined">mode_comment</span>
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="chatboat-popup">
          {/* chatboat header */}
          <div className="chat-header">
            <div className="header-info">
              <ChatbotIcon />
              <h2 className="logo-text">chatbot</h2>
            </div>
            <button onClick={()=> setShowChatbot(prev=> !prev)} className="chatbot-close-btn material-symbols-outlined">
              keyboard_arrow_down
            </button>
          </div>
          {/* chaboat body */}
          <div ref={chatBodyRef} className="chat-body">
            <div className="message bot-message">
                 <ChatbotIcon />
              <p className="message-text">
                Hey There 👋 
              </p>
            </div>
            {/* REnder the chat history dynamically */}
            {chatHistory.map((chat,index)=>(
              <ChatMessage key={index} chat={chat}/>
            ))}
      
          </div>
          {/* chabot footer */}
          <div className="chat-footer">
          <ChatForm setChatHistory={setChatHistory} generateBotResponce={generateBotResponce} chatHistory={chatHistory}/>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
