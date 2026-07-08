import React, { useRef } from "react";

export const ChatForm = ({
  chatHistory,
  setChatHistory,
  generateBotResponce,
}) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = "";

    setChatHistory((history) => [
      ...history,
      { role: "user", text: userMessage },
    ]);

    //    Add thnking.. placeholder for bot's responce
    setTimeout(() => {
      setChatHistory((history) => [
        ...history,
        { role: "model", text: "Thinking.." },
      ]);
      generateBotResponce([
        ...chatHistory,
        { role: "user", text: userMessage },
      ]);
    }, 600);
  };

  return (
    <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="message-input"
        id=""
        placeholder="Message.."
        required
      />
      <button className="material-symbols-outlined">arrow_upward</button>
    </form>
  );
};
