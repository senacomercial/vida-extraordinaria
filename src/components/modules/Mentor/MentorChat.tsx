import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Send } from 'lucide-react';
import type { MentorSession } from '../../../hooks/useAIMentor';

interface MentorChatProps {
  session: MentorSession | null;
  isGenerating: boolean;
  onSendMessage: (message: string) => void;
  sessionType: 'daily' | 'weekly' | 'chat';
}

export default function MentorChat({
  session,
  isGenerating,
  onSendMessage,
  sessionType,
}: MentorChatProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [session?.messages]);

  const handleSend = () => {
    if (inputValue.trim() && !isGenerating) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🤖 Mentor de Excelência
          {sessionType === 'daily' && <span className="text-xs bg-cyan-500/20 px-2 py-1 rounded">Daily</span>}
          {sessionType === 'weekly' && <span className="text-xs bg-indigo-500/20 px-2 py-1 rounded">Weekly</span>}
          {sessionType === 'chat' && <span className="text-xs bg-green-500/20 px-2 py-1 rounded">Chat</span>}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Messages */}
        <div className="bg-dark-900 rounded-lg border border-white/10 p-4 h-96 overflow-y-auto space-y-4">
          <AnimatePresence>
            {(!session?.messages || session.messages.length === 0) && !isGenerating ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center h-full text-center"
              >
                <div>
                  <p className="text-4xl mb-4">💡</p>
                  <p className="text-gray-400 text-sm">
                    Inicie uma conversa com seu mentor pessoal de excelência.
                  </p>
                  <p className="text-gray-500 text-xs mt-2">
                    Faça perguntas, solicite análises ou converse livremente.
                  </p>
                </div>
              </motion.div>
            ) : (
              <>
                {session?.messages?.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        msg.role === 'user'
                          ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-100'
                          : 'bg-white/5 border border-white/20 text-gray-100'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
                {isGenerating && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white/5 border border-white/20 px-4 py-2 rounded-lg">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></span>
                        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </AnimatePresence>
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isGenerating) {
                handleSend();
              }
            }}
            placeholder="Escreva sua pergunta ou dúvida..."
            disabled={isGenerating}
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all disabled:opacity-50"
          />
          <Button
            variant="primary"
            onClick={handleSend}
            disabled={isGenerating || !inputValue.trim()}
            className="flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
