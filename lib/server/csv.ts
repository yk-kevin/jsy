function escapeCell(value: unknown) {
  if (value === null || value === undefined) {
    return ''
  }

  const text = value instanceof Date ? value.toISOString() : String(value)

  if (/[",\r\n]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`
  }

  return text
}

export function createCsv(headers: string[], rows: Array<Array<unknown>>) {
  return [headers.map(escapeCell).join(','), ...rows.map((row) => row.map(escapeCell).join(','))].join('\r\n')
}
