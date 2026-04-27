
import { GoogleGenAI, Type } from "@google/genai";
import { IntelligenceReport, GroundingSource } from "../types";
import { jsonrepair } from "jsonrepair";

export class GeminiService {
  /**
   * Generates a comprehensive drug intelligence report for a specific condition.
   * Uses gemini-3-flash-preview for speed and Google Search grounding for up-to-date data.
   */
  static async generateIntelligenceReport(condition: string): Promise<IntelligenceReport> {
    // Always use new GoogleGenAI({apiKey: process.env.API_KEY});
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // We use gemini-3-flash-preview for the primary retrieval and structuring
    // because it supports search grounding and complex JSON well.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Perform a comprehensive clinical intelligence analysis for the medical condition: "${condition}". 
      
      RETRIEVAL GUIDELINES:
      1. CRITICAL REQUIREMENT: You MUST return a comprehensive list of EXACTLY 5 clinically significant drugs (or drug classes) used for this condition. Do NOT return more or fewer than 5 drugs. Since the count is limited, ensure each drug profile is exceptionally detailed and provides the highest quality clinical data available.
      2. STRICT RELEVANCE: Every single drug, clinical trial, and news item returned MUST be highly and directly relevant to the specified condition ("${condition}"). Do not include tangentially related or irrelevant results.
      3. PRIORITIZE OFFICIAL SOURCES: Your primary sources should include official regulatory labels and guidance documents.
      4. ACCESSIBILITY & ALTERNATIVE SOURCES (CRITICAL): FDA links (like accessdata.fda.gov) are frequently restricted, broken, or unavailable. You MUST prioritize providing alternative, publicly accessible authoritative sources such as DailyMed (dailymed.nlm.nih.gov), PubMed, or ClinicalTrials.gov to validate regulatory information. Do not rely solely on accessdata.fda.gov if it cannot be verified as accessible.
      5. DOCUMENTATION & VALIDATION: For each drug, you MUST include a 'sourceUrls' array with 2-3 specific URLs. Ensure at least one is a regulatory or high-impact clinical source. You MUST also include reliable validation sources such as DrugBank, ChEMBL, and other credible databases to support and verify the drug-related information.
      6. GRANULAR SOURCING: You MUST provide specific source URLs for individual data points including Clinical Trials (prefer ClinicalTrials.gov), Chemical/Molecular Info (prefer DrugBank or ChEMBL), Pharmacokinetics, Benefits, Risks, and Regulatory Status (prioritize FDA sources like accessdata.fda.gov, but provide alternative accessible sources like DailyMed or PubMed if FDA links are restricted or unavailable).
      7. NO HALLUCINATED URLS (CRITICAL): All source URLs, especially for Latest News and Publications, MUST be valid and working links. Do NOT hallucinate or guess URLs. If you cannot verify a direct link to an article, you MUST provide a valid search URL instead (e.g., https://news.google.com/search?q=[Drug+Name]+[Topic] or https://pubmed.ncbi.nlm.nih.gov/?term=[Drug+Name]).

      DRUG DATA REQUIREMENTS:
      - Generic and Brand Names
      - Drug Class or Therapeutic Modality (map this to the 'category' field)
      - Detailed Mechanism of Action
      - FDA Approved vs. Investigational/Off-label status
      - Structured Clinical Trial maps (Phase, Status, Key Outcomes, and exact NCT Number). REAL-TIME REQUIREMENT: Focus specifically on capturing newly registered trials updated daily on ClinicalTrials.gov, and provide the exact NCT Number (e.g., NCT01234567) instead of a generic source URL.
      - Molecular Profile (Type, Route, Structure Description, and specific sourceUrl)
      - Pharmacokinetics (Molecular Weight, Solubility, Bioavailability, Half-life, Metabolic Routes, CYP Interactions, and specific sourceUrl)
      - Therapeutic Advantages and Risks (each MUST have a specific, valid sourceUrl that clearly supports the content)
      - Patent Information: Include whether the drug is patented, the patent status (Patented, Generic, Expired, or Unknown), the patent issue date, the patent expiry date, and the primary patent number.
      - Regulatory Status (with specific sourceUrl, prioritizing FDA sources but allowing alternatives if restricted)
      - FDA Access Link: Include the official FDA access link (e.g., Drugs@FDA or DailyMed equivalent) for each drug.
      - Concise Medical Abstract/Summary
      - Latest News (2-3 recent headlines, dates, brief summaries, sourceName, and url regarding approvals, trials, or market updates). REAL-TIME REQUIREMENT: Include ONLY the most recent real-time news and publications related to the drug from the current year (2026) or the most recent year (2025). Ensure each item is supported with credible, WORKING source links for verification. If a direct link is unavailable, use a valid Google News or PubMed search URL.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            condition: { type: Type.STRING },
            drugs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  genericName: { type: Type.STRING },
                  brandNames: { type: Type.ARRAY, items: { type: Type.STRING } },
                  category: { type: Type.STRING },
                  indications: { type: Type.ARRAY, items: { type: Type.STRING } },
                  offLabelUses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  stageOfUse: { type: Type.STRING },
                  mechanismOfAction: { type: Type.STRING },
                  chemicalInfo: {
                    type: Type.OBJECT,
                    properties: {
                      description: { type: Type.STRING },
                      molecularType: { type: Type.STRING },
                      routeOfAdministration: { type: Type.STRING },
                      sourceUrl: { type: Type.STRING }
                    },
                    required: ["description", "molecularType", "routeOfAdministration"]
                  },
                  pharmacokinetics: {
                    type: Type.OBJECT,
                    properties: {
                      molecularWeight: { type: Type.STRING },
                      solubility: { type: Type.STRING },
                      bioavailability: { type: Type.STRING },
                      halfLife: { type: Type.STRING },
                      metabolicRoutes: { type: Type.STRING },
                      cypInteractions: { type: Type.STRING },
                      sourceUrl: { type: Type.STRING }
                    },
                    required: ["molecularWeight", "solubility", "bioavailability", "halfLife", "metabolicRoutes", "cypInteractions"]
                  },
                  patentInfo: {
                    type: Type.OBJECT,
                    properties: {
                      status: { type: Type.STRING },
                      issueDate: { type: Type.STRING },
                      expiryDate: { type: Type.STRING },
                      patentNumber: { type: Type.STRING }
                    },
                    required: ["status", "issueDate", "expiryDate", "patentNumber"]
                  },
                  clinicalTrials: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        trialTitle: { type: Type.STRING },
                        summary: { type: Type.STRING },
                        phase: { type: Type.STRING },
                        keyOutcomes: { type: Type.STRING },
                        status: { type: Type.STRING },
                        nctNumber: { type: Type.STRING }
                      },
                      required: ["trialTitle", "summary", "phase", "keyOutcomes", "status"]
                    }
                  },
                  benefits: { 
                    type: Type.ARRAY, 
                    items: { 
                      type: Type.OBJECT,
                      properties: {
                        description: { type: Type.STRING },
                        sourceUrl: { type: Type.STRING }
                      },
                      required: ["description"]
                    } 
                  },
                  risks: { 
                    type: Type.ARRAY, 
                    items: { 
                      type: Type.OBJECT,
                      properties: {
                        description: { type: Type.STRING },
                        sourceUrl: { type: Type.STRING }
                      },
                      required: ["description"]
                    } 
                  },
                  regulatoryStatus: { type: Type.STRING },
                  regulatorySourceUrl: { type: Type.STRING },
                  fdaAccessLink: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  sourceUrls: { type: Type.ARRAY, items: { type: Type.STRING } },
                  latestNews: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        headline: { type: Type.STRING },
                        date: { type: Type.STRING },
                        summary: { type: Type.STRING },
                        sourceName: { type: Type.STRING },
                        url: { type: Type.STRING }
                      },
                      required: ["headline", "date", "summary"]
                    }
                  }
                },
                required: [
                  "id", "genericName", "brandNames", "category", "indications", "offLabelUses",
                  "mechanismOfAction", "chemicalInfo", "patentInfo", "clinicalTrials", 
                  "benefits", "risks", "regulatoryStatus", "fdaAccessLink", "summary", "sourceUrls"
                ]
              }
            }
          },
          required: ["condition", "drugs"]
        }
      }
    });

    // Extracting Text Output from GenerateContentResponse
    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No data received from clinical analysis engine.");
    }
    
    let data;
    try {
      data = JSON.parse(jsonText.trim());
    } catch (e) {
      console.warn("JSON parsing failed, attempting to repair truncated JSON...");
      try {
        const repairedJson = jsonrepair(jsonText.trim());
        data = JSON.parse(repairedJson);
      } catch (repairError) {
        console.error("Failed to repair JSON:", repairError);
        throw new Error("Failed to parse the intelligence report data. The response may have been too large.");
      }
    }
    
    // Extract global search grounding sources
    const sources: GroundingSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || 'Source',
            uri: chunk.web.uri
          });
        }
      });
    }

    return {
      ...data,
      sources
    };
  }

  /**
   * Uses Gemini 3 Pro with Thinking Mode for deep comparative analysis.
   */
  static async deepAnalysis(query: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: query,
      config: {
        thinkingConfig: { thinkingBudget: 32768 },
      },
    });

    return response.text || "Analysis generation failed.";
  }
}
