import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFunnyNames = async (count: number): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Hãy tạo ra danh sách ${count} cái tên vui nhộn, ngắn gọn (tối đa 3 từ) bằng tiếng Việt cho các chú vịt đua. Ví dụ: Vịt Donald, Vịt Bầu, Vịt Siêu Nhân.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as string[];
  } catch (error) {
    console.error("Error generating names:", error);
    // Fallback names if API fails or key is missing
    return ["Vịt Cồ", "Vịt Donald", "Vịt Daisy", "Vịt Bầu", "Vịt Tiềm", "Vịt Quay", "Vịt Nhựa", "Vịt Con"];
  }
};