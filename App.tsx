
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, DisplayImagePart, MessagePart } from './types';
import { generateResponse } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import Message from './components/Message';
import PromptInput from './components/PromptInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initialMessage: ChatMessage = {
      role: 'model',
      parts: [{
        type: 'text',
        text: "Hello! I'm your Gemini Pro Assistant. You can ask me questions, give me code to write, or upload an image for analysis. How can I help you today?"
      }],
      timestamp: Date.now(),
    };
    setMessages([initialMessage]);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (prompt: string, image?: File) => {
    if (!prompt && !image) return;
    setIsLoading(true);

    const userParts: MessagePart[] = [];
    if (image) {
        const imageUrl = URL.createObjectURL(image);
        userParts.push({ type: 'display-image', src: imageUrl });
    }
    if (prompt) {
        userParts.push({ type: 'text', text: prompt });
    }

    const userMessage: ChatMessage = {
      role: 'user',
      parts: userParts,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMessage]);

    try {
        let imagePayload;
        if (image) {
            const base64Data = await fileToBase64(image);
            imagePayload = { mimeType: image.type, data: base64Data };
        }
        
        const responseText = await generateResponse(prompt, imagePayload);

        const modelMessage: ChatMessage = {
            role: 'model',
            parts: [{ type: 'text', text: responseText }],
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, modelMessage]);

    } catch (error) {
        const errorMessage: ChatMessage = {
            role: 'model',
            parts: [{ type: 'text', text: 'Sorry, something went wrong. Please try again.' }],
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
        <header className="bg-gray-800/50 backdrop-blur-sm p-4 border-b border-gray-700 shadow-lg sticky top-0 z-10">
            <h1 className="text-xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Gemini Pro AI Assistant
            </h1>
        </header>

        <main className="flex-1 overflow-y-auto p-4">
            <div className="max-w-3xl mx-auto">
                {messages.map((msg) => (
                    <Message key={msg.timestamp} message={msg} />
                ))}
                {isLoading && (
                    <div className="flex items-start gap-4 my-6">
                         <div className="w-8 h-8 flex-shrink-0 animate-pulse bg-purple-500 rounded-full"></div>
                         <div className="w-full max-w-2xl p-4 rounded-xl bg-gray-700">
                             <div className="flex space-x-2">
                                <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                                <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                                <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                            </div>
                         </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>
        </main>

        <footer className="sticky bottom-0">
            <PromptInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </footer>
    </div>
  );
};

export default App;
