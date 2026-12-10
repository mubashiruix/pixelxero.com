// Animated thank-you message shown after a lead form is sent successfully.
export default function SubmitSuccess() {
  return (
    <div role="status" aria-live="polite" className="px-submit flex flex-col items-center justify-center gap-4 py-10 text-center">
      <style>{`
        .px-submit-ring { animation: px-submit-pop 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        .px-submit-ring::after { content: ''; position: absolute; inset: -10px; border-radius: 9999px; border: 2px solid #2457ff; opacity: 0; animation: px-submit-ping 1.6s ease-out 0.4s 2; }
        .px-submit-check { stroke-dasharray: 40; stroke-dashoffset: 40; animation: px-submit-draw 0.5s ease-out 0.35s forwards; }
        .px-submit-text { animation: px-submit-rise 0.6s ease-out 0.5s both; }
        .px-submit-sub { animation: px-submit-rise 0.6s ease-out 0.65s both; }
        @keyframes px-submit-pop { from { transform: scale(0.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes px-submit-draw { to { stroke-dashoffset: 0; } }
        @keyframes px-submit-rise { from { transform: translateY(12px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes px-submit-ping { from { transform: scale(0.9); opacity: 0.6; } to { transform: scale(1.5); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .px-submit-ring, .px-submit-text, .px-submit-sub, .px-submit-check { animation: none; }
          .px-submit-check { stroke-dashoffset: 0; }
          .px-submit-ring::after { display: none; }
        }
      `}</style>
      <div className="px-submit-ring relative flex size-[84px] items-center justify-center rounded-full bg-[#e4f7ec]">
        <svg viewBox="0 0 48 48" className="size-[44px]" aria-hidden="true">
          <path className="px-submit-check" d="M12 25 L20 33 L36 16" fill="none" stroke="#0e7a43" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" pathLength="40" />
        </svg>
      </div>
      <p className="px-submit-text text-[26px] font-semibold text-[#0b1430] sm:text-[30px]">Thank you!</p>
      <p className="px-submit-sub max-w-[380px] text-[16px] leading-[24px] text-[#5a6378]">
        We got your request. We will reply within 1 business day.
      </p>
    </div>
  )
}
