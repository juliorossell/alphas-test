import { Injectable } from '@angular/core';
import { ObservableUtils } from '../utils/ObservablesUtils';
import { GetWizardAllStatusMock } from '../mocks/GetWizardServices';
import { WizardServiceModel } from '../models/wizardServiceModel';

@Injectable({
  providedIn: 'root',
})
export class WizardService {
  constructor() {}

  getWizardServices() {
    return ObservableUtils.createMockObservable<WizardServiceModel[]>(
      GetWizardAllStatusMock
    );
  }
}
