
import React from 'react';
import { ChatMessage } from '../types';
import { UserIcon, GeminiIcon } from './Icons';
import MarkdownRenderer from './MarkdownRenderer';

interface MessageProps {
  message: ChatMessage;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  return (
    <div className={`flex items-start gap-4 my-6 ${isModel ? '' : 'flex-row-reverse'}`}>
      <div className="flex-shrink-0">
        {isModel ? <GeminiIcon /> : <UserIcon />}
      </div>
      <div className={`w-full max-w-2xl p-4 rounded-xl shadow-md ${isModel ? 'bg-gray-700' : 'bg-blue-600'}`}>
        {message.parts.map((part, index) => {
          if (part.type === 'text') {
            return <MarkdownRenderer key={index} content={part.text} />;
          }
          if (part.type === 'display-image') {
            return (
              <img
                key={index}
                src={part.src}
                alt="User upload"
                className="rounded-lg max-w-xs max-h-64 my-2"
              />
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default Message;
