export interface ProjectInfo {
  projectName: string;
  customerName: string;
  customerCompany: string;
  projectLocation: string;
}

export enum ItemType {
  Duct = 'Duct',
  Pipe = 'Pipe',
}

export interface DuctInput {
  width: number;
  height: number;
  length: number;
  thickness: number;
  facing: 'FSK' | 'ASJ';
  fittings: {
    elbows: number;
    tees: number;
    reducers: number;
  };
}

export interface PipeInput {
  pipeSize: string;
  length: number;
  thickness: number;
  material: 'fiberglass' | 'foam_glass_plain' | 'foam_glass_asj';
  facing: 'ASJ'; // Only ASJ for fiberglass, others implied
  fittings: {
    elbows90: number;
    elbows45: number;
    tees: number;
    valves: number;
    flanges: number;
  };
}

export interface DuctCalculationResult {
  id: string;
  type: ItemType.Duct;
  input: DuctInput;
  duct_size: string;
  straight_duct_lf: number;
  fitting_equivalent_lf: number;
  total_lf: number;
  waste_lf: number;
  total_with_waste_lf: number;
  surface_area_sf: number;
  insulation_type: string;
  material_unit_price: number;
  material_cost: number;
  accessories_cost: number;
  labor_hours: number;
  labor_rate: number;
  labor_cost: number;
  total_cost: number;
}

export interface PipeCalculationResult {
  id: string;
  type: ItemType.Pipe;
  input: PipeInput;
  pipe_size: string;
  straight_pipe_lf: number;
  fitting_equivalent_lf: number;
  total_lf: number;
  waste_lf: number;
  total_with_waste_lf: number;
  insulation_type: string;
  material_unit_price: number;
  material_cost: number;
  accessories_cost: number;
  labor_hours: number;
  labor_rate: number;
  labor_cost: number;
  total_cost: number;
}

export type LineItem = DuctCalculationResult | PipeCalculationResult;

// AI Analysis Types
export interface AiTakeoffDuctItem {
    itemType: 'Duct';
    width?: number;
    height?: number;
    length?: number;
    thickness?: number;
    facing?: 'FSK' | 'ASJ';
    fittings?: {
        elbows: number;
        tees: number;
        reducers: number;
    };
}

export interface AiTakeoffPipeItem {
    itemType: 'Pipe';
    pipeSize?: string;
    length?: number;
    thickness?: number;
    material?: 'fiberglass' | 'foam_glass_plain' | 'foam_glass_asj';
    fittings?: {
        elbows90: number;
        elbows45: number;
        tees: number;
        valves: number;
        flanges: number;
    };
}

export type AiTakeoffItem = AiTakeoffDuctItem | AiTakeoffPipeItem;

export interface AiAnalysisResponse {
    projectInfo: {
        projectName: string;
        customerName: string;
        customerCompany: string;
        projectLocation: string;
    };
    takeoffItems: AiTakeoffItem[];
    analysisSummary: string;
    scopeOfWork: string[];
}
