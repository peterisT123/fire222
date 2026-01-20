
export interface ActionOption {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  nextStepId?: string;
  isFinal?: boolean;
}

export interface Step {
  id: string;
  title: string;
  subtitle?: string;
  options?: ActionOption[];
  details?: {
    requiredDocs: string[];
    actions: string[];
    contacts: {
      label: string;
      value: string;
      type: 'phone' | 'email' | 'web';
    }[];
  };
}

export type AppState = {
  currentStepId: string;
  history: string[];
};
