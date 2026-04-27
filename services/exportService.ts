
import * as docx from 'docx';
import * as XLSX from 'xlsx';
import saveAs from 'file-saver';
import { IntelligenceReport, DrugInfo } from '../types';

export class ExportService {
  /**
   * Generates and downloads an Excel spreadsheet of the drug report.
   */
  static exportToExcel(report: IntelligenceReport) {
    const flattenData = report.drugs.map(drug => ({
      'Generic Name': drug.genericName,
      'Brand Names': drug.brandNames.join(', '),
      'Drug Class / Modality': drug.category,
      'Stage of Use': drug.stageOfUse,
      'Mechanism of Action': drug.mechanismOfAction,
      'Primary Indications': drug.indications.join('; '),
      'Off-Label Uses': drug.offLabelUses.join('; '),
      'Molecular Type': drug.chemicalInfo.molecularType,
      'Route of Administration': drug.chemicalInfo.routeOfAdministration,
      'Patent Status': drug.patentInfo?.status || 'N/A',
      'Patent Issue Date': drug.patentInfo?.issueDate || 'N/A',
      'Patent Expiry': drug.patentInfo?.expiryDate || 'N/A',
      'Patent Number': drug.patentInfo?.patentNumber || 'N/A',
      'Molecular Weight': drug.pharmacokinetics?.molecularWeight || 'N/A',
      'Solubility': drug.pharmacokinetics?.solubility || 'N/A',
      'Bioavailability': drug.pharmacokinetics?.bioavailability || 'N/A',
      'Half-Life': drug.pharmacokinetics?.halfLife || 'N/A',
      'Metabolic Routes': drug.pharmacokinetics?.metabolicRoutes || 'N/A',
      'CYP Interactions': drug.pharmacokinetics?.cypInteractions || 'N/A',
      'Regulatory Status': drug.regulatoryStatus,
      'Clinical Trials Count': drug.clinicalTrials.length,
      'Benefits': drug.benefits.map(b => b.description).join('; '),
      'Risks': drug.risks.map(r => r.description).join('; '),
      'Summary': drug.summary,
      'Sources': drug.sourceUrls.join(', '),
      'Latest News': drug.latestNews ? drug.latestNews.map(n => `[${n.date}] ${n.headline}`).join(' | ') : 'No recent news'
    }));

    const worksheet = XLSX.utils.json_to_sheet(flattenData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Drug Intelligence");

    // Generate buffer
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    saveAs(data, `Pharmix_Report_${report.condition.replace(/\s+/g, '_')}.xlsx`);
  }

  /**
   * Generates and downloads a Word document of the drug report.
   */
  static async exportToWord(report: IntelligenceReport) {
    const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, AlignmentType } = docx;

    const sections = report.drugs.map(drug => {
      const drugContent = [
        new Paragraph({
          text: drug.genericName,
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 },
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Brand Names: ", bold: true }),
            new TextRun(drug.brandNames.join(', ')),
          ],
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Drug Class / Modality: ", bold: true }),
            new TextRun(drug.category),
          ],
          spacing: { after: 200 },
        }),
        new Paragraph({
          text: "Mechanism of Action",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: drug.mechanismOfAction,
          spacing: { after: 200 },
        }),
        new Paragraph({
          text: "Indications",
          heading: HeadingLevel.HEADING_2,
        }),
        ...drug.indications.map(ind => new Paragraph({ text: `• ${ind}`, bullet: { level: 0 } })),
        new Paragraph({ text: "", spacing: { after: 200 } }),
        new Paragraph({
          children: [
            new TextRun({ text: "Regulatory Status: ", bold: true }),
            new TextRun(drug.regulatoryStatus),
          ],
        }),
        ...(drug.patentInfo ? [
          new Paragraph({
            children: [
              new TextRun({ text: "Patent Status: ", bold: true }),
              new TextRun(`${drug.patentInfo.status}${drug.patentInfo.expiryDate ? ` (Expires: ${drug.patentInfo.expiryDate})` : ''}`),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Patent Issue Date: ", bold: true }),
              new TextRun(drug.patentInfo.issueDate || "N/A"),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Patent Number: ", bold: true }),
              new TextRun(drug.patentInfo.patentNumber || "N/A"),
            ],
          })
        ] : []),
        ...(drug.fdaAccessLink ? [
          new Paragraph({
            children: [
              new TextRun({ text: "FDA Access Link: ", bold: true }),
              new TextRun(drug.fdaAccessLink),
            ],
            spacing: { after: 200 },
          })
        ] : [new Paragraph({ text: "", spacing: { after: 200 } })]),
      ];

      if (drug.pharmacokinetics) {
        drugContent.push(new Paragraph({
          text: "Pharmacokinetics",
          heading: HeadingLevel.HEADING_2,
        }));
        drugContent.push(new Paragraph({ text: `Molecular Weight: ${drug.pharmacokinetics.molecularWeight}` }));
        drugContent.push(new Paragraph({ text: `Solubility: ${drug.pharmacokinetics.solubility}` }));
        drugContent.push(new Paragraph({ text: `Bioavailability: ${drug.pharmacokinetics.bioavailability}` }));
        drugContent.push(new Paragraph({ text: `Half-Life: ${drug.pharmacokinetics.halfLife}` }));
        drugContent.push(new Paragraph({ text: `Metabolic Routes: ${drug.pharmacokinetics.metabolicRoutes}` }));
        drugContent.push(new Paragraph({ text: `CYP Interactions: ${drug.pharmacokinetics.cypInteractions}` }));
        drugContent.push(new Paragraph({ text: "", spacing: { after: 200 } }));
      }

      drugContent.push(new Paragraph({
        text: "Clinical Trial Summary",
        heading: HeadingLevel.HEADING_2,
      }));

      // Add Trials Table
      const trialRows = [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ text: "Trial Title", bold: true })] }),
            new TableCell({ children: [new Paragraph({ text: "NCT Number", bold: true })] }),
            new TableCell({ children: [new Paragraph({ text: "Phase", bold: true })] }),
            new TableCell({ children: [new Paragraph({ text: "Outcomes", bold: true })] }),
          ],
        }),
        ...drug.clinicalTrials.map(trial => new TableRow({
          children: [
            new TableCell({ children: [new Paragraph(trial.trialTitle)] }),
            new TableCell({ children: [new Paragraph(trial.nctNumber || "N/A")] }),
            new TableCell({ children: [new Paragraph(trial.phase)] }),
            new TableCell({ children: [new Paragraph(trial.keyOutcomes)] }),
          ],
        })),
      ];

      drugContent.push(new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: trialRows,
      }));

      if (drug.latestNews && drug.latestNews.length > 0) {
        drugContent.push(new Paragraph({ text: "", spacing: { after: 200 } }));
        drugContent.push(new Paragraph({
          text: "Latest News & Developments",
          heading: HeadingLevel.HEADING_2,
        }));
        drug.latestNews.forEach(news => {
          drugContent.push(new Paragraph({
            children: [
              new TextRun({ text: `[${news.date}] `, bold: true }),
              new TextRun({ text: news.headline, italics: true }),
              ...(news.sourceName ? [new TextRun({ text: ` (Source: ${news.sourceName})`, italics: true, color: "666666" })] : []),
            ],
          }));
          drugContent.push(new Paragraph({
            text: news.summary,
            spacing: { after: 200 },
          }));
        });
      }

      drugContent.push(new Paragraph({ text: "", spacing: { after: 400 } }));
      
      return drugContent;
    }).flat();

    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: "Pharmix Clinical Intelligence Report",
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
          }),
          new Paragraph({
            text: `Subject: ${report.condition.toUpperCase()}`,
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 1000 },
          }),
          new Paragraph({
            text: "This report synthesizes real-time clinical trial data and molecular profiles grounded in current medical literature.",
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),
          ...sections,
          new Paragraph({
            text: "Disclaimer: This document is for research and educational purposes only. It does not constitute medical advice.",
            spacing: { before: 1000 },
            italics: true,
          })
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `Pharmix_Report_${report.condition.replace(/\s+/g, '_')}.docx`);
  }
}
