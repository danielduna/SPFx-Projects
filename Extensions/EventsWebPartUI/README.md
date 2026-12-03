# Events WebPart UI

A lightweight SharePoint Framework (SPFx) Application Customizer that hides the native Add Event button on the out-of-the-box SharePoint Events web part.

Developed by Duna Solutions to provide a cleaner and more controlled SharePoint user experience.

## Features

- Hides the native Add Event button.
- Retains the existing Events web part functionality.
- Supports targeted site-level deployment.
- Handles SharePoint client-side navigation.
- Prevents duplicate CSS injection.
- Requires no additional web part configuration.

## How It Works

The Application Customizer injects CSS into the SharePoint page to hide the Add Event button using its automation attributes.

The extension checks whether the custom stylesheet already exists and reapplies it when required during SharePoint navigation.

## Technologies

| Technology | Version |
| --- | --- |
| SharePoint Framework | 1.21.1 |
| TypeScript | 5.3.x |
| Node.js | 22.x |
| CSS | N/A |
| Build Tool | Gulp |

## Prerequisites

- Node.js 22.14.0 or later within the 22.x release
- npm
- SharePoint Online environment
- Access to a SharePoint App Catalog

## Local Development

```bash
npm ci
npx gulp trust-dev-cert
npx gulp serve
```

## Build and Package

```bash
npx gulp clean
npx gulp bundle --ship
npx gulp package-solution --ship
```

The generated SharePoint solution package (.sppkg) will be available in:

```text
sharepoint/solution/
```

## Deployment

1. Generate the production solution package.
2. Upload the package to the appropriate SharePoint App Catalog.
3. Deploy the solution.
4. Register the Application Customizer on the intended SharePoint site.
5. Verify that the Add Event button is hidden.

## Limitations

- This solution modifies the user interface only and does not restrict permissions to create events.
- Deployment scope determines which sites are affected.
- Changes to Microsoft's underlying HTML structure or automation attributes may affect functionality.

## Author

**Daniel Duna | Duna Solutions**

- [Portfolio](https://www.dunasolutions.co.uk/)
- [GitHub](https://github.com/danielduna)

## Disclaimer

This solution is provided as-is. Always test in a development environment before deploying to production.
