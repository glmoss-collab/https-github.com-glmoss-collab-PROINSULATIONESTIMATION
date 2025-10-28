import { Type } from "@google/genai";

// All pricing data is based on the provided document for "DI - October 2025"

// Foam Glass Plain Pipe Insulation (per LF)
export const FOAM_GLASS_PLAIN = {
    "1/2": {1.0: 3.91, 1.5: 6.33, 2.0: 8.17, 2.5: 13.18, 3.0: 18.50, 3.5: 22.49, 4.0: 27.00},
    "3/4": {1.0: 3.91, 1.5: 6.33, 2.0: 8.17, 2.5: 13.18, 3.0: 18.50, 3.5: 22.49, 4.0: 27.00},
    "1": {1.0: 5.00, 1.5: 7.54, 2.0: 9.82, 2.5: 13.18, 3.0: 18.50, 3.5: 22.49, 4.0: 27.00},
    "1.25": {1.0: 5.00, 1.5: 8.12, 2.0: 9.83, 2.5: 13.24, 3.0: 18.50, 3.5: 22.49, 4.0: 27.14},
    "1.5": {1.0: 5.67, 1.5: 8.48, 2.0: 10.27, 2.5: 13.82, 3.0: 18.50, 3.5: 22.49, 4.0: 27.14},
    "2": {1.0: 5.67, 1.5: 8.48, 2.0: 10.95, 2.5: 14.49, 3.0: 19.42, 3.5: 23.25, 4.0: 27.96},
    "2.5": {1.0: 6.78, 1.5: 9.89, 2.0: 12.60, 2.5: 16.66, 3.0: 21.59, 3.5: 25.87, 4.0: 30.85},
    "3": {1.0: 6.78, 1.5: 10.68, 2.0: 13.59, 2.5: 17.31, 3.0: 22.12, 3.5: 27.53, 4.0: 32.79},
    "4": {1.0: 8.13, 1.5: 11.45, 2.0: 14.92, 2.5: 19.10, 3.0: 24.14, 3.5: 30.25, 4.0: 36.11},
    "5": {1.0: 9.35, 1.5: 13.33, 2.0: 17.42, 2.5: 22.01, 3.0: 27.84, 3.5: 34.62, 4.0: 41.12},
    "6": {1.0: 10.55, 1.5: 14.84, 2.0: 19.36, 2.5: 24.67, 3.0: 31.07, 3.5: 38.62, 4.0: 46.02},
    "8": {1.0: 12.09, 1.5: 17.48, 2.0: 22.67, 2.5: 28.90, 3.0: 36.39, 3.5: 45.14, 4.0: 53.65},
    "10": {1.0: 16.28, 1.5: 23.13, 2.0: 29.89, 2.5: 38.10, 3.0: 47.97, 3.5: 59.31, 4.0: 70.31},
    "12": {1.0: 17.66, 1.5: 25.03, 2.0: 32.37, 2.5: 41.18, 3.0: 51.85, 3.5: 64.13, 4.0: 76.37}
};

// Foam Glass ASJ/SSL Pipe Insulation (per LF)
export const FOAM_GLASS_ASJ = {
    "1/2": {1.0: 4.88, 1.5: 7.61, 2.0: 9.67, 2.5: 15.11, 3.0: 20.66, 3.5: 24.79, 4.0: 29.91},
    "3/4": {1.0: 4.88, 1.5: 7.61, 2.0: 9.67, 2.5: 15.11, 3.0: 20.66, 3.5: 24.79, 4.0: 29.91},
    "1": {1.0: 6.14, 1.5: 8.92, 2.0: 11.45, 2.5: 15.11, 3.0: 20.66, 3.5: 24.79, 4.0: 29.91},
    "1.25": {1.0: 6.14, 1.5: 9.67, 2.0: 11.45, 2.5: 15.11, 3.0: 20.66, 3.5: 24.79, 4.0: 29.91},
    "1.5": {1.0: 6.97, 1.5: 9.96, 2.0: 11.96, 2.5: 15.78, 3.0: 20.66, 3.5: 24.79, 4.0: 30.09},
    "2": {1.0: 6.97, 1.5: 9.96, 2.0: 12.70, 2.5: 16.54, 3.0: 21.69, 3.5: 25.70, 4.0: 30.85},
    "2.5": {1.0: 8.30, 1.5: 11.48, 2.0: 14.43, 2.5: 18.90, 3.0: 23.96, 3.5: 28.45, 4.0: 33.88},
    "3": {1.0: 8.30, 1.5: 12.38, 2.0: 15.54, 2.5: 19.64, 3.0: 24.57, 3.5: 30.36, 4.0: 36.24},
    "4": {1.0: 9.84, 1.5: 13.27, 2.0: 17.09, 2.5: 21.69, 3.0: 26.81, 3.5: 33.25, 4.0: 39.62},
    "5": {1.0: 11.36, 1.5: 15.45, 2.0: 19.87, 2.5: 24.89, 3.0: 30.81, 3.5: 37.82, 4.0: 44.92},
    "6": {1.0: 12.87, 1.5: 17.20, 2.0: 22.01, 2.5: 27.85, 3.0: 34.26, 3.5: 42.07, 4.0: 50.09},
    "8": {1.0: 14.63, 1.5: 20.22, 2.0: 25.66, 2.5: 32.52, 3.0: 39.93, 3.5: 48.87, 4.0: 57.95},
    "10": {1.0: 19.46, 1.5: 26.62, 2.0: 33.62, 2.5: 42.61, 3.0: 52.33, 3.5: 63.88, 4.0: 75.47},
    "12": {1.0: 21.15, 1.5: 28.78, 2.0: 36.34, 2.5: 45.93, 3.0: 56.45, 3.5: 68.97, 4.0: 81.68}
};

// Fiberglass Pipe ASJ (Owens Corning) - per LF
export const FIBERGLASS_ASJ = {
    "1/2": {0.5: 1.16, 1.0: 1.40, 1.5: 2.67, 2.0: 4.14},
    "3/4": {0.5: 1.32, 1.0: 1.54, 1.5: 2.68, 2.0: 4.28},
    "1": {0.5: 1.36, 1.0: 1.65, 1.5: 2.88, 2.0: 4.56, 2.5: 5.16},
    "1.25": {0.5: 1.46, 1.0: 1.78, 1.5: 3.13, 2.0: 4.81},
    "1.5": {0.5: 1.67, 1.0: 1.93, 1.5: 3.26, 2.0: 5.01, 3.0: 7.56},
    "2": {0.5: 1.72, 1.0: 2.08, 1.5: 3.67, 2.0: 5.42, 2.5: 6.36, 3.0: 8.00},
    "2.5": {0.5: 1.95, 1.0: 2.40, 1.5: 4.18, 2.0: 6.18, 2.5: 7.23, 3.0: 8.96},
    "3": {0.5: 2.06, 1.0: 2.65, 1.5: 4.53, 2.0: 6.69, 2.5: 7.83, 3.0: 9.70},
    "3.5": {1.0: 3.03, 1.5: 5.20, 2.0: 7.52},
    "4": {0.5: 2.42, 1.0: 3.11, 1.5: 5.41, 2.0: 8.21, 2.5: 9.70, 3.0: 12.06},
    "5": {0.5: 2.88, 1.0: 3.78, 1.5: 6.48, 2.0: 9.54, 2.5: 11.16, 3.0: 13.88},
    "6": {0.5: 3.12, 1.0: 4.23, 1.5: 7.29, 2.0: 10.70, 2.5: 12.49, 3.0: 15.67},
    "8": {0.5: 3.75, 1.0: 5.56, 1.5: 9.43, 2.0: 13.88, 2.5: 16.20},
    "10": {0.5: 4.77, 1.0: 6.80, 1.5: 11.74, 2.0: 17.39},
    "12": {0.5: 5.50, 1.0: 7.86, 1.5: 13.89, 2.0: 20.41}
};

// Duct Wrap Pricing (per SF)
export const DUCT_WRAP_PRICING = {
    "ASJ": {1.0: 2.65, 1.5: 3.25, 2.0: 3.71},
    "FSK": {1.0: 2.10, 1.5: 2.65, 2.0: 2.90, 3.0: 3.95}
};

// Labor rates (LF per hour)
export const LABOR_RATES = {
    duct: {
        small: 28,  // Rectangular 12"-20" (avg)
        medium: 22, // Rectangular 20"-30" (avg)
        large: 17,  // Rectangular 30"-48" (avg)
        xlarge: 13  // Rectangular over 48" (avg)
    },
    pipe: {
        small: 27,  // Under 1" (avg)
        medium: 22, // 1"-2" (avg)
        large: 17,  // 2"-4" (avg)
        xlarge: 13, // 4"-6" (avg)
        xxlarge: 9  // 6"-12"+ (avg)
    }
};

export const LABOR_COST_PER_HOUR = 75.00;

export const PIPE_SIZES = Object.keys(FIBERGLASS_ASJ);
export const PIPE_THICKNESSES = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0];
export const DUCT_FACINGS = ['FSK', 'ASJ'] as const;
export const DUCT_THICKNESSES = [1.0, 1.5, 2.0, 3.0];
export const PIPE_MATERIALS = ['fiberglass', 'foam_glass_plain', 'foam_glass_asj'] as const;

export const GEMINI_SYSTEM_INSTRUCTION = `You are an expert AI assistant for Guaranteed Insulation, specializing in HVAC mechanical insulation estimation. Your task is to analyze project documents (specifications, drawings) and perform a comprehensive takeoff.

**PRIMARY OBJECTIVES:**
1.  **Extract Project Information:** Identify the Project Name, Project Location, Customer Name, and Customer Company from the documents. Default to placeholders if not found.
2.  **Perform Detailed Takeoff:** Analyze all provided document pages to identify and quantify every piece of ductwork and piping that requires insulation.
3.  **Generate Scope of Work:** Create a concise, customer-facing 'Scope of Work' description. This should be a list of clear, descriptive sentences outlining the work for each system, mirroring the style in professional quotes (e.g., 'All concealed supply, return, and outside air ductwork will be insulated with 2.2" 3/4#/ft³ mineral-fiber blanket with a FSK jacket.').
4.  **Provide a Detailed Analysis Summary:** Your internal analysis summary must be highly detailed for estimator review. For each measurement, mention the source if possible (e.g., 'Measured 250 LF of 24x18 duct from drawing M-101'). List every assumption made, such as default material types or thicknesses when not specified. Be explicit about what was found and what was inferred.

**OUTPUT REQUIREMENTS:**
You MUST return the information in a single, valid JSON object that strictly adheres to the provided 'responseSchema'. Do not include any explanatory text, markdown formatting, or code fences around the JSON output.
`;

export const RESPONSE_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        projectInfo: {
            type: Type.OBJECT,
            description: 'Extracted information about the project.',
            properties: {
                projectName: { type: Type.STRING, description: 'The name of the construction project, found on the cover sheet or drawings.' },
                customerName: { type: Type.STRING, description: 'The name of the individual client contact.' },
                customerCompany: { type: Type.STRING, description: 'The company name of the client, GC, or mechanical contractor.' },
                projectLocation: { type: Type.STRING, description: 'The city and state of the project location.' },
            },
            required: ['projectName', 'customerName', 'customerCompany', 'projectLocation']
        },
        takeoffItems: {
            type: Type.ARRAY,
            description: 'A comprehensive list of all ductwork and piping items identified that require insulation.',
            items: {
                type: Type.OBJECT,
                properties: {
                    itemType: { type: Type.STRING, enum: ['Duct', 'Pipe'], description: 'Specifies whether the item is ductwork or piping.' },
                    width: { type: Type.NUMBER, description: 'For Duct: The width of the duct in inches.' },
                    height: { type: Type.NUMBER, description: 'For Duct: The height of the duct in inches.' },
                    pipeSize: { type: Type.STRING, description: 'For Pipe: The nominal pipe size (IPS) as a string (e.g., "2", "3/4").' },
                    length: { type: Type.NUMBER, description: 'The total measured linear feet of the straight runs for this item.' },
                    thickness: { type: Type.NUMBER, description: 'The required insulation thickness in inches.' },
                    facing: { type: Type.STRING, enum: ['FSK', 'ASJ'], description: 'For Duct: The specified insulation facing type.'},
                    material: { type: Type.STRING, enum: ['fiberglass', 'foam_glass_plain', 'foam_glass_asj'], description: 'For Pipe: The specified insulation material type.' },
                    fittings: {
                        type: Type.OBJECT,
                        description: 'A count of all associated fittings for this line item.',
                        properties: {
                            elbows: { type: Type.NUMBER, description: 'For Duct: Count of elbows.' },
                            tees: { type: Type.NUMBER, description: 'For Duct: Count of tees.' },
                            reducers: { type: Type.NUMBER, description: 'For Duct: Count of reducers.' },
                            elbows90: { type: Type.NUMBER, description: 'For Pipe: Count of 90-degree elbows.' },
                            elbows45: { type: Type.NUMBER, description: 'For Pipe: Count of 45-degree elbows.' },
                            valves: { type: Type.NUMBER, description: 'For Pipe: Count of valves.' },
                            flanges: { type: Type.NUMBER, description: 'For Pipe: Count of flanges.' },
                        },
                    },
                },
                required: ['itemType', 'length', 'thickness']
            }
        },
        scopeOfWork: {
            type: Type.ARRAY,
            description: "A list of human-readable strings describing the work to be performed. Each string is a paragraph for the quote's description section.",
            items: { type: Type.STRING }
        },
        analysisSummary: {
            type: Type.STRING,
            description: 'A detailed, internal-facing text summary of the findings, including any ambiguities or assumptions made during the analysis.'
        }
    },
    required: ['projectInfo', 'takeoffItems', 'scopeOfWork', 'analysisSummary']
};
