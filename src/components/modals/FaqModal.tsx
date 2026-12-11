import React from 'react';
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger
} from '@/components/liquid-glass/glass-accordion';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { ModalWrapper } from '../common/ModalWrapper';
import { FAQ_DATA } from '../../data/faq';

interface FaqModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function renderSafeBoldText(text: string): React.ReactNode[] {
  const parts = text.split(/(<strong>[\s\S]*?<\/strong>)/gi);
  return parts.map((part, idx) => {
    const match = part.match(/^<strong>([\s\S]*?)<\/strong>$/i);
    if (match) {
      return (
        <strong key={idx} className="font-extrabold text-[#1d1d1f]">
          {match[1]}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const FaqModal: React.FC<FaqModalProps> = ({ isOpen, onClose }) => {
  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      title="FAQ (Pertanyaan Umum)"
      subtitle="Ketuk pertanyaan untuk membuka jawaban"
      icon={<span className="text-lg">❓</span>}
    >
      {/* Tinted backdrop gives frosted GlassAccordion tiles colour to refract */}
      <div className="rounded-2xl bg-gradient-to-br from-[#e7f1ff] via-[#f1f6ff] to-[#dbeafe] p-3 mb-5">
        <GlassAccordion variant="tiles" collapsible defaultValue={['faq-0']} tempo="quick">
          {FAQ_DATA.map((faq, index) => (
            <GlassAccordionItem key={index} value={`faq-${index}`}>
              <GlassAccordionTrigger className="text-left text-[13px] font-extrabold text-[#1d1d1f]">
                {faq.question}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <p className="text-[12px] text-[#4b5563] leading-relaxed">
                  {renderSafeBoldText(faq.answer)}
                </p>
              </GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>
      </div>

      <GlassButton
        size="lg"
        material="tinted"
        onClick={onClose}
        className="w-full bg-[#1659b7] text-white font-extrabold"
      >
        Tutup
      </GlassButton>
    </ModalWrapper>
  );
};
