import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getDiagnosis(formData: {
  company: string;
  product: string;
  target: string;
  revenue: string;
  problem: string;
}) {
  const prompt = `
    당신은 글로벌 비즈니스 컨설팅 회사 ADBC의 시니어 컨설턴트입니다.
    다음 기업 정보를 바탕으로 해외 진출 전략에 대한 맞춤형 진단 결과 3가지를 제시해 주세요.
    
    기업 정보:
    - 회사명: ${formData.company}
    - 제품 카테고리: ${formData.product}
    - 목표 국가: ${formData.target}
    - 현재 매출: ${formData.revenue}
    - 당면 과제: ${formData.problem}
    
    진단 결과는 ADBC의 철학인 '차원이 다른 통찰(Absolute Different)'과 '성장을 넘어선 확신(Beyond Confidence)'이 느껴지도록 전문적이고 고무적인 톤으로 작성해 주세요.
    결과는 "ADBC 전략 Insight"라는 제목으로 시작하고, 번호를 매겨 3가지를 한국어로 작성해 주세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Diagnosis Error:", error);
    return "진단 분석 중 오류가 발생했습니다. 나중에 다시 시도해 주세요.";
  }
}
