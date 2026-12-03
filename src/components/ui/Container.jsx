/*
 * The content column for every section. It is full width on phones, keeps a
 * small gutter on tablets and is centred up to the 1440px design width.
 */
export default function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16 ${className}`}>{children}</div>
}
