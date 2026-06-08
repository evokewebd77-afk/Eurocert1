import ElectricalSafetyAuditNew from '@/ElectricalSafetyAuditNew'
import { buildPageMetadata } from '@/app/seo/buildMetadata'

// eslint-disable-next-line react-refresh/only-export-components -- Next.js App Router `metadata` export
export const metadata = buildPageMetadata('/electrical-safety-audit')

export default function Page() {
  return <ElectricalSafetyAuditNew />
}
