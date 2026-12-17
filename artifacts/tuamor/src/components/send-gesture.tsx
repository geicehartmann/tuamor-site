import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, Send } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { buildGestureMessage, gestureLink } from "@/lib/gestos";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]";

export function SendGestureButton({ action, dark = false, className = "" }: { action: string; dark?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const [frozen, setFrozen] = useState(action);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    if (open) setMessage(buildGestureMessage(name, frozen, gestureLink(name, frozen)));
  }, [open, name, frozen]);

  const openModal = () => { setFrozen(action); setCopied(false); setCopyError(false); setOpen(true); };

  const copy = async () => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  };

  const trigger = dark
    ? `border border-[#e99e52]/70 text-[#fff8ed] hover:bg-[#e99e52]/15`
    : `border border-[#c9a98b] text-[#a34c34] hover:bg-[#eee2d2]`;

  return (
    <>
      <button type="button" onClick={openModal} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition ${trigger} ${FOCUS} ${className}`} data-testid="button-send-gesture">
        <Send className="h-4 w-4" aria-hidden="true" /> Mandar esse gesto
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[460px] rounded-[1.6rem] border-[#d9cbb9] bg-[#f7f0e5] p-6 text-[#382319] sm:rounded-[1.6rem]" data-testid="dialog-send-gesture">
          <DialogTitle className="serif text-3xl font-normal leading-tight">Mandar esse gesto</DialogTitle>
          <DialogDescription className="text-sm text-[#6d5949]">Confira a mensagem, mude o que quiser e envie.</DialogDescription>
          <div>
            <label htmlFor="sg-name" className="text-sm font-semibold text-[#493629]">Nome do seu amor <span className="font-normal text-[#806c59]">(opcional)</span></label>
            <input id="sg-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} className="mt-2 h-12 w-full rounded-xl border border-[#d9cbb9] bg-[#fbf5eb] px-4 text-[15px] outline-none focus:border-[#d45534]" data-testid="input-gesture-name" />
          </div>
          <div>
            <label htmlFor="sg-msg" className="text-sm font-semibold text-[#493629]">Mensagem</label>
            <textarea id="sg-msg" value={message} onChange={(e) => setMessage(e.target.value)} rows={6} className="mt-2 w-full rounded-xl border border-[#d9cbb9] bg-[#fbf5eb] p-4 text-[15px] leading-relaxed outline-none focus:border-[#d45534]" data-testid="textarea-gesture-message" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#a63f2b] px-5 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#873321] ${FOCUS}`} data-testid="link-gesture-whatsapp"><MessageCircle className="h-4 w-4" aria-hidden="true" /> Enviar pelo WhatsApp</a>
            <button type="button" onClick={copy} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#c9a98b] px-5 text-sm font-semibold text-[#a34c34] transition hover:bg-[#eee2d2] ${FOCUS}`} data-testid="button-gesture-copy">{copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />} {copied ? "Mensagem copiada" : "Copiar mensagem"}</button>
          </div>
          <p className="min-h-4 text-center text-xs text-[#a34c34]" role="status">{copyError ? "Não deu para copiar. Selecione o texto e copie." : ""}</p>
        </DialogContent>
      </Dialog>
    </>
  );
}
