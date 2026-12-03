# Animated Text Web Part

A custom SharePoint Framework (SPFx) web part that brings animated rich text content to modern SharePoint Online pages.

Developed by Duna Solutions to enhance the visual experience of SharePoint pages.

## Features

- Integrated rich text editor
- Paragraph and word-by-word animation modes
- Multiple animation effects
- Rich text formatting
- Image and list support
- Pull quote support
- Text alignment and colour support
- Automatic animation mode adjustment based on content
- Configurable animation settings through the SharePoint property pane

## Animation Effects

| Animation | Paragraph | Word by Word |
| --- | --- | --- |
| None | Yes | No |
| Fade | Yes | Yes |
| Scale Up | Yes | No |
| Scale Down | Yes | No |
| Slide from Top | Yes | No |
| Slide from Bottom | Yes | No |
| Slide from Left | Yes | No |
| Slide from Right | Yes | No |
| Zoom In | Yes | No |
| Zoom Out | Yes | No |

Word-by-word animation automatically uses the Fade effect.

Content containing images, lists, pull quotes or certain rich text formatting automatically switches to paragraph mode.

## Technologies

| Technology | Version |
| --- | --- |
| SharePoint Framework | 1.21.1 |
| React | 17.0.1 |
| TypeScript | 5.3.x |
| Node.js | 22.x |
| Fluent UI | 8.x |
| PnP SPFx React Controls | 3.20.x |
| Build Tool | Gulp |

## Prerequisites

- Node.js 22.14.0 or later within the 22.x release
- npm
- SharePoint Online environment
- Access to a SharePoint App Catalog for deployment

## Local Development

Navigate to the solution directory and install dependencies:

```bash
npm ci
```

Trust the development certificate:

```bash
npx gulp trust-dev-cert
```

Start the development server:

```bash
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
4. Add the application to the target site if required.
5. Add the Animated Text web part to a modern SharePoint page.
6. Configure the content and animation settings.

## Author

**Daniel Duna | Duna Solutions**

- [Portfolio](https://www.dunasolutions.co.uk/)
- [GitHub](https://github.com/danielduna)

## Disclaimer

This solution is provided as-is. Always test in a development environment before deploying to production.
