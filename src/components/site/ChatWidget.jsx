import { useEffect, useRef, useState } from 'react'
import { submitLead } from '../../lib/leads.js'

// PixelXero assistant: a small rule-based helper that answers common
// questions from real site facts and can take a free-audit request
// right inside the chat. No API key, no invented claims.

const WHATSAPP = 'https://wa.me/923297536841'
const EMAIL = 'mubashir6332@gmail.com'

const CHIPS = [
  { label: 'Pricing', intent: 'pricing' },
  { label: 'Services', intent: 'services' },
  { label: 'How it works', intent: 'process' },
  { label: 'Industries', intent: 'industries' },
  { label: 'Get free audit', intent: 'audit' },
  { label: 'Talk to a human', intent: 'human' },
]

const ANSWERS = {
  pricing: {
    text: 'Simple pricing. A website starts at $599 one-time, fixed price in writing before we start. Domain and hosting are free for the first year, and you own the site.\n\nThe Growth Plan is $199 a month for local SEO, landing pages when you need them, care and a monthly report. The first month is free with a new website, and you can stop any month.',
    links: [{ label: 'See pricing', href: '/pricing' }],
  },
  services: {
    text: 'Here is what we do:\n\n• Website Design and Development\n• Local SEO Services\n• Landing Pages\n• E-commerce Development\n• Website Maintenance\n• Branding and Graphic Design\n• AI Automation\n• UI/UX Design\n\nMost local businesses start with the website, then add the Growth Plan when they want more calls from Google.',
    links: [{ label: 'All services', href: '/services' }],
  },
  process: {
    text: 'Four steps, and you stay on the job:\n\n1. Day 1 to 2: free check of your website and Google listing.\n2. Day 3: one fixed price in writing.\n3. Weeks 1 to 3: we design, write and build it. You approve every page.\n4. Week 4: go live.\n\nIt takes about 2 hours of your time in total.',
    links: [{ label: 'Get my free audit', href: '/contact#free-audit' }],
  },
  industries: {
    text: 'We build for local service businesses, including roofing, HVAC, plumbing, dentists, law firms, remodelers, construction, real estate, electricians, med spas and landscapers.\n\nEach trade gets its own pages, so Google can match you to what people search.',
    links: [{ label: 'See industries', href: '/industries' }],
  },
  human: {
    text: 'Of course. You can message us on WhatsApp or email, and a real person will reply. We usually answer within one business day.',
    links: [
      { label: 'WhatsApp us', href: WHATSAPP, external: true },
      { label: 'Email us', href: `mailto:${EMAIL}`, external: true },
    ],
  },
  seo: {
    text: 'Local SEO helps you show up on Google Maps and in local searches when people near you look for your trade. We set up your Google Business Profile, build a page for each service and town, and keep it updated.\n\nIt is part of the Growth Plan at $199 a month, first month free with a new website.',
    links: [{ label: 'Local SEO', href: '/services/local-seo' }],
  },
  ecommerce: {
    text: 'Yes, we build online stores too, with product pages, checkout and payment set up for you. Price depends on the size of the store, and you get it fixed in writing before we start.',
    links: [{ label: 'E-commerce Development', href: '/services/ecommerce-development' }],
  },
  maintenance: {
    text: 'Website Maintenance covers updates, backups, security checks and small edits, so your site stays fast and safe. It is also included in the Growth Plan.',
    links: [{ label: 'Website Maintenance', href: '/services/website-maintenance' }],
  },
  branding: {
    text: 'Yes, we do logos, colours and graphic design for local businesses, so your website, cards and social pages all match.',
    links: [{ label: 'Branding and Graphic Design', href: '/services/branding-graphic-design' }],
  },
  ai: {
    text: 'AI Automation means simple tools that save you time, like instant replies to new enquiries, booking reminders and follow-up messages, set up around how your business already works.',
    links: [{ label: 'AI Automation', href: '/services/ai-automation' }],
  },
  uiux: {
    text: 'UI/UX Design is our product design work: clean screens, clear flows and prototypes in Figma for apps and dashboards.',
    links: [{ label: 'UI/UX Design', href: '/services/ui-ux-design' }],
  },
  landing: {
    text: 'A landing page is one focused page for one offer or one town, built to turn visitors into calls. They are included in the Growth Plan when you need them.',
    links: [{ label: 'Landing Pages', href: '/services/landing-pages' }],
  },
  timeline: {
    text: 'About 4 weeks from start to live site. Day 1 to 2 is the free check, day 3 you get the fixed price, weeks 1 to 3 we build, and week 4 you go live.',
  },
  ownership: {
    text: 'You own it. The website, the domain and the content are in your name. Domain and hosting are free for the first year, then they renew at the normal cost.',
  },
  contract: {
    text: 'No long contracts. The website is one fixed price. The Growth Plan is monthly, and you can stop it any month. The work already done stays yours.',
  },
  work: {
    text: 'You can see real projects on our work page, and open them right now to judge for yourself.',
    links: [{ label: 'See our work', href: '/our-work' }],
  },
  hello: {
    text: 'Hi there. Ask me about pricing, services or how it works, or tap Get free audit and I will take your details here.',
  },
  thanks: {
    text: 'You are welcome. Anything else I can help with?',
  },
  fallback: {
    text: 'I want to give you the right answer, so let me get a human on it. You can leave your details for a free audit, or message us directly.',
    links: [
      { label: 'WhatsApp us', href: WHATSAPP, external: true },
      { label: 'Email us', href: `mailto:${EMAIL}`, external: true },
    ],
  },
}

const RULES = [
  ['pricing', /\b(price|pricing|cost|how much|charge|fee|599|199|quote|budget)\b/],
  ['contract', /\b(contract|cancel|stop|lock|commit)\b/],
  ['ownership', /\b(own|ownership|domain|hosting|mine)\b/],
  ['timeline', /\b(how long|timeline|weeks|days|fast|when|ready|live)\b/],
  ['process', /\b(how it works|process|steps|start|begin|get started)\b/],
  ['seo', /\b(seo|google|maps|rank|ranking|business profile|gbp|search)\b/],
  ['ecommerce', /\b(ecommerce|e-commerce|shop|store|sell online|shopify|woocommerce)\b/],
  ['maintenance', /\b(maintenance|care|backup|updates|security|maintain)\b/],
  ['branding', /\b(logo|branding|brand|graphic|design)\b/],
  ['ai', /\b(ai|automation|automate|chatbot|chat bot)\b/],
  ['uiux', /\b(ui|ux|app design|dashboard|figma|prototype)\b/],
  ['landing', /\b(landing)\b/],
  ['industries', /\b(industr|roof|hvac|plumb|dentist|law|remodel|construction|real estate|electric|med spa|landscap|trade|niche)\b/],
  ['work', /\b(work|portfolio|example|samples|projects|case)\b/],
  ['human', /\b(human|person|call|phone|whatsapp|email|contact|talk|number)\b/],
  ['services', /\b(service|offer|do you do|help with|website)\b/],
  ['thanks', /\b(thank|thanks|great|perfect|awesome)\b/],
  ['hello', /\b(hi|hello|hey|salam|assalam)\b/],
]

function answerFor(raw) {
  const text = raw.toLowerCase()
  if (/\b(audit|free check|review my|check my)\b/.test(text)) return 'audit'
  for (const [intent, pattern] of RULES) {
    if (pattern.test(text)) return intent
  }
  return 'fallback'
}

const GREETING = {
  from: 'bot',
  text: 'Hi, I am the PixelXero assistant. I can help with pricing, services and how it works, or take your details for a free website and SEO audit.',
}

// Custom chat mark: rounded speech bubble with a spark, used on the
// floating button and the panel header avatar.
function ChatMark({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 11.2c0 4.1-3.8 7.4-8.5 7.4-1.3 0-2.6-.25-3.7-.72L3.5 19.6l1.05-3.9C3.9 14.4 3.5 12.9 3.5 11.2 3.5 7.1 7.3 3.8 12 3.8s8.5 3.3 8.5 7.4Z"
        fill="currentColor"
      />
      <path
        d="M12 6.9l.95 2.35L15.3 10.2l-2.35.95L12 13.5l-.95-2.35L8.7 10.2l2.35-.95L12 6.9Z"
        fill="#2457ff"
      />
      <circle cx="16.6" cy="7.4" r="1.05" fill="#5cd3ff" />
    </svg>
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(false)
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', website: '', message: '' })
  const [formState, setFormState] = useState('idle') // idle | sending | done | error
  const scrollRef = useRef(null)
  const inputRef = useRef(null)
  const buttonRef = useRef(null)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, showForm, open])

  useEffect(() => {
    if (open) {
      setSeen(true)
      const t = setTimeout(() => inputRef.current?.focus(), 250)
      return () => clearTimeout(t)
    }
    return undefined
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const reply = (intent) => {
    setTyping(true)
    const t = setTimeout(() => {
      setTyping(false)
      if (intent === 'audit') {
        setMessages((m) => [
          ...m,
          { from: 'bot', text: 'Great. Leave your details below and we will check your website and Google listing, then reply within one business day. No cost and no obligation.' },
        ])
        setShowForm(true)
      } else {
        const a = ANSWERS[intent] || ANSWERS.fallback
        setMessages((m) => [...m, { from: 'bot', text: a.text, links: a.links }])
      }
    }, 750)
    timers.current.push(t)
  }

  const send = (rawText, intent) => {
    const text = (rawText || '').trim()
    if (!text || typing) return
    setMessages((m) => [...m, { from: 'user', text }])
    setInput('')
    reply(intent || answerFor(text))
  }

  const submitForm = async (e) => {
    e.preventDefault()
    if (formState === 'sending') return
    setFormState('sending')
    try {
      await submitLead({
        name: form.name.trim(),
        business: form.name.trim(),
        email: form.email.trim(),
        website: form.website.trim(),
        message: form.message.trim(),
        source: 'Website chatbot - free audit request',
      })
      setFormState('done')
      setShowForm(false)
      setMessages((m) => [
        ...m,
        {
          from: 'bot',
          text: `Thank you, ${form.name.trim().split(' ')[0]}. Your free audit request is in. We will reply to ${form.email.trim()} within one business day.`,
        },
      ])
    } catch {
      setFormState('error')
    }
  }

  const fieldClass =
    'w-full rounded-xl border border-[#dbe4f5] bg-white px-3.5 py-2.5 text-[14px] text-[#0b1430] placeholder:text-[#8a94ad] outline-none transition focus:border-[#2457ff] focus:ring-2 focus:ring-[#2457ff]/20'

  return (
    <div className="px-chat">
      <style>{`
        .px-chat{position:fixed;right:18px;bottom:18px;z-index:90;font-family:'Figtree',ui-sans-serif,system-ui,sans-serif}
        .px-chat-btn{position:relative;display:flex;align-items:center;gap:12px;height:64px;padding:0 22px 0 8px;border:1px solid rgba(255,255,255,.28);border-radius:999px;cursor:pointer;color:#fff;font-family:'Figtree',sans-serif;background:linear-gradient(120deg,#0b1a4a 0%,#2457ff 58%,#1d9bf0 115%);box-shadow:0 18px 42px rgba(11,26,74,.42),inset 0 1px 0 rgba(255,255,255,.35);overflow:hidden;transition:transform .3s cubic-bezier(.22,1,.36,1),box-shadow .3s ease}
        .px-chat-btn::before{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.28) 50%,transparent 70%);transform:translateX(-130%);pointer-events:none}
        .px-chat-btn:hover{transform:translateY(-3px);box-shadow:0 24px 52px rgba(11,26,74,.5),inset 0 1px 0 rgba(255,255,255,.4)}
        .px-chat-btn:hover::before{animation:px-chat-shine .85s ease}
        @keyframes px-chat-shine{from{transform:translateX(-130%)}to{transform:translateX(130%)}}
        .px-chat-btn:focus-visible{outline:3px solid rgba(92,211,255,.85);outline-offset:3px}
        .px-chat-orb{position:relative;display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;border-radius:50%;background:linear-gradient(145deg,rgba(255,255,255,.32),rgba(255,255,255,.1));border:1px solid rgba(255,255,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 8px 20px rgba(6,16,46,.35)}
        .px-chat-orb::after{content:'';position:absolute;inset:-5px;border-radius:50%;border:2px solid rgba(92,211,255,.55);animation:px-chat-pulse 2.6s ease-out infinite;pointer-events:none}
        @keyframes px-chat-pulse{0%{transform:scale(.82);opacity:.9}70%,100%{transform:scale(1.18);opacity:0}}
        .px-chat-label{display:flex;flex-direction:column;align-items:flex-start;line-height:1.15;text-align:left}
        .px-chat-label strong{font-size:15.5px;font-weight:700;letter-spacing:.01em;white-space:nowrap}
        .px-chat-label small{font-size:11.5px;font-weight:500;color:rgba(255,255,255,.78);white-space:nowrap}
        .px-chat-arrow{transition:transform .3s ease}
        .px-chat-btn:hover .px-chat-arrow{transform:translateX(3px)}
        .px-chat-dot{position:absolute;top:1px;right:1px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2.5px solid #fff;box-shadow:0 0 0 3px rgba(34,197,94,.3);z-index:1}
        .px-chat-avatar{position:relative;display:grid;place-items:center;width:46px;height:46px;flex-shrink:0;border-radius:50%;background:linear-gradient(145deg,#5cd3ff,#2457ff 65%,#173a9e);border:1.5px solid rgba(255,255,255,.5);box-shadow:0 10px 24px rgba(36,87,255,.45),inset 0 1px 0 rgba(255,255,255,.55)}
        .px-chat-avatar::after{content:'';position:absolute;inset:-4px;border-radius:50%;border:1.5px solid rgba(92,211,255,.45);animation:px-chat-pulse 2.6s ease-out infinite;pointer-events:none}
        .px-chat-panel{position:absolute;right:0;bottom:72px;width:384px;max-width:calc(100vw - 24px);height:min(600px,calc(100dvh - 110px));display:flex;flex-direction:column;overflow:hidden;border-radius:24px;background:#f6f8fc;box-shadow:0 30px 70px rgba(6,16,46,.35);border:1px solid rgba(11,20,48,.08);transform-origin:bottom right;animation:px-chat-in .32s cubic-bezier(.22,1.2,.36,1)}
        @keyframes px-chat-in{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}
        .px-chat-msg{animation:px-chat-msg .3s ease both}
        @keyframes px-chat-msg{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        .px-chat-typing span{display:inline-block;width:7px;height:7px;margin-right:4px;border-radius:50%;background:#2457ff;animation:px-chat-blink 1.1s infinite}
        .px-chat-typing span:nth-child(2){animation-delay:.18s}.px-chat-typing span:nth-child(3){animation-delay:.36s;margin-right:0}
        @keyframes px-chat-blink{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
        .px-chat-chip{transition:all .2s ease}.px-chat-chip:hover{background:#2457ff;color:#fff;border-color:#2457ff;transform:translateY(-1px)}
        @media (max-width:640px){.px-chat{right:12px;bottom:12px}.px-chat-btn{height:58px;width:58px;padding:5px;justify-content:center}.px-chat-orb{width:46px;height:46px}.px-chat-label,.px-chat-arrow{display:none}.px-chat-panel{position:fixed;right:12px;left:12px;bottom:76px;width:auto;max-width:none;height:min(620px,calc(100dvh - 96px))}}
        @media (prefers-reduced-motion:reduce){.px-chat-panel,.px-chat-msg,.px-chat-typing span,.px-chat-orb::after,.px-chat-avatar::after,.px-chat-btn:hover::before{animation:none}.px-chat-btn,.px-chat-chip,.px-chat-arrow{transition:none}}
      `}</style>

      {open && (
        <section className="px-chat-panel" role="dialog" aria-label="PixelXero chat assistant">
          <header className="flex items-center gap-3 bg-[linear-gradient(135deg,#12257a,#06102e)] px-5 py-4 text-white">
            <span className="px-chat-avatar" aria-hidden="true">
              <ChatMark size={24} />
              <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-[#0b1a4a] bg-[#22c55e]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] leading-tight font-semibold">PixelXero Assistant</span>
              <span className="flex items-center gap-1.5 text-[12.5px] text-white/75">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />
                Online, replies in seconds
              </span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize chat"
              className="grid h-9 w-9 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </button>
            <button
              type="button"
              onClick={() => { setOpen(false); buttonRef.current?.focus() }}
              aria-label="Close chat"
              className="grid h-9 w-9 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
            <div className="flex flex-col gap-2.5">
              {messages.map((m, i) => (
                <div key={i} className={`px-chat-msg flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[86%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed whitespace-pre-line ${
                      m.from === 'user'
                        ? 'rounded-br-md bg-[#2457ff] text-white shadow-[0_8px_20px_rgba(36,87,255,.28)]'
                        : 'rounded-bl-md bg-white text-[#26304d] shadow-[0_4px_16px_rgba(11,20,48,.07)]'
                    }`}
                  >
                    {m.text}
                    {m.links && (
                      <span className="mt-3 flex flex-wrap gap-2">
                        {m.links.map((l) => (
                          <a
                            key={l.label}
                            href={l.href}
                            {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="rounded-full bg-[#eef3ff] px-3.5 py-1.5 text-[13px] font-semibold text-[#2457ff] transition hover:bg-[#2457ff] hover:text-white"
                          >
                            {l.label}
                          </a>
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start" aria-label="Assistant is typing">
                  <div className="px-chat-typing rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-[0_4px_16px_rgba(11,20,48,.07)]">
                    <span /><span /><span />
                  </div>
                </div>
              )}

              {showForm && formState !== 'done' && (
                <form onSubmit={submitForm} className="px-chat-msg rounded-2xl rounded-bl-md bg-white p-4 shadow-[0_4px_16px_rgba(11,20,48,.07)]">
                  <p className="mb-3 text-[14px] font-semibold text-[#0b1430]">Free website and SEO audit</p>
                  <div className="flex flex-col gap-2.5">
                    <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" autoComplete="name" className={fieldClass} aria-label="Your name" />
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" autoComplete="email" className={fieldClass} aria-label="Email address" />
                    <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="Your website (if you have one)" autoComplete="url" className={fieldClass} aria-label="Your website" />
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="What do you need help with?" rows={3} className={`${fieldClass} resize-none`} aria-label="Your message" />
                    {formState === 'error' && (
                      <p className="text-[13px] leading-snug text-[#c81e1e]">
                        That did not send. Please try again, or email us at {EMAIL}.
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={formState === 'sending'}
                      className="h-11 rounded-xl bg-[#2457ff] text-[14.5px] font-semibold text-white transition hover:bg-[#173a9e] disabled:opacity-60"
                    >
                      {formState === 'sending' ? 'Sending...' : 'Send my free audit request'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="border-t border-[#e4eaf6] bg-white px-3.5 pt-3 pb-3.5">
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {CHIPS.map((chip) => (
                <button
                  key={chip.intent}
                  type="button"
                  onClick={() => send(chip.label, chip.intent)}
                  className="px-chat-chip rounded-full border border-[#c9d8fb] bg-[#f4f7ff] px-3 py-1.5 text-[12.5px] font-semibold text-[#2457ff]"
                >
                  {chip.label}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); send(input) }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                aria-label="Type your question"
                className="h-11 min-w-0 flex-1 rounded-full border border-[#dbe4f5] bg-[#f6f8fc] px-4 text-[14.5px] text-[#0b1430] placeholder:text-[#8a94ad] outline-none transition focus:border-[#2457ff] focus:bg-white focus:ring-2 focus:ring-[#2457ff]/20"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2457ff] text-white shadow-[0_8px_20px_rgba(36,87,255,.35)] transition hover:bg-[#173a9e] disabled:opacity-50"
                disabled={!input.trim() || typing}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12L20 4l-4.5 16-3-6.5L4 12Z" fill="currentColor" /><path d="M12.5 13.5L20 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
            </form>
          </div>
        </section>
      )}

      <button
        ref={buttonRef}
        type="button"
        className="px-chat-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Open chat, ask PixelXero a question'}
      >
        <span className="px-chat-orb" aria-hidden="true">
          {open ? (
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
          ) : (
            <ChatMark size={25} />
          )}
          {!seen && !open && <span className="px-chat-dot" />}
        </span>
        <span className="px-chat-label">
          <strong>{open ? 'Close chat' : 'Ask us anything'}</strong>
          <small>{open ? 'Tap to minimise' : 'We reply in seconds'}</small>
        </span>
        {!open && (
          <svg className="px-chat-arrow" width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        )}
      </button>
    </div>
  )
}
