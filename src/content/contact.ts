/**
 * "What do you need?" options on the contact form.
 * Each option is sent verbatim to public/api/lead.php, which only accepts values listed in its
 * PIPELINES and TITLE_PREFIX tables (anything else is refused with a 422). Change both together:
 * scripts/check-lead-options.mjs fails the build if they drift apart.
 */
export const NEED_GROUPS: { label: string; options: string[] }[] = [
  {
    label: 'Products',
    options: ['Zed CRM (trial, pricing or support)', 'Msika (listing a stall)', 'Aphunzi (school management)'],
  },
  { label: 'Services', options: ['A website', 'Business email & domains', 'Custom software', 'IT management'] },
  { label: 'Other', options: ['Something else'] },
]

/** ?need= values that preselect an option (services opens on the first Services option). */
export const NEED_PRESETS: Record<string, string> = {
  zed: 'Zed CRM (trial, pricing or support)',
  msika: 'Msika (listing a stall)',
  schools: 'Aphunzi (school management)',
  services: 'A website',
}
