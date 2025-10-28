import { 
    DuctInput,
    PipeInput,
    DuctCalculationResult,
    PipeCalculationResult,
    ItemType,
    LineItem,
    ProjectInfo,
    AiTakeoffItem
} from '../types';
import {
    DUCT_WRAP_PRICING,
    FIBERGLASS_ASJ,
    FOAM_GLASS_PLAIN,
    FOAM_GLASS_ASJ,
    LABOR_RATES,
    LABOR_COST_PER_HOUR
} from '../constants';
import { formatCurrency } from '../utils';


function getClosestKey<T extends object>(target: number, obj: T): keyof T {
    if (!Object.keys(obj).length) return '' as keyof T;
    const keys = Object.keys(obj).map(k => parseFloat(k));
    const closest = keys.reduce((prev, curr) => 
        (Math.abs(curr - target) < Math.abs(prev - target) ? curr : prev)
    );
    return closest.toString() as keyof T;
}

export function calculateDuctInsulation(input: DuctInput): DuctCalculationResult {
    const { width, height, length, thickness, facing, fittings } = input;

    const fittingEquiv = (
        (fittings.elbows || 0) * Math.max(width, height) * 0.5 / 12 +
        (fittings.tees || 0) * Math.max(width, height) * 1.0 / 12 +
        (fittings.reducers || 0) * Math.max(width, height) * 0.25 / 12
    );
    
    const totalLf = length + fittingEquiv;
    const wasteFactor = 1.10;
    const totalLfWithWaste = totalLf * wasteFactor;
    
    const perimeter = (width + height) * 2;
    const surfaceArea = perimeter * totalLfWithWaste / 12;
    
    const priceTable = DUCT_WRAP_PRICING[facing];
    const actualThickness = getClosestKey(thickness, priceTable);
    const materialPricePerSf = priceTable[actualThickness as unknown as keyof typeof priceTable];
    const materialCost = surfaceArea * materialPricePerSf;
    
    const perimeterInches = width + height;
    let laborRateKey: keyof typeof LABOR_RATES.duct;
    if (perimeterInches <= 40) laborRateKey = 'small';
    else if (perimeterInches <= 60) laborRateKey = 'medium';
    else if (perimeterInches <= 96) laborRateKey = 'large';
    else laborRateKey = 'xlarge';
    
    const laborRate = LABOR_RATES.duct[laborRateKey];
    const laborHours = totalLfWithWaste / laborRate;
    
    const fittingHours = (
        (fittings.elbows || 0) * 0.75 +
        (fittings.tees || 0) * 1.0 +
        (fittings.reducers || 0) * 0.5
    );
    
    const totalLaborHours = laborHours + fittingHours;
    const laborCost = totalLaborHours * LABOR_COST_PER_HOUR;
    
    const accessoriesCost = surfaceArea * 0.10;

    return {
        id: crypto.randomUUID(),
        type: ItemType.Duct,
        input,
        duct_size: `${width}x${height}`,
        straight_duct_lf: length,
        fitting_equivalent_lf: fittingEquiv,
        total_lf: totalLf,
        waste_lf: totalLfWithWaste - totalLf,
        total_with_waste_lf: totalLfWithWaste,
        surface_area_sf: surfaceArea,
        insulation_type: `${thickness}" ${facing}`,
        material_unit_price: materialPricePerSf,
        material_cost: materialCost,
        accessories_cost: accessoriesCost,
        labor_hours: totalLaborHours,
        labor_rate: LABOR_COST_PER_HOUR,
        labor_cost: laborCost,
        total_cost: materialCost + accessoriesCost + laborCost
    };
}


export function calculatePipeInsulation(input: PipeInput): PipeCalculationResult {
    const { pipeSize, length, thickness, material, fittings } = input;

    const fittingEquiv = (
        (fittings.elbows90 || 0) * 1.5 +
        (fittings.elbows45 || 0) * 1.0 +
        (fittings.tees || 0) * 2.0 +
        (fittings.valves || 0) * 3.0 +
        (fittings.flanges || 0) * 1.0
    );

    const totalLf = length + fittingEquiv;
    const wasteFactor = 1.10;
    const totalLfWithWaste = totalLf * wasteFactor;
    
    let priceTable: any;
    if (material === 'fiberglass') priceTable = FIBERGLASS_ASJ;
    else if (material === 'foam_glass_plain') priceTable = FOAM_GLASS_PLAIN;
    else priceTable = FOAM_GLASS_ASJ;

    const actualPipeSize = getClosestKey(parseFloat(pipeSize.replace(/[^0-9.]/g, '')), priceTable);
    const thicknessTable = priceTable[actualPipeSize];
    const actualThickness = getClosestKey(thickness, thicknessTable);
    
    const materialPricePerLf = thicknessTable[actualThickness];
    const materialCost = totalLfWithWaste * materialPricePerLf;

    const sizeMap: {[key: string]: number} = {"1/2": 0.5, "3/4": 0.75, "1": 1.0, "1.25": 1.25, "1.5": 1.5, "2": 2.0, "2.5": 2.5, "3": 3.0, "3.5": 3.5, "4": 4.0, "5": 5.0, "6": 6.0, "8": 8.0, "10": 10.0, "12": 12.0};
    const pipeSizeFloat = sizeMap[actualPipeSize as string] || parseFloat(actualPipeSize as string);

    let laborRateKey: keyof typeof LABOR_RATES.pipe;
    if (pipeSizeFloat < 1) laborRateKey = 'small';
    else if (pipeSizeFloat <= 2) laborRateKey = 'medium';
    else if (pipeSizeFloat <= 4) laborRateKey = 'large';
    else if (pipeSizeFloat <= 6) laborRateKey = 'xlarge';
    else laborRateKey = 'xxlarge';

    const laborRate = LABOR_RATES.pipe[laborRateKey];
    const laborHours = totalLfWithWaste / laborRate;

    const fittingHours = (
        (fittings.elbows90 || 0) * 0.5 +
        (fittings.elbows45 || 0) * 0.4 +
        (fittings.tees || 0) * 0.75 +
        (fittings.valves || 0) * 1.0 +
        (fittings.flanges || 0) * 0.5
    );

    const totalLaborHours = laborHours + fittingHours;
    const laborCost = totalLaborHours * LABOR_COST_PER_HOUR;

    const accessoriesCost = totalLfWithWaste * 0.25;

    return {
        id: crypto.randomUUID(),
        type: ItemType.Pipe,
        input,
        pipe_size: actualPipeSize as string,
        straight_pipe_lf: length,
        fitting_equivalent_lf: fittingEquiv,
        total_lf: totalLf,
        waste_lf: totalLfWithWaste - totalLf,
        total_with_waste_lf: totalLfWithWaste,
        insulation_type: `${thickness}" ${material} ${input.facing}`,
        material_unit_price: materialPricePerLf,
        material_cost: materialCost,
        accessories_cost: accessoriesCost,
        labor_hours: totalLaborHours,
        labor_rate: LABOR_COST_PER_HOUR,
        labor_cost: laborCost,
        total_cost: materialCost + accessoriesCost + laborCost
    };
}

export function processAiTakeoff(takeoffItems: AiTakeoffItem[]): LineItem[] {
    return takeoffItems.map(item => {
        if (item.itemType === 'Duct') {
            const ductInput: DuctInput = {
                width: item.width || 24,
                height: item.height || 18,
                length: item.length || 0,
                thickness: item.thickness || 1.5,
                facing: item.facing || 'FSK',
                fittings: item.fittings || { elbows: 0, tees: 0, reducers: 0 }
            };
            return calculateDuctInsulation(ductInput);
        } else { // Pipe
            const pipeInput: PipeInput = {
                pipeSize: item.pipeSize || '2',
                length: item.length || 0,
                thickness: item.thickness || 1.0,
                material: item.material || 'fiberglass',
                facing: 'ASJ',
                fittings: item.fittings || { elbows90: 0, elbows45: 0, tees: 0, valves: 0, flanges: 0 }
            };
            return calculatePipeInsulation(pipeInput);
        }
    }).filter(Boolean) as LineItem[];
}


export function generateQuote(projectInfo: ProjectInfo, items: LineItem[], scopeOfWork: string[]): string {
    const quoteDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    const materialTotal = items.reduce((sum, item) => sum + item.material_cost + item.accessories_cost, 0);
    const laborTotal = items.reduce((sum, item) => sum + item.labor_cost, 0);
    
    const markedUpMaterial = materialTotal * 1.18;
    const markedUpLabor = laborTotal * 1.12;
    const markedUpSubtotal = markedUpMaterial + markedUpLabor;
    const overheadProfit = markedUpSubtotal * 0.10;
    const grandTotal = markedUpSubtotal + overheadProfit;

    const scope = scopeOfWork.join('\n\n');

    const quote = `
                  G U A R A N T E E D
                  I N S U L A T I O N
                      S E R V I C E S
            "Honest, Quality, Craftsmanship"
                                                                    Quote

To: ${projectInfo.customerName}
    ${projectInfo.customerCompany}                                                      ${quoteDate}

┌──────────────────────────────────────────────────────────────────────────┐
│ Estimator: Garrett Moss                                                  │
│ Job:       ${projectInfo.projectName}
│ Location:  ${projectInfo.projectLocation}
│ Terms:     Labor/Material                                                  │
└──────────────────────────────────────────────────────────────────────────┘

Description
────────────────────────────────────────────────────────────────────────────
For the Insulation of Mechanical Systems as per Plans/Specs.

${scope}

────────────────────────────────────────────────────────────────────────────

Normal Hrs                No Davis-Bacon              No Liquid Damage


Quotation prepared by: G. L. Moss _______________________
                                                                    Total   ${formatCurrency(grandTotal)}
This is a quotation on the goods named, subject to the conditions listed.

To accept this quotation, sign here and return: _______________________


                            Thank you for your business!

    J.L. Moss, Inc. | 580 Newton Bridge Road | Athens, GA 30607
            Phone 706.202.1877 | GuaranteedInsulation.com
                            Est. 1974
`;

    return quote.trim();
}
