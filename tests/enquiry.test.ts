import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES, BRAND_CONTACT } from '../src/assets/services.js';
import { handleEnquiryStage2Stub } from '../api/enquiry.js';

describe('Services & Stage 2 Architecture', () => {
  it('provides all 6 authentic services without pricing', () => {
    assert.equal(SERVICES.length, 6);
    assert.equal(BRAND_CONTACT.email, 'undigitalhub13@gmail.com');
    assert.equal(BRAND_CONTACT.udyamRegistration, 'UDYAM-TN-23-0077465');

    for (const service of SERVICES) {
      assert.ok(service.id);
      assert.ok(service.title);
      assert.ok(service.deliverables.length >= 4);
    }
  });

  it('returns honest 501 Stage 2 architecture response without faking persistence', async () => {
    const result = await handleEnquiryStage2Stub({
      fullName: 'Arun Kumar',
      email: 'arun@example.com',
      phone: '+91 98765 43210',
      companyName: 'Apex Studio',
      selectedServices: ['website-development', 'business-portfolio'],
      projectDescription: 'Need a company website and digital catalogue.',
      additionalRequirements: 'Launch target next month.',
    });

    assert.equal(result.status, 501);
    assert.equal(result.body.ok, false);
    assert.equal(result.body.stage, 'milestone-1-frontend');
    assert.equal(result.body.receivedServicesCount, 2);
  });
});
