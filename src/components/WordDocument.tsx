import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { content } from '../data/content'

export function WordDocument({ section }: { section: 'education' | 'resume' }) {
  const doc = content[section]
  const title = content.sections[section].title
  const download = 'pdfPath' in doc && (
    <a href={import.meta.env.BASE_URL + doc.pdfPath} download>Download resume (PDF)</a>
  )
  const pageRef = useRef<HTMLElement>(null)
  const [font, setFont] = useState('Times New Roman')
  const [size, setSize] = useState(12)
  const [bold, setBold] = useState(false)
  const [italic, setItalic] = useState(false)
  const [underline, setUnderline] = useState(false)
  const [alignment, setAlignment] = useState<CSSProperties['textAlign']>('left')
  const [zoom, setZoom] = useState(100)
  const [ruler, setRuler] = useState(true)

  function resetView() {
    setFont('Times New Roman'); setSize(12); setBold(false); setItalic(false)
    setUnderline(false); setAlignment('left'); setZoom(100); setRuler(true)
  }

  function selectDocument() {
    const page = pageRef.current
    if (!page) return
    const range = document.createRange()
    range.selectNodeContents(page)
    window.getSelection()?.removeAllRanges()
    window.getSelection()?.addRange(range)
  }

  return (
    <div className="word95">
      <nav className="word95-menu" aria-label="Word menus">
        <details name="word-menu"><summary><u>F</u>ile</summary><div className="word95-dropdown">{download}<button type="button" onClick={resetView}>Reset document view</button></div></details>
        <details name="word-menu"><summary><u>E</u>dit</summary><div className="word95-dropdown"><button type="button" onClick={selectDocument}>Select all text</button></div></details>
        <details name="word-menu"><summary><u>V</u>iew</summary><div className="word95-dropdown"><label><input type="checkbox" checked={ruler} onChange={(event) => setRuler(event.target.checked)} /> Ruler</label></div></details>
        <details name="word-menu"><summary>F<u>o</u>rmat</summary><div className="word95-dropdown"><button type="button" onClick={() => { setBold(false); setItalic(false); setUnderline(false) }}>Clear text formatting</button></div></details>
        <details name="word-menu"><summary><u>H</u>elp</summary><div className="word95-dropdown"><p>{title} document for Parth 95. Formatting controls change this view.</p></div></details>
      </nav>
      <div className="word95-standard-bar" role="toolbar" aria-label="Document view">
        <button type="button" className="word95-tool" onClick={resetView} title="Reset view" aria-label="Reset document view"><img src={`${import.meta.env.BASE_URL}icons/win95/document-0.png`} alt="" /></button>
        <span className="word95-document-name">{doc.documentName}</span>
        {download}
        <label className="word95-zoom">Zoom <select value={zoom} onChange={(event) => setZoom(Number(event.target.value))} aria-label="Text zoom">{[75, 100, 125, 150].map((value) => <option key={value} value={value}>{value}%</option>)}</select></label>
      </div>
      <div className="word95-format-bar" role="toolbar" aria-label="Document formatting">
        <select value={font} onChange={(event) => setFont(event.target.value)} aria-label="Font family">{['Times New Roman', 'Arial', 'Courier New'].map((value) => <option key={value}>{value}</option>)}</select>
        <select value={size} onChange={(event) => setSize(Number(event.target.value))} aria-label="Font size">{[8, 10, 12, 14, 18, 24].map((value) => <option key={value}>{value}</option>)}</select>
        <div className="word95-tool-group">
          <button type="button" className="word95-tool" aria-label="Bold" aria-pressed={bold} onClick={() => setBold(!bold)}><b>B</b></button>
          <button type="button" className="word95-tool" aria-label="Italic" aria-pressed={italic} onClick={() => setItalic(!italic)}><i>I</i></button>
          <button type="button" className="word95-tool" aria-label="Underline" aria-pressed={underline} onClick={() => setUnderline(!underline)}><u>U</u></button>
        </div>
        <div className="word95-tool-group">
          {(['left', 'center', 'right', 'justify'] as const).map((value) => <button type="button" className="word95-tool" key={value} aria-label={`Align ${value}`} aria-pressed={alignment === value} onClick={() => setAlignment(value)}><span className={`alignment-glyph align-${value}`} aria-hidden="true"><span /><span /><span /><span /></span></button>)}
        </div>
      </div>
      <div className="word95-workspace">
        <div className={`word95-canvas${ruler ? '' : ' without-rulers'}`}>
          {ruler && <><div className="word95-ruler-corner" aria-hidden="true">L</div><div className="word95-horizontal-ruler" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map((value) => <span key={value}>{value}</span>)}</div><div className="word95-vertical-ruler" aria-hidden="true" /></>}
          <div className="word95-page-area">
            <article ref={pageRef} className="word95-paper" aria-label={title + ' document'} style={{ fontFamily: font, fontSize: `${size * zoom / 100}pt`, fontWeight: bold ? 'bold' : 'normal', fontStyle: italic ? 'italic' : 'normal', textDecoration: underline ? 'underline' : 'none', textAlign: alignment }}>
              <h1>{doc.heading}</h1>
              {doc.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {'blocks' in doc ? doc.blocks.map((block, index) => (
                <section key={index}>
                  {block.heading && <h2>{block.heading}</h2>}
                  {block.title && <h3>{block.title}</h3>}
                  {block.subtitle && <p>{block.subtitle}</p>}
                  <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </section>
              )) : doc.entries.map((entry, index) => <section key={index}><h2>{entry.school}</h2><p>{entry.qualification} · {entry.dates}</p>{entry.details.map((paragraph, detailIndex) => <p key={detailIndex}>{paragraph}</p>)}</section>)}
            </article>
          </div>
        </div>
      </div>
      <div className="word95-status"><span>Page 1</span><span>{doc.documentName}</span><span>{size} pt</span><span>{zoom}%</span></div>
    </div>
  )
}
