import React, { useState, useRef, useEffect } from 'react';
import { sendMessage, sendFeedback } from '../api';

const ChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Pass the current history (excluding the new message which isn't in state yet, but we want previous context)
      // Actually, let's pass the latest messages including the one just added for local state context, 
      // but usually the backend needs previous context + new message. 
      // Our API takes 'message' (current) and 'history' (previous).
      
      const history = messages; // Previous messages
      const responseText = await sendMessage(userMessage.text, history);
      const botMessage = { text: responseText, sender: 'bot', query: userMessage.text };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setMessages(prev => [...prev, { text: "Sorry, something went wrong.", sender: 'bot', isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedback = async (message) => {
    if (message.feedbackGiven) return;
    
    try {
      await sendFeedback(message.query, message.text);
      setMessages(prev => prev.map(msg => 
        msg === message ? { ...msg, feedbackGiven: true } : msg
      ));
      alert("Feedback submitted. Thank you!");
    } catch (error) {
      alert("Failed to submit feedback.");
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 p-4">
      <div className="flex-1 overflow-y-auto mb-4 space-y-4 p-4 bg-white rounded-lg shadow-md">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            <h2 className="text-2xl font-bold mb-2">Manufacturing AI Agent</h2>
            <p>Ask me about Suppliers, Inventory, POs, or Batches.</p>
          </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-lg ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-gray-200 text-gray-800 rounded-bl-none'
            }`}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
              {msg.sender === 'bot' && !msg.isError && (
                <div className="mt-2 flex justify-end">
                  <button 
                    onClick={() => handleFeedback(msg)}
                    disabled={msg.feedbackGiven}
                    className={`text-xs px-2 py-1 rounded border ${
                      msg.feedbackGiven 
                        ? 'bg-red-100 text-red-400 border-red-200 cursor-not-allowed' 
                        : 'bg-white text-red-500 border-red-300 hover:bg-red-50'
                    }`}
                    title="Report incorrect answer"
                  >
                    👎 {msg.feedbackGiven ? 'Reported' : 'Bad Response'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 p-3 rounded-lg rounded-bl-none">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          disabled={isLoading || !input.trim()}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;
