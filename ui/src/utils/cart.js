export function getOptionsKey(selectedOptions) {
  return selectedOptions
    .map((o) => o.id)
    .sort()
    .join(',')
}

export function getLineKey(line) {
  return `${line.menuId}:${getOptionsKey(line.selectedOptions)}`
}

export function calcUnitPrice(basePrice, selectedOptions) {
  return (
    basePrice +
    selectedOptions.reduce((sum, opt) => sum + opt.extraPrice, 0)
  )
}

export function calcLineTotal(unitPrice, quantity) {
  return unitPrice * quantity
}

export function formatLineLabel(menuName, selectedOptions) {
  if (selectedOptions.length === 0) return menuName
  const optionNames = selectedOptions.map((o) => o.name).join(', ')
  return `${menuName} (${optionNames})`
}

export function addCartLine(lines, newLine) {
  const key = getLineKey(newLine)
  const index = lines.findIndex((line) => getLineKey(line) === key)

  if (index === -1) {
    return [...lines, newLine]
  }

  return lines.map((line, i) => {
    if (i !== index) return line
    const quantity = line.quantity + 1
    const lineTotal = calcLineTotal(line.unitPrice, quantity)
    return { ...line, quantity, lineTotal }
  })
}

export function decreaseCartLine(lines, lineKey) {
  const index = lines.findIndex((line) => getLineKey(line) === lineKey)
  if (index === -1) return lines

  const line = lines[index]
  if (line.quantity <= 1) {
    return lines.filter((_, i) => i !== index)
  }

  return lines.map((item, i) => {
    if (i !== index) return item
    const quantity = item.quantity - 1
    return {
      ...item,
      quantity,
      lineTotal: calcLineTotal(item.unitPrice, quantity),
    }
  })
}

export function removeCartLine(lines, lineKey) {
  return lines.filter((line) => getLineKey(line) !== lineKey)
}

export function calcCartTotal(lines) {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0)
}
