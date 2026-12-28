import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { CompendiumApiService } from './compendium-api.service';

describe('CompendiumApiService', () => {
  let service: CompendiumApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(CompendiumApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
