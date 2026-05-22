import { useState } from "react";
import { Paperclip, Mic, Send, Image as ImageIcon } from "lucide-react";
import { Button } from "./button";
import { Textarea } from "./textarea";

export function ChatComposer() {
  const [message, setMessage] = useState("");

  return (
    <div className="bg-white border-t border-border p-4 w-full">
      <div className="bg-surface-page border border-border rounded-xl flex items-end gap-2 p-2 shadow-sm focus-within:border-brand-300 focus-within:ring-1 focus-within:ring-brand-300 transition-all">
        
        <div className="flex gap-1 pb-1 pl-1">
          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full text-text-disabled hover:text-brand-600 hover:bg-brand-50 shrink-0">
            <Paperclip size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full text-text-disabled hover:text-brand-600 hover:bg-brand-50 shrink-0 hidden sm:flex">
            <ImageIcon size={18} />
          </Button>
        </div>

        <Textarea 
          placeholder="Digite uma mensagem..."
          className="min-h-[40px] max-h-[120px] border-0 focus-visible:ring-0 shadow-none bg-transparent resize-none py-2.5 px-2 text-sm leading-relaxed"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={1}
        />

        <div className="pb-1 pr-1">
          {message.trim() ? (
            <Button size="icon" className="w-8 h-8 rounded-full bg-brand-600 hover:bg-brand-700 shrink-0 shadow-sm transition-transform active:scale-95">
              <Send size={14} className="ml-0.5" />
            </Button>
          ) : (
            <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full text-text-disabled hover:text-brand-600 hover:bg-brand-50 shrink-0 transition-transform">
              <Mic size={18} />
            </Button>
          )}
        </div>

      </div>
    </div>
  );
}
