import WaterAuditPage from '@/WaterAuditPage'
import { buildPageMetadata } from '@/app/seo/buildMetadata'

// eslint-disable-next-line react-refresh/only-export-components -- Next.js App Router `metadata` export
export const metadata = buildPageMetadata('/water-audit')

export default function Page() {
  return <WaterAuditPage />
}
