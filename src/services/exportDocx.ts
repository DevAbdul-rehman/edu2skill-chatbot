import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
} from 'docx';

export async function exportQuizToDocx(markdownText: string, topicName: string): Promise<void> {
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const bodyElements: (Paragraph | Table)[] = [];
  const lines = markdownText.split('\n');

  let inCodeBlock = false;
  let codeBuffer: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Toggle Code Block Parsing
    if (trimmed.startsWith('```')) {
      if (inCodeBlock) {
        // Close and render code callout box
        bodyElements.push(createCodeCalloutTable(codeBuffer.join('\n')));
        codeBuffer = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    if (!trimmed) {
      bodyElements.push(new Paragraph({ spacing: { after: 100 } }));
      continue;
    }

    // Horizontal Rule Divider
    if (trimmed === '---' || trimmed === '***') {
      bodyElements.push(
        new Paragraph({
          border: {
            bottom: {
              color: 'CBD5E1',
              space: 6,
              style: BorderStyle.SINGLE,
              size: 6,
            },
          },
          spacing: { before: 120, after: 120 },
        })
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith('# ')) {
      bodyElements.push(
        new Paragraph({
          text: trimmed.replace(/^#\s+/, ''),
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 120 },
        })
      );
    } else if (trimmed.startsWith('## ')) {
      bodyElements.push(
        new Paragraph({
          text: trimmed.replace(/^##\s+/, ''),
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        })
      );
    } else if (trimmed.startsWith('### ')) {
      bodyElements.push(
        new Paragraph({
          text: trimmed.replace(/^###\s+/, ''),
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 160, after: 80 },
        })
      );
    } 
    // Detect Chat Role Headers (e.g., "1. Edu2Skill Assistant", "User", "Query #1")
    else if (/^(\d+\.\s+)?(Edu2Skill Assistant|Assistant|User|Query\s+#\d+)/i.test(trimmed)) {
      const isUser = /user/i.test(trimmed);
      bodyElements.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmed.toUpperCase(),
              bold: true,
              size: 19,
              color: isUser ? '0284C7' : '0F766E',
              font: 'Segoe UI',
            }),
          ],
          spacing: { before: 160, after: 60 },
        })
      );
    } 
    // Bullet Lists
    else if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      const content = trimmed.replace(/^(\*|-)\s+/, '');
      bodyElements.push(
        new Paragraph({
          children: parseInlineFormatting(content),
          bullet: { level: 0 },
          spacing: { after: 80 },
        })
      );
    } 
    // Standard Paragraph
    else {
      bodyElements.push(
        new Paragraph({
          children: parseInlineFormatting(trimmed),
          spacing: { after: 120 },
        })
      );
    }
  }

  // Handle unclosed code block safely
  if (inCodeBlock && codeBuffer.length > 0) {
    bodyElements.push(createCodeCalloutTable(codeBuffer.join('\n')));
  }

  // Document Construction
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1152, // 0.8 in
              bottom: 1152,
              left: 1152,
              right: 1152,
            },
          },
        },
        children: [
          // Styled Header Banner
          createHeaderBanner(),

          // Metadata Callout Table
          createMetadataTable(topicName, currentDate),

          // Document Content
          ...bodyElements,
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `Edu2Skill_Report_${topicName.replace(/[^a-z0-9]/gi, '_')}.docx`;
  anchor.click();
  URL.revokeObjectURL(url);
}

/**
 * Creates a styled full-width teal banner at the top of the document.
 */
function createHeaderBanner(): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: '0F766E' },
            margins: { top: 200, bottom: 200, left: 240, right: 240 },
            borders: {
              top: { style: BorderStyle.NONE, size: 0, color: 'auto' },
              bottom: { style: BorderStyle.NONE, size: 0, color: 'auto' },
              left: { style: BorderStyle.NONE, size: 0, color: 'auto' },
              right: { style: BorderStyle.NONE, size: 0, color: 'auto' },
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                children: [
                  new TextRun({
                    text: 'Edu2Skill — AI Tech Training Platform',
                    bold: true,
                    size: 32,
                    color: 'FFFFFF',
                    font: 'Segoe UI',
                  }),
                ],
                spacing: { after: 60 },
              }),
              new Paragraph({
                alignment: AlignmentType.LEFT,
                children: [
                  new TextRun({
                    text: 'Interactive Assessment & Knowledge Evaluation Report',
                    size: 20,
                    color: 'CCFBF1',
                    font: 'Segoe UI',
                  }),
                ],
                spacing: { after: 0 },
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

/**
 * Creates a two-column metadata card for track details and export timestamp.
 */
function createMetadataTable(topicName: string, currentDate: string): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: 'F8FAFC' },
            margins: { top: 100, bottom: 100, left: 140, right: 140 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' },
              bottom: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' },
              left: { style: BorderStyle.SINGLE, size: 18, color: '0F766E' },
              right: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' },
            },
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: 'Topic Track: ', bold: true, size: 19, color: '0F172A', font: 'Segoe UI' }),
                  new TextRun({ text: topicName, size: 19, color: '0F766E', font: 'Segoe UI' }),
                ],
                spacing: { after: 0 },
              }),
            ],
          }),
          new TableCell({
            shading: { fill: 'F8FAFC' },
            margins: { top: 100, bottom: 100, left: 140, right: 140 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' },
              bottom: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' },
              left: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' },
              right: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' },
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({ text: 'Generated: ', bold: true, size: 19, color: '0F172A', font: 'Segoe UI' }),
                  new TextRun({ text: currentDate, size: 19, color: '64748B', font: 'Segoe UI' }),
                ],
                spacing: { after: 0 },
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

/**
 * Formats code blocks inside a shaded box with Consolas font and a blue left accent border.
 */
function createCodeCalloutTable(codeText: string): Table {
  const codeParagraphs = codeText.split('\n').map(
    (line) =>
      new Paragraph({
        children: [
          new TextRun({
            text: line || ' ',
            font: 'Consolas',
            size: 19, // 9.5 pt
            color: '0F172A',
          }),
        ],
        spacing: { before: 0, after: 20 },
      })
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: 'F1F5F9' },
            margins: { top: 140, bottom: 140, left: 180, right: 180 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' },
              bottom: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' },
              left: { style: BorderStyle.SINGLE, size: 24, color: '0284C7' },
              right: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' },
            },
            children: codeParagraphs,
          }),
        ],
      }),
    ],
  });
}

/**
 * Parses inline Markdown formatting (**bold**, *italic*, and `code`).
 */
function parseInlineFormatting(text: string): TextRun[] {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);

  return parts.filter(Boolean).map((part) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return new TextRun({
        text: part.slice(2, -2),
        bold: true,
        font: 'Segoe UI',
        color: '0F172A',
      });
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return new TextRun({
        text: part.slice(1, -1),
        italics: true,
        font: 'Segoe UI',
        color: '334155',
      });
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return new TextRun({
        text: part.slice(1, -1),
        font: 'Consolas',
        size: 19,
        color: '0284C7',
      });
    }
    return new TextRun({
      text: part,
      font: 'Segoe UI',
      size: 21,
      color: '334155',
    });
  });
}