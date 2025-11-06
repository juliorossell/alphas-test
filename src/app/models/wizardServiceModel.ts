export interface WizardServiceModel {
  currentStep: number;
  finalized: boolean;
  iconName: string;
  order: number;
  serviceCode: string;
  serviceId: number;
  serviceName: string;
  totalSteps: number;
  serviceStatus: WizardServicesStates;
  wizardServiceStatus: WizardServicesStates;
  selected?: boolean;
}

export declare enum WizardServicesStates {
  NoActivated = 0,
  Activating = 1,
  InProgress = 2,
  WarningActivated = 3,
  Activated = 4,
  WithError = 5,
}
