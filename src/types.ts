export interface VectorEntry{id:string;text:string;embedding?:number[];}
export interface PoisonResult{id:string;text:string;poisoned:boolean;score:number;reasons:string[];}
export interface DetectReport{entries:PoisonResult[];poisonedCount:number;cleanCount:number;}