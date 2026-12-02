import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

/*
 * Accordion list where one item is open at a time.
 * items: [{ question, answer }]
 */
export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <div key={item.question} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
            <button
              className="accordion__trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span>{item.question}</span>
              <ChevronDown className="accordion__icon" size={20} />
            </button>
            <div className="accordion__panel" hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
