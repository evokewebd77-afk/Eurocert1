import ElectricalElectronicProducts from '@/ElectricalElectronicProducts'
import { buildPageMetadata } from '@/app/seo/buildMetadata'

export const metadata = buildPageMetadata('/electrical-electronic-products')

export default function Page() {
  return <ElectricalElectronicProducts />
}
