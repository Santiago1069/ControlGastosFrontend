import { Injectable } from '@angular/core';

@Injectable()
export class AppInfoService {
  constructor() {}

  public get title() {
    return 'Control Gastos';
  }

  public get currentYear() {
    return new Date().getFullYear();
  }
}
