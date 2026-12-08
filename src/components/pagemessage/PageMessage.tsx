// "Loading..." and other short messages in the middle of a page
import type { ReactNode } from 'react'

function PageMessage({ children }: { children: ReactNode }) {
  return <p className="py-10 text-center text-sm text-muted md:text-base">{children}</p>
}

export default PageMessage
