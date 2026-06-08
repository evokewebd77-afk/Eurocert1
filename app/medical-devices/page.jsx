import MedicalDevices from '@/MedicalDevices'
import { buildPageMetadata } from '@/app/seo/buildMetadata'

export const metadata = buildPageMetadata('/medical-devices')

export default function Page() {
  return <MedicalDevices />
}
