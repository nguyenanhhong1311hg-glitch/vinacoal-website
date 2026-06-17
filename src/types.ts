export interface ProductSpec {
  heat: string;
  carbon: string;
  moisture: string;
  ash: string;
  burningTime: string;
}

export interface CharcoalProduct {
  id: string;
  name: string;
  vietnameseName?: string;
  description: string;
  specs: ProductSpec;
  bestFor: string;
  popularIn: string;
  origin: string;
}

export interface CoreValue {
  id: string;
  title: string;
  titleVi: string;
  description: string;
  descriptionVi: string;
  iconName: string;
}

export interface WhyChooseUsCard {
  id: string;
  title: string;
  titleVi: string;
  description: string;
  descriptionVi: string;
  iconName: string;
}
