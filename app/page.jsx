import HomePage from '../src/components/HomePage'
import { buildPageMetadata } from './seo/buildMetadata'

// eslint-disable-next-line react-refresh/only-export-components -- Next.js App Router `metadata` export
export const metadata = buildPageMetadata('/')

export default function Page() {
  return <HomePage />
}
