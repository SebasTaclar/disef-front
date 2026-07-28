import { computed, ref, onUnmounted, type Ref } from 'vue'

export interface TextFormatterOptions {
  textareaRef: Ref<HTMLTextAreaElement | null>
  text: Ref<string>
}

export function useTextFormatter(options: TextFormatterOptions) {
  const { textareaRef, text } = options

  const cursorTick = ref(0)

  function getSelection(): { start: number; end: number; selectedText: string } | null {
    const el = textareaRef.value
    if (!el) return null
    const start = el.selectionStart
    const end = el.selectionEnd
    const selectedText = text.value.substring(start, end)
    return { start, end, selectedText }
  }

  function replaceSelection(start: number, end: number, newText: string): void {
    const el = textareaRef.value
    if (!el) return

    const before = text.value.substring(0, start)
    const after = text.value.substring(end)
    text.value = before + newText + after

    requestAnimationFrame(() => {
      el.focus()
      const newCursorPos = start + newText.length
      el.setSelectionRange(newCursorPos, newCursorPos)
      cursorTick.value++
    })
  }

  function wrapSelection(openTag: string, closeTag: string): void {
    const sel = getSelection()
    if (!sel || sel.start === sel.end) return

    const wrapped = openTag + sel.selectedText + closeTag
    replaceSelection(sel.start, sel.end, wrapped)
  }

  function applyBold(): void {
    wrapSelection('<strong>', '</strong>')
  }

  function applyItalic(): void {
    wrapSelection('<em>', '</em>')
  }

  function applyUnderline(): void {
    wrapSelection('<u>', '</u>')
  }

  function removeFormatting(): void {
    const sel = getSelection()
    if (!sel || sel.start === sel.end) return

    let result = sel.selectedText
    result = result.replace(/<\/?strong>/g, '')
    result = result.replace(/<\/?em>/g, '')
    result = result.replace(/<\/?u>/g, '')

    if (result !== sel.selectedText) {
      replaceSelection(sel.start, sel.end, result)
    }
  }

  function isInsideTag(tag: string, pos: number): boolean {
    const openTag = `<${tag}>`
    const closeTag = `</${tag}>`
    const t = text.value

    let lastOpen = -1
    let searchFrom = 0
    while (true) {
      const idx = t.indexOf(openTag, searchFrom)
      if (idx === -1) break
      lastOpen = idx + openTag.length
      searchFrom = idx + openTag.length
    }

    if (lastOpen === -1 || pos < lastOpen) return false

    const closeIdx = t.indexOf(closeTag, lastOpen)
    if (closeIdx === -1) return true

    return pos <= closeIdx
  }

  const activeFormats = computed(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    cursorTick.value
    const el = textareaRef.value
    if (!el) return { bold: false, italic: false, underline: false }

    const pos = el.selectionStart
    return {
      bold: isInsideTag('strong', pos),
      italic: isInsideTag('em', pos),
      underline: isInsideTag('u', pos),
    }
  })

  function updateActiveFormats() {
    cursorTick.value++
  }

  function bindEvents() {
    const el = textareaRef.value
    if (!el) return
    el.addEventListener('click', updateActiveFormats)
    el.addEventListener('keyup', updateActiveFormats)
    el.addEventListener('select', updateActiveFormats)
  }

  function unbindEvents() {
    const el = textareaRef.value
    if (!el) return
    el.removeEventListener('click', updateActiveFormats)
    el.removeEventListener('keyup', updateActiveFormats)
    el.removeEventListener('select', updateActiveFormats)
  }

  return {
    applyBold,
    applyItalic,
    applyUnderline,
    removeFormatting,
    activeFormats,
    bindEvents,
    unbindEvents,
  }
}
