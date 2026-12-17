<img align="right" alt="gematik" width="250" height="47" src="media/Gematik_Logo_Flag.png"/> <br/>    

# Release Notes Portal-Core

## Release 4.5.5
- Updated minor/patch versions of dependencies
- Exposed `normalizeDatepickerValue` in the public API to convert German date input to ISO model values

## Release 4.5.4
- Updated minor/patch versions of dependencies
- Fixed step header accessible names to include the visible number, label and optional description

## Release 4.5.3
- Updated minor/patch versions of dependencies
- Improved accessibility of numbered step headers for screen readers
- Prevented duplicate landmarks for empty repeater fields

## Release 4.5.2
- Updated minor/patch versions of dependencies
- Added required attribute to filterable select component
- Added onetimecode field type to formly library
- Minor a11y improvements

## Release 4.5.1
- Updated @gematik/demis-portal-theme-library to 1.3.2
- Added format hints to datepickers and abbreviated postal code fields
- Updated minor/patch versions of dependencies

## Release 4.5.0
- Added optional filterable select for gender and country in notified person configs

## Release 4.4.11
- Adapted release pipeline
- Updated minor/patch versions of dependencies

## Release 4.4.10
- Updated minor/patch versions of dependencies 
- Added search visibility logic to filterable select component
- Removed deprecated angular packages

## Release 4.4.9
- Removed deprecated process-stepper component
- Updated sync-dependencies.js script to use tilde versioning
- Added min-release-age to .npmrc
- Adapted build step in package.json
- Updated minor/patch versions of dependencies
- Updated formly filterable select component to register changes in props options after initialization

## Release 4.4.8
- Updated minor/patch versions of dependencies
- Updated peerDependencies and dependencies in package.json to use tilde versioning
- Adapted renovate.json

## Release 4.4.7
- Added several accessibility improvements across various components
- Removed FEATURE_FLAG_FOOTER_LINKS_CORRECTION

## Release 4.4.6
- Changed error icon handling in error dialog

## Release 4.4.5
- Fixed a bug in the aria-disabled directive regarding the description text for submit buttons

## Release 4.4.4
- Improved accessibility and structure of error dialog component

## Release 4.4.3
- Added dynamic labels and aria-labels for the repeater component to improve accessibility

## Release 4.4.2
- Made paste box component a11y compliant

## Release 4.4.1
- Updated dependencies (minor)

## Release 4.4.0
- Introduced aria-disabled directive for primary buttons to properly handle disabled state for accessibility
- Enabled side navigation to perform autofocus on the first focusable element in the step component

## Release 4.3.3
- Fixed access to formly props for repeater to work dynamically

## Release 4.3.2
- Improved accessibility of the repeater component

## Release 4.3.1
- Optimized single-option and defaultValue handling for filterable-select fields

## Release 4.3.0
- Added default value handling for in filterable-select component

## Release 4.2.11
- Switched to vitest/playwright as testing framework
- A11y updates for the side navigation
- Fixed a bug in the filterable select component that caused forms being autosubmitted when the user hits enter anywhere in the form

## Release 4.2.10
- Updated portal-theme to 1.3.1 for contrast improvements
- Upgraded dependencies to latest compatible versions

## Release 4.2.9
- Enhanced side navigation from design perspective

## Release 4.2.8
- Added deep merge service for merging complex data objects

## Release 4.2.7
- Optimized side navigation: trigger validation when switching to next step

## Release 4.2.6
- Updated portal-theme to 1.3.0 for text field label font size increase 
- Fixed type errors caused by stricter Angular Material template typing after update to v21.2.14 (incl. TypeScript 5.9.3)

## Release 4.2.5
- Fixed datepicker validation for two-digit inputs
- Removed feature flag FEATURE_FLAG_PORTAL_ACCESSIBILITY

## Release 4.2.4
- Updated dependencies to latest compatible versions

## Release 4.2.3
- Improved release pipeline
- Fixed styling errors for different spacings and diversity problems

## Release 4.2.2

- Fixed Datepicker tests
- Removed feature switch logFilteringEnabled (FEATURE_FLAG_PORTAL_ERROR_DIALOG_FILTERING)

## Release 4.2.1

- Fixed visual appearance of the (selected) options in the filterable select component
- Fixed hidden focussed select option in filterable select component

## Release 4.2.0

- Added logger configuration functionality

## Release 4.1.0

- Introduced generic filterable select as formly field type
- Introduced withDemisFormlyCore convenience function
- Restructured Demo App navigation to highlight formly parts

## Release 4.0.0

- Fixed multi line bug in ErrorDialog
- Fixed non closable error dialog bug, when called from the home page with redirectToHome enabled
- Removed unsupported notification category handling from follow-up notification components 

## Release 3.2.2

- Reworked step navigation into a dedicated service architecture

## Release 3.2.1

- Added feature-flag support for error filtering


## Release 3.2.0

- Added gitReleaseNotesUpdateVersionEntry to release pipeline
- Added info notification text parameter
- Changed datepicker minDate in notifiedPerson configs

## Release 3.1.1

- added an option to filter the displayed validation errors by severity level

## Release 3.1.0

- Fixed year selection bug in datepicker component

## Release 3.0.9

- Updated @gematik/demis-portal-theme-library to 1.1.1
- Dependency update because of GHSA-g93w-mfhg-p222

## Release 3.0.8

- Fixed position of delete button in repeater component
 
## Release 3.0.7

- Fixed formly configs for notified person after datepicker fix

## Release 3.0.6

- Refactored Datepicker to not use formfield wrapper in Field Type

## Release 3.0.5

- Changed info text in notifiedPersonAnonymous

## Release 3.0.4

- Updated angular dependencies to latest versions
- Changed imprint route and add id for footer links with featureFlagFooterLink enabled

## Release 3.0.3

- Added Follow-Up Mixed Codes Dialog & Service

## Release 3.0.2

- Upgraded dependencies to latest versions

## Release 3.0.1

- Adapted follow up notification dialog by setting hasValidNotificationId after validation of notificationId field

## Release 3.0.0

- **Breaking Change**: Switched to Angular 21 and updated all dependencies accordingly.

## Release 2.4.4
- Added accessibility footer link with featureFlagPortal enabled

## Release 2.4.3

- Improved accessibility of follow-up notification dialog

## Release 2.4.2

- Improved accessibility of follow-up notification dialog

## Release 2.4.1

- Fixed version hickup

## Release 2.4.0

- Added SideNavigation component to library and demo app

## Release 2.3.9

- Updated dependencies

## Release 2.3.8

- Changed info icon for notified person in formly templates
- Disabled Sandbox for ChromeHeadless browser to run karma tests in CI
- Temporarily disabled the accessibility statement in the form footer.

## Release 2.3.7

- Made gender optional in notified-person-anonymous

## Release 2.3.6

- Updated Angular dependencies to version 19.2.17

## Release 2.3.5

- Updated Angular dependencies to version 19.2.16

## Release 2.3.4

- Added forms footer to library
- Improved color contrast in follow-up notification dialog
- Rename npmAudit jsl function

## Release 2.3.3

- Added notifiedPersonNotByName config to library

## Release 2.3.2

- Added FollowUp Notification Service & Dialog
- Added FhirCoreNotificationService for backend calls

## Release 2.3.1

- Made repeater component standalone
- Added notifiedPersonAnonymous config to library

## Release 2.3.0

- Updated ngx-formly to version 7.0.0

## Release 2.2.4

- Improvements to the section header component

## Release 2.2.3

- Fix routing issue in submit dialog

## Release 2.2.2

- Fixed pastebox bug when pasting content with newline characters

## Release 2.2.1

- Renaming and adaption of sectionTitle to sectionHeading
- Fixed a styling issue in the submit-dialog
- Added a new process stepper implementation and made the old one deprecated
- Update @angular-devkit/build-angular to 19.2.17

## Release 2.2.0

- Added spinner-dialog to library
- Fixed dependency issues

## Release 2.1.1

- Fixed release pipeline

## Release 2.1.0

- Enabled the datepicker to accept German date formats, even when set programmatically
- Added submit-dialog to library

## Release 2.0.3

- Simplified consumer pages by introducing Markdown support
- Added scripts to deploy locally built library tgz files to microfrontends and restore from these to a registry version
- Added demis-portal-theme-library to the Demo App in order to reflect the DEMIS visual style

## Release 2.0.2

- Fixed style bug in Datepicker

## Release 2.0.1

- Upgraded dependencies to most recent versions ensuring best compatibility

## Release 2.0.0

- **Breaking Change**: Switched to Angular 19 and updated all dependencies accordingly.

## Release 1.4.2

- Datepicker: Handled incorrect default values and edge cases related to the pastebox.
- Repeater: Provided unique ID for each repeated element.

## Release 1.4.1

- Datepicker: Fixed a bug with the navigation arrows in the header.
- Datepicker: Added support for dynamic minimum and maximum dates.
- Datepicker: Added support for custom styling and validation messages from the consuming application.
- Datepicker: made it compatible with repeater
- Datepicker: made it compatible with pastebox

## Release 1.4.0

- Fixed an issue with non compatible dependency versions of ngx-formly and missing peer dependencies.
- Introduced a FormlyDatepicker component to the library. It is based on Angular Material and designed to be used as a custom Formly type. The component supports three precision levels: day, month, and year.

## Release 1.3.6

- Enhanced the MaxHeightContentContainer component to support an array of CSS-selectors for HTML elements that will be subtracted from the max viewport height. This allows for more flexibility in defining the maximum height of the content container.


## Release 1.3.5

- Introduced a schematics project in the workspace and added schematic `consumer-page-for` in order to be used with the `ng generate` command. This schematic can be used to generate a new consumer page for a component from portal-core library in the demo app.
- Formly Repeater: Updated test selectors to use standard HTML id attributes instead of data-testid.


## Release 1.3.4

- Formly Repeater: Improved styling.


## Release 1.3.3

- Formly Repeater: Added setFieldCount method to programmatically adjust the number of repeated fields, with optional value reset support.


## Release 1.3.2

- Formly Repeater: Enabled the ability for consuming apps to dynamically apply custom classes, giving greater flexibility in styling repeatable form fields.


## Release 1.3.1

- Added new example and improved tests for the Formly Repeater
- Fixed URI decoding issue in the Paste Box component

## Release 1.3.0

- Introduced a Formly Repeater component to the library, which can be used as a Formly custom type for making single input fields repeatable.
- The Paste-Box now URL-decodes each splitted segment from the URL-encoded data from the clipboard.

## Release 1.2.1

- Adjusted the border radius of the error dialog

## Release 1.2.0

- Introduced Paste Box component to the library. This component comprises of a button that enables Microfrontends to read data from the clipboard in a generic way.

## Release 1.1.3

- Updated ospo-resources for adding additional notes and disclaimer
- Introduced a demo app to the workspace to showcase the usage of the portal-core library. The demo app is located in the `demo` folder and serves both as a reference for developers to understand how to integrate the library in their own applications and as development platform for the portal-core library with minimum dependencies.
- The error dialog has been adjusted to meet all micro-frontend requirements. Specifically, it can now be configured to be closable or to include a redirect to the homepage.

## Release 1.1.2

- Edit the style of the error dialog to align with the new style adjustments.

## Release 1.1.1

### Improvements

- The error dialog has been adjusted to meet the design specifications.
- Scroll behaviour of error dialog improved

## Release 1.1.0

- First official GitHub-Release
