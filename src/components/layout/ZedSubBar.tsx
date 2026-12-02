import { ZedLogo } from '../brand/Logo'
import { ProductSubBar } from './ProductSubBar'
import { ZED_SUBNAV } from '../../content/nav'
import { ZED_CRM } from '../../content/site'

/** Sticky product bar under the main nav, on /products/zed-crm only. Brand `zed`. */
export function ZedSubBar() {
  return (
    <ProductSubBar
      brand="zed"
      home="/products/zed-crm"
      logo={<ZedLogo />}
      name={ZED_CRM.name}
      links={ZED_SUBNAV}
      cta={{ label: 'Start free trial', to: ZED_CRM.signupUrl }}
    />
  )
}
