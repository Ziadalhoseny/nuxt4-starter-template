/** A single feature card in the landing Features section. */
export interface LandingFeature {
  /** Stable key for list rendering. */
  id: string
  title: string
  description: string
  /** Iconify name rendered by <Icon>, e.g. "lucide:rocket". */
  icon: string
}
