/*
    Copyright (c) 2026 gematik GmbH
    Licensed under the EUPL, Version 1.2 or - as soon they will be approved by the
    European Commission – subsequent versions of the EUPL (the "Licence").
    You may not use this work except in compliance with the Licence.
    You find a copy of the Licence in the "Licence" file or at
    https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12
    Unless required by applicable law or agreed to in writing,
    software distributed under the Licence is distributed on an "AS IS" basis,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either expressed or implied.
    In case of changes by gematik find details in the "Readme" file.
    See the Licence for the specific language governing permissions and limitations under the Licence.
    *******
    For additional notes and disclaimer from gematik and in case of changes by gematik,
    find details in the "Readme" file.
 */

import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import { page } from 'vitest/browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InteractivityChecker, LiveAnnouncer } from '@angular/cdk/a11y';

import { FormlyRepeaterComponent } from './formly-repeater.component';
import { MockBuilder, MockRender } from 'ng-mocks';
import { FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { FormlyFieldCheckbox } from '@ngx-formly/material/checkbox';
import { MatButtonHarness } from '@angular/material/button/testing';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { FormlyFieldInput } from '@ngx-formly/material/input';
import { getButton, getInput } from '../../../test/utils/test-utils';
import { MatInputHarness } from '@angular/material/input/testing';

describe('RepeaterComponent', () => {
  let component: FormlyRepeaterComponent;
  let fixture: ComponentFixture<MockComponent>;
  let loader: HarnessLoader;

  beforeEach(() => {
    return MockBuilder(MockComponent)
      .keep(FormlyRepeaterComponent)
      .keep(ReactiveFormsModule)
      .keep(InteractivityChecker)
      .provide({ provide: LiveAnnouncer, useValue: { announce: vi.fn().mockResolvedValue(undefined) } })
      .keep(
        FormlyModule.forRoot({
          types: [
            { name: 'repeat', component: FormlyRepeaterComponent },
            { name: 'checkbox', component: FormlyFieldCheckbox },
            { name: 'input', component: FormlyFieldInput },
          ],
        })
      );
  });

  beforeEach(() => {
    fixture = MockRender(MockComponent);
    const repeaterElement = fixture.debugElement.query(By.directive(FormlyRepeaterComponent));
    component = repeaterElement.componentInstance;
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('exposes an empty repeater as a named group rather than a landmark', async () => {
    document.body.appendChild(fixture.nativeElement);
    onTestFinished(() => fixture.nativeElement.remove());

    const emptyGroup = page.getByRole('group', { name: 'Keine Kontaktmöglichkeiten hinzugefügt' });
    await expect.element(emptyGroup).toBeInTheDocument();
    await expect.element(page.getByRole('region', { name: 'Keine Kontaktmöglichkeiten hinzugefügt' })).not.toBeInTheDocument();

    await emptyGroup.getByRole('button', { name: 'Item hinzufügen' }).click();
    await expect.element(page.getByRole('textbox', { name: 'E-Mail' })).toBeInTheDocument();
    await expect.element(emptyGroup).not.toBeInTheDocument();

    await page.getByRole('button', { name: 'E-Mail 1 entfernen' }).click();
    await expect.element(emptyGroup).toBeInTheDocument();
  });

  describe('interaction focus', () => {
    beforeEach(() => document.body.appendChild(fixture.nativeElement));
    afterEach(() => fixture.nativeElement.remove());

    it('focuses a newly added input', async () => {
      const addButton = await getButton(loader, '#emails-add-button');
      await addButton.click();
      fixture.detectChanges();
      await fixture.whenStable();

      await vi.waitFor(() => expect(document.activeElement).toBe(fixture.nativeElement.querySelector('#email-0')));
    });

    it.each([0, 1, 2])('restores focus after removing item %s', async index => {
      component.add();
      component.add();
      component.add();
      fixture.detectChanges();
      const deleteButton = await getButton(loader, `#emails-delete-button-${index}`);
      await deleteButton.focus();
      await deleteButton.click();
      fixture.detectChanges();
      await fixture.whenStable();

      await vi.waitFor(() => expect(document.activeElement).toBe(fixture.nativeElement.querySelector(`#email-${Math.min(index, 1)}`)));
      expect(TestBed.inject(LiveAnnouncer).announce).toHaveBeenCalledWith(`E-Mail ${index + 1} entfernt.`, 'polite');
    });

    it('focuses the add button when the last removable item is removed', async () => {
      component.add();
      fixture.detectChanges();
      const deleteButton = await getButton(loader, '#emails-delete-button-0');
      await deleteButton.click();
      fixture.detectChanges();
      await fixture.whenStable();

      await vi.waitFor(() => expect(document.activeElement).toBe(fixture.nativeElement.querySelector('#emails-add-button')));
    });

    it('does not move focus for programmatic additions', async () => {
      const addButton = await getButton(loader, '#emails-add-button');
      await addButton.focus();
      component.add();
      fixture.detectChanges();
      await fixture.whenStable();

      expect(document.activeElement).toBe(fixture.nativeElement.querySelector('#emails-add-button'));
    });
  });

  describe('test default behavior', () => {
    it('should display the default label "Item hinzufügen"', async () => {
      const addButton = await getButton(loader, '#emails-add-button');
      const buttonText = await addButton.getText();
      expect(buttonText).toContain('Item hinzufügen');
    });

    it('should initialize with no items present', () => {
      expect(component.field.fieldGroup?.length).toBe(0);
    });

    it('should add an item when the user clicks on add button', async () => {
      const addButton = await getButton(loader, '#emails-add-button');
      await addButton.click();
      fixture.detectChanges();
      expect(component.field.fieldGroup?.length).toBe(1);
    });

    it('the id of each repeated element is made unique with its index ', async () => {
      const addButton = await getButton(loader, '#emails-add-button');
      await addButton.click();
      await addButton.click();
      await addButton.click();
      fixture.detectChanges();
      expect(component.field.fieldGroup?.length).toBe(3);
      await loader.getAllHarnesses(MatInputHarness).then(inputs => expect(inputs.length).toBe(3));
      await getInput(loader, '#email-0').then(input => expect(input).toBeTruthy());
      await getInput(loader, '#email-1').then(input => expect(input).toBeTruthy());
      await getInput(loader, '#email-2').then(input => expect(input).toBeTruthy());
    });

    it('should allow deleting an item when user clicks on delete', async () => {
      const addButton = await getButton(loader, '#emails-add-button');
      await addButton.click();
      fixture.detectChanges();

      const deleteButton = await getButton(loader, '#emails-delete-button-0');
      await deleteButton.click();
      fixture.detectChanges();
      expect(component.field.fieldGroup?.length).toBe(0);
    });
  });

  describe('when addButtonLabel = "E-Mail hinzufügen"', () => {
    beforeEach(() => {
      component.field.props = { addButtonLabel: 'E-Mail hinzufügen' };
      component.ngOnInit(); // Reinitialize the component with the new props
    });

    it('should display the label passed as prop', async () => {
      const addButton = await getButton(loader, '#emails-add-button');
      const buttonText = await addButton.getText();
      expect(buttonText.trim()).toContain('E-Mail hinzufügen');
    });
  });

  describe('when required = true', () => {
    beforeEach(() => {
      component.field.props = { required: true };
      component.ngOnInit();
    });

    it('should initialize with one item present', () => {
      expect(component.field.fieldGroup?.length).toBe(1);
    });

    it('should not allow deletion if only one item is remaining', async () => {
      const deleteButtons = await loader.getAllHarnesses(MatButtonHarness.with({ selector: '[id^="emails-delete-button"]' }));
      expect(deleteButtons.length).toBe(0);
    });
  });

  describe('label', () => {
    it('should return an empty string when no repeated item exists', () => {
      expect(component.label).toBe('');
    });

    it('should return the label of the repeated field', () => {
      component.add();
      fixture.detectChanges();

      expect(component.label).toBe('E-Mail');
    });
  });

  describe('getDeleteButtonAriaLabel', () => {
    it('should return an empty string when no repeated field label exists', () => {
      expect(component.getDeleteButtonAriaLabel(0)).toBe('');
    });

    it('should include the repeated field label and index when a label exists', () => {
      component.add();
      fixture.detectChanges();

      expect(component.getDeleteButtonAriaLabel(0)).toBe('E-Mail 1 entfernen');
    });
  });

  describe('aria attributes in repeated fields', () => {
    it('should call setPropsInChildElements when adding a field', () => {
      const setPropsInChildElementsSpy = vi.spyOn(component as any, 'setPropsInChildElements');
      component.add();
      fixture.detectChanges();

      expect(setPropsInChildElementsSpy).toHaveBeenCalled();
    });

    it('should set aria-describedby and aria-required attributes on child elements', () => {
      const mockField: FormlyFieldConfig = {
        id: 'test-field',
        key: 'test',
        type: 'input',
        props: { required: true },
        fieldGroup: [
          {
            id: 'child-1',
            key: 'child1',
            type: 'input',
            props: { required: true },
          },
        ],
      };

      (component as any).setPropsInChildElements(mockField, 0);

      const childField = mockField.fieldGroup?.[0];
      expect(childField?.props?.attributes?.['aria-describedby']).toBe('kontakt-hinweis');
      expect(childField?.props?.attributes?.['aria-required']).toBe('true');
    });
  });

  describe('setFieldCount', () => {
    beforeEach(() => {
      // Start with 2 items
      component.add();
      component.add();
      fixture.detectChanges();
    });

    it('should add items when increasing count', () => {
      component.setFieldCount(4); // Go from 2 ➔ 4
      fixture.detectChanges();
      expect(component.field.fieldGroup?.length).toBe(4);
    });

    it('should remove items when decreasing count', () => {
      component.setFieldCount(1); // Go from 2 ➔ 1
      fixture.detectChanges();
      expect(component.field.fieldGroup?.length).toBe(1);
    });

    it('should reset values when resetValues=true', () => {
      // Set dummy initial values explicitly
      component.field.fieldGroup![0].formControl!.get('email')!.setValue('foo@example.com');
      component.field.fieldGroup![1].formControl!.get('email')!.setValue('bar@example.com');
      fixture.detectChanges();

      component.setFieldCount(2, true);
      fixture.detectChanges();

      expect(component.field.fieldGroup![0].formControl!.get('email')!.value).toBeNull();
      expect(component.field.fieldGroup![1].formControl!.get('email')!.value).toBeNull();
    });

    it('should do nothing if count matches current length', () => {
      component.setFieldCount(2); // Already 2
      fixture.detectChanges();
      expect(component.field.fieldGroup?.length).toBe(2);
    });
  });
});

@Component({
  selector: 'app-test-form',
  template: `
    <form [formGroup]="form">
      <formly-form [fields]="fields" [form]="form" [model]="model" />
    </form>
  `,
  standalone: false,
})
class MockComponent {
  form = new FormGroup({});
  model = {};
  fields: FormlyFieldConfig[] = [
    {
      id: 'canBeDeleted',
      key: 'canBeDeleted',
      type: 'checkbox',
      defaultValue: false,
      props: {
        label: 'E-Mails sind löschbar',
      },
    },
    {
      id: 'emails',
      key: 'emails',
      type: 'repeat',
      props: {},
      fieldArray: {
        fieldGroup: [
          {
            id: 'email',
            key: 'email',
            type: 'input',
            props: {
              label: 'E-Mail',
              required: true,
            },
          },
        ],
      },
    },
  ];
}
