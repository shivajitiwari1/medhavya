'use client'

/**
 * Renders a single application/ld+json script tag with safe serialization.
 *
 * The JSON string is escaped for script boundaries so a value containing
 * `</script>` cannot break out of the script context (XSS). React's
 * dangerouslySetInnerHTML does not escape the sequence, so we replace it
 * before injecting.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  let html: string
  try {
    html = JSON.stringify(data)
  } catch {
    return null
  }

  // Escape script-close sequences so injected data cannot terminate the tag.
  const safeHtml = html.replace(/<\/script>/gi, '<\\/script>')

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  )
}

/**
 * Renders multiple application/ld+json script tags from an array of objects.
 */
export function JsonLdList({ data }: { data: Record<string, unknown>[] }) {
  return (
    <>
      {data.map((item, index) => (
        <JsonLd key={index} data={item} />
      ))}
    </>
  )
}

export default JsonLd
