import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export function usePDFExport() {
  const exportPDF = (blueprint, idea) => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })
    const W = doc.internal.pageSize.getWidth()
    let y = 40

    const addHeading = (text, size = 16) => {
      doc.setFontSize(size)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(30, 90, 200)
      doc.text(text, 40, y)
      y += size + 8
    }

    const addBody = (text, indent = 40) => {
      doc.setFontSize(10)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(50, 50, 50)
      const lines = doc.splitTextToSize(text || '', W - indent - 40)
      doc.text(lines, indent, y)
      y += lines.length * 14 + 6
    }

    const checkPage = (needed = 60) => {
      if (y + needed > doc.internal.pageSize.getHeight() - 40) {
        doc.addPage()
        y = 40
      }
    }

    // Cover
    doc.setFillColor(20, 30, 60)
    doc.rect(0, 0, W, 120, 'F')
    doc.setFontSize(24)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(255, 255, 255)
    doc.text('Startup Blueprint Generator AI', 40, 55)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    doc.text(blueprint.overview?.name || idea, 40, 80)
    doc.setFontSize(9)
    doc.setTextColor(160, 180, 255)
    doc.text('Powered by IBM Granite — watsonx.ai', 40, 105)
    y = 140

    // Overview
    const ov = blueprint.overview
    if (ov) {
      addHeading('1. Startup Overview')
      addBody(`Name: ${ov.name}`)
      addBody(`Tagline: ${ov.tagline}`)
      addBody(`Pitch: ${ov.pitch}`)
      addBody(`Problem: ${ov.problem}`)
      addBody(`Solution: ${ov.solution}`)
      addBody(`Target Users: ${ov.target_users}`)
      addBody(`Unique Value Prop: ${ov.uvp}`)
    }

    // Market
    checkPage()
    const mk = blueprint.market
    if (mk) {
      addHeading('2. Market Analysis')
      addBody(`TAM: ${mk.tam}  |  SAM: ${mk.sam}  |  SOM: ${mk.som}`)
      if (mk.trends) addBody('Trends:\n' + mk.trends.join('\n'))
      addBody(`Growth Opportunities: ${mk.growth_opportunities}`)
    }

    // Revenue
    checkPage()
    const rv = blueprint.revenue
    if (rv) {
      addHeading('3. Business Model & Revenue')
      if (rv.models) addBody('Revenue Streams:\n' + rv.models.join('\n'))
      if (rv.costs) addBody('Cost Structure:\n' + rv.costs.join('\n'))
      if (rv.channels) addBody('Channels: ' + rv.channels.join(', '))
    }

    // Funding
    checkPage()
    const fn = blueprint.funding
    if (fn) {
      addHeading('4. Funding Options')
      fn.options?.forEach((opt) => {
        checkPage(40)
        addBody(`[${opt.type}] ${opt.name} — ${opt.amount || ''}: ${opt.description}`, 50)
      })
    }

    // Competitors
    checkPage()
    const cp = blueprint.competitors
    if (cp) {
      addHeading('5. Competitor Analysis')
      addBody(cp.overview)
      cp.competitors?.forEach((c) => {
        checkPage(40)
        addBody(`• ${c.name} (${c.threat} threat): ${c.description}`, 50)
        if (c.weakness) addBody(`  Your edge: ${c.weakness}`, 60)
      })
      addBody(`Competitive Advantage: ${cp.advantage}`)
    }

    // Tech Stack
    checkPage()
    const ts = blueprint.techstack
    if (ts) {
      addHeading('6. Tech Stack')
      const rows = []
      ;['frontend', 'backend', 'database', 'ai', 'deployment', 'ibm'].forEach((k) => {
        if (ts[k]) rows.push([k.toUpperCase(), ts[k].join(', ')])
      })
      autoTable(doc, { startY: y, head: [['Layer', 'Technologies']], body: rows, theme: 'striped', headStyles: { fillColor: [30, 90, 200] }, margin: { left: 40, right: 40 } })
      y = doc.lastAutoTable.finalY + 16
      if (ts.rationale) addBody(`Rationale: ${ts.rationale}`)
    }

    // MVP
    checkPage()
    const mv = blueprint.mvp
    if (mv) {
      addHeading('7. MVP Roadmap')
      mv.weeks?.forEach((w, i) => {
        checkPage(40)
        addBody(`Week ${i + 1} — ${w.theme}: ${w.tasks?.join(', ')}`, 50)
      })
    }

    // Pitch Deck
    checkPage()
    const pd = blueprint.pitch_deck
    if (pd) {
      addHeading('8. Pitch Deck')
      ;['problem', 'solution', 'market', 'business_model', 'revenue', 'vision'].forEach((k) => {
        checkPage(30)
        addBody(`${k.replace(/_/g, ' ').toUpperCase()}: ${pd[k]}`)
      })
    }

    doc.save('Startup_Blueprint.pdf')
  }

  return { exportPDF }
}
