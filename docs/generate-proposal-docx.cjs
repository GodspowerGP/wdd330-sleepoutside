const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType
} = require('docx');

// Create document
const doc = new Document({
  styles: {
    default: {
      document: {
        run: {
          font: 'Calibri',
          size: 22, // 11pt
          color: '1F2421'
        },
        paragraph: {
          spacing: { line: 276, before: 120, after: 120 }
        }
      }
    }
  },
  sections: [
    {
      properties: {
        page: {
          margin: {
            top: 1440, // 1 inch
            right: 1440,
            bottom: 1440,
            left: 1440
          }
        }
      },
      children: [
        // Title Block
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 100 },
          children: [
            new TextRun({
              text: 'W04 Final Project: Web Application Proposal',
              bold: true,
              size: 36, // 18pt
              color: '1B4332' // Evergreen
            })
          ]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 300 },
          children: [
            new TextRun({
              text: 'Course: WDD 330 – Web Frontend Development II\n',
              bold: true,
              size: 24,
              color: '40916C'
            }),
            new TextRun({
              text: 'Project Title: TrailBlazer – US National Parks & Outdoor Adventure Planner\n',
              italics: true,
              size: 22
            }),
            new TextRun({
              text: 'Author: Student Proposal  |  Date: November 2026',
              size: 20,
              color: '666666'
            })
          ]
        }),

        // Horizontal line separator
        new Paragraph({
          border: {
            bottom: {
              color: '1B4332',
              space: 1,
              style: BorderStyle.SINGLE,
              size: 12
            }
          },
          spacing: { after: 300 }
        }),

        // 1. Overview
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '1. Overview',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Project Description: ', bold: true }),
            new TextRun(
              'TrailBlazer is a responsive, client-side web application designed to help outdoor enthusiasts, hikers, and campers explore United States National Parks, access real-time logistical and weather data, and organize customized outdoor itineraries. The application provides an intuitive interface to search and filter over 400 national park sites by state, geographic region, and specific recreational activities (e.g., camping, hiking, rock climbing, kayaking). For each park, users can view comprehensive details, live 7-day weather forecasts, entrance fee schedules, and operating hours, while saving favorite destinations to a personal "Bucket List" and generating dynamic packing checklists tailored to their planned activities.'
            )
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Problem Solved: ', bold: true }),
            new TextRun(
              'Planning an outdoor adventure across national parks currently requires navigating multiple fragmented websites and government portals. The official National Park Service pages, while data-rich, are often cumbersome to navigate quickly on mobile devices, do not integrate live coordinate-based multi-day weather forecasts directly alongside trail and camping logistics, and offer no built-in mechanism for users to organize multi-park road trips or auto-generate activity-based gear checklists. Outdoor travelers frequently end up switching between navigation apps, weather websites, note-taking tools, and park alerts. TrailBlazer solves this problem by consolidating discovery, logistical intelligence, weather forecasts, and trip planning into a single, cohesive, client-side web application.'
            )
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Motivation: ', bold: true }),
            new TextRun(
              'Having built the SleepOutside e-commerce web application during the first four weeks of WDD 330, extending that domain knowledge into destination discovery and trip planning is a natural and inspiring progression. This project provides an opportunity to master advanced vanilla JavaScript concepts, including ES Modules, asynchronous API consumption across multiple external providers, modular component design, client-side persistence via localStorage, and responsive CSS architecture with contemporary animations—all without relying on heavy third-party JavaScript frameworks.'
            )
          ]
        }),

        // 2. Target Audience
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '2. Target Audience',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun(
              'The primary target audience for TrailBlazer encompasses three key groups:'
            )
          ]
        }),
        new Paragraph({
          bullet: { level: 0 },
          children: [
            new TextRun({ text: 'Weekend Campers and Hikers: ', bold: true }),
            new TextRun(
              'Individuals looking for nearby national parks that support specific activities (e.g., backcountry camping or dog-friendly trails) and who need rapid access to weather conditions and entrance fees before heading out.'
            )
          ]
        }),
        new Paragraph({
          bullet: { level: 0 },
          children: [
            new TextRun({ text: 'Vacation & Road-Trip Planners: ', bold: true }),
            new TextRun(
              'Families and travel groups mapping out multi-day adventures across multiple parks who need an organized way to save destinations, schedule visit dates, and keep trip notes in one place.'
            )
          ]
        }),
        new Paragraph({
          bullet: { level: 0 },
          children: [
            new TextRun({ text: 'National Park Enthusiasts ("Park Baggers"): ', bold: true }),
            new TextRun(
              'Dedicated travelers who keep track of parks they have visited, rate their experiences, and maintain a curated "Bucket List" of future parks to explore.'
            )
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'How it Serves Them: ', bold: true }),
            new TextRun(
              'TrailBlazer eliminates tab fatigue by consolidating fees, seasonal hours, live weather, and activity tags onto a single screen. It offers personalized planning through persistent itineraries, smart gear checklists automatically tailored to park activities (e.g., suggesting sleeping pads and camp stoves if camping is selected), and a mobile-first responsive layout tailored for travelers in transit.'
            )
          ]
        }),

        // 3. Major Functions
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '3. Major Functions',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun(
              'TrailBlazer incorporates ten (10) major operational functions:'
            )
          ]
        }),
        ...[
          {
            title: '1. Multi-Criteria Park Search & Filtering',
            desc: 'Users can search parks by keyword (name or designation), filter by US state or territory from a dropdown, and refine results by multi-selecting specific recreational activities (e.g., Hiking, Camping, Fishing, Wildlife Watching, Climbing). The search input features debounced execution to optimize API querying and DOM rendering.'
          },
          {
            title: '2. Dynamic Park Grid & Card Display',
            desc: 'Renders a responsive grid of park summary cards displaying the park\'s official name, primary designation (e.g., National Park, National Monument), state location tags, an image thumbnail, a succinct summary description, and quick-action buttons ("View Details", "Add to Bucket List").'
          },
          {
            title: '3. Detailed Park Modal / Expanded View',
            desc: 'Clicking on any park card triggers an accessible, animated modal overlay that presents comprehensive park information: an image carousel with photo credits and captions, current operating hours, entrance fee categories, contact information, and direct alerts.'
          },
          {
            title: '4. Live 7-Day Coordinate-Based Weather Integration',
            desc: 'Extracts the exact latitude and longitude from the selected park record and queries the Open-Meteo Weather API to render an interactive 7-day forecast widget within the park detail view. Displays daily high/low temperatures, precipitation probability, and intuitive weather condition icons.'
          },
          {
            title: '5. Interactive Trip Planner & Itinerary Builder',
            desc: 'Enables users to create and manage custom trips. Users can assign a trip title, target start and end dates, select one or more parks, and add custom travel notes. Trips are saved to a dedicated "My Adventures" view.'
          },
          {
            title: '6. Smart Gear & Packing Checklist Generator',
            desc: 'When a user adds a park or activity to their trip itinerary, the application dynamically generates a checklist of recommended outdoor gear (e.g., tents and sleeping bags for camping; boots, trekking poles, and hydration packs for hiking). Users can check off packed items, add custom gear items, and delete completed items.'
          },
          {
            title: '7. "Bucket List" / Favorites System',
            desc: 'Users can bookmark any park with a single click on an interactive heart icon. Favorited parks are saved in localStorage, highlighted across the application, and viewable in a filtered "Bucket List" gallery.'
          },
          {
            title: '8. Visited Parks Log & Personal Journal',
            desc: 'Allows users to mark parks as "Visited," record the date of their visit, assign a 1-to-5 star rating, and write personal reflections or travel tips. A progress counter displays how many of the 63 official National Parks the user has visited.'
          },
          {
            title: '9. Direct Mapping & Navigation Launcher',
            desc: 'Utilizes the park\'s latitude and longitude coordinates to generate a dynamic external link to Google Maps / OpenStreetMap, providing immediate access to driving directions and regional topographic maps.'
          },
          {
            title: '10. "Surprise Adventure" (Random Park Generator)',
            desc: 'A discovery feature that randomly selects and highlights an extraordinary US National Park from the dataset with one click, encouraging users to discover lesser-known public lands outside of popular tourist hubs.'
          }
        ].map(
          item =>
            new Paragraph({
              bullet: { level: 0 },
              children: [
                new TextRun({ text: `${item.title}: `, bold: true }),
                new TextRun(item.desc)
              ]
            })
        ),

        // 4. Wireframes
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '4. Wireframes',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'A. Desktop View Wireframe\n', bold: true }),
            new TextRun(
              'The desktop layout features a persistent top navigation bar, a prominent hero section with search controls, a sticky sidebar containing faceted multi-select filters, and a flexible 3-column responsive card grid. The detail view opens as a centered modal with tabbed content navigation.'
            )
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({
              font: 'Consolas',
              size: 16,
              text:
`+-------------------------------------------------------------------------------+
|  [LOGO] TrailBlazer        Explore Parks   |   My Itineraries   |   Bucket List(3)|
+-------------------------------------------------------------------------------+
|                                                                               |
|       FIND YOUR NEXT ADVENTURE IN AMERICA'S NATIONAL PARKS                    |
|       [ Search by park name or keyword...                ] [ Search ]         |
|                                                                               |
+----------------------+--------------------------------------------------------+
| FILTERS              |  Showing 42 Parks Matching Selection                   |
|                      |  Sort by: [ Name (A-Z) v ]       [ Surprise Me! ]      |
| State / Territory:   +--------------------+--------------------+--------------+
| [ All States       v]| [IMG: Yellowstone ]| [IMG: Zion         ]| [IMG: Acadia ]|
|                      | Yellowstone Nat.   | Zion National Park | Acadia Park  |
| Activities:          | State: WY, MT, ID  | State: UT          | State: ME    |
| [X] Camping          | Fees: $35/vehicle  | Fees: $35/vehicle  | Fees: $30/veh|
| [X] Hiking           | [Details] [Fav <3] | [Details] [Fav <3] | [Details]... |
| [ ] Climbing         +--------------------+--------------------+--------------+
| [ ] Kayaking         | [IMG: Yosemite    ]| [IMG: Grand Canyon]| [IMG: Glacier|
| [ ] Wildlife Watching| Yosemite Park      | Grand Canyon Park  | Glacier Park |
|                      | State: CA          | State: AZ          | State: MT    |
| Designation:         | Fees: $35/vehicle  | Fees: $35/vehicle  | Fees: $35/veh|
| (o) All  ( ) Nat Park| [Details] [Fav <3] | [Details] [Fav <3] | [Details]... |
+----------------------+--------------------+--------------------+--------------+
|                                                                               |
|  [ MODAL OVERLAY: PARK DETAIL VIEW ]                                          |
|  +-------------------------------------------------------------------------+  |
|  | Yellowstone National Park                                    [ Close X ]|  |
|  | [ Image Carousel < Prev | Next > ]                                      |  |
|  | Tabs: [ Overview ]  [ Fees & Hours ]  [ 7-Day Weather ]  [ Packing List ]|  |
|  | ----------------------------------------------------------------------- |  |
|  | 7-Day Forecast (Open-Meteo API):                                        |  |
|  | Mon: 68°F / 42°F (Sunny)    | Tue: 65°F / 40°F (Partly Cloudy)          |  |
|  | Wed: 58°F / 35°F (Rain 40%) | Thu: 62°F / 38°F (Clear)                  |  |
|  | [ + Add to Itinerary ]         [ Open Navigation Directions ]            |  |
|  +-------------------------------------------------------------------------+  |
+-------------------------------------------------------------------------------+`
            })
          ]
        }),
        new Paragraph({
          spacing: { before: 200 },
          children: [
            new TextRun({ text: 'B. Mobile View Wireframe\n', bold: true }),
            new TextRun(
              'The mobile view adapts into a single-column, thumb-accessible interface. The navigation collapses into a slide-out drawer, filters expand through a collapsible accordion button, cards display full width with touch-friendly buttons, and modals occupy the full viewport with fixed bottom actions.'
            )
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({
              font: 'Consolas',
              size: 16,
              text:
`+------------------------------------+
| [=] TrailBlazer           [<3 (3)] |
+------------------------------------+
|  Find Your Adventure               |
|  [ Search parks...         ] [Go]  |
|  [ v Filter by State & Activity  ] |
|  [ * Surprise Adventure          ] |
+------------------------------------+
|  PARKS (42)                        |
+------------------------------------+
| +--------------------------------+ |
| | [      Park Photo Image      ] | |
| | Yellowstone National Park      | |
| | Location: WY, MT, ID           | |
| | Fee: $35 per vehicle           | |
| | [ Details ]        [ <3 Save ] | |
| +--------------------------------+ |
| +--------------------------------+ |
| | [      Park Photo Image      ] | |
| | Zion National Park             | |
| | Location: UT                   | |
| | Fee: $35 per vehicle           | |
| | [ Details ]        [ <3 Save ] | |
| +--------------------------------+ |
+------------------------------------+
| [ FULL-SCREEN MOBILE DETAIL MODAL] |
| +--------------------------------+ |
| | <-- Back       Yellowstone NP  | |
| | [ Photo Carousel ]             | |
| | Description & Highlights       | |
| | Operating Hours & Entrance Fee | |
| | 7-Day Weather Forecast:        | |
| |   Mon: 68°/42° (Sunny)         | |
| |   Tue: 65°/40° (Partly Cloudy) | |
| | [ + Add to My Trip Itinerary ] | |
| | [ Get Google Maps Directions ] | |
| +--------------------------------+ |
+------------------------------------+
| Bottom Nav: [Explore] [Trip] [<3]  |
+------------------------------------+`
            })
          ]
        }),

        // 5. External Data Sources
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '5. External Data Sources',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun(
              'TrailBlazer utilizes two (2) third-party external REST API services. Neither service is OpenWeatherMap, fulfilling all course constraints.'
            )
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: '1. Primary API: National Park Service (NPS) API\n', bold: true }),
            new TextRun('• Endpoint: https://developer.nps.gov/api/v1/parks\n'),
            new TextRun('• Auth: Free API Key via header or query parameter\n'),
            new TextRun('• Format: JSON (rich array with >14 attributes per element)\n'),
            new TextRun('• Key Attributes Returned: id, fullName, parkCode, description, states, latitude, longitude, activities [{id, name}], topics, entranceFees [{cost, description, title}], operatingHours [{standardHours, exceptions}], images [{url, altText, caption, credit}], weatherInfo, designation.')
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: '2. Secondary API: Open-Meteo Weather Forecast API\n', bold: true }),
            new TextRun('• Endpoint: https://api.open-meteo.com/v1/forecast\n'),
            new TextRun('• Auth: 100% Free, no API key required, full CORS support\n'),
            new TextRun('• Format: JSON\n'),
            new TextRun('• Usage: Uses park coordinates (latitude & longitude) from NPS API to query a 7-day daily forecast.\n'),
            new TextRun('• Key Attributes Returned: daily.time, daily.weathercode, daily.temperature_2m_max, daily.temperature_2m_min, daily.precipitation_probability_max, daily.windspeed_10m_max.')
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Data Stored in Browser (localStorage):\n', bold: true }),
            new TextRun('• trailblazer_favorites: Array of saved park code strings\n'),
            new TextRun('• trailblazer_trips: Array of trip planning objects with dates, notes, and activity gear checklist\n'),
            new TextRun('• trailblazer_visited: Array of visited park journals with visit date, 1-5 star rating, and review text\n'),
            new TextRun('• trailblazer_preferences: User settings (e.g., Fahrenheit vs Celsius units).')
          ]
        }),

        // 6. Initial Module List
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '6. Initial Module List',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun(
              'The application follows a modular architecture organized into semantic HTML views, scoped CSS sheets, and ES Module JavaScript classes:'
            )
          ]
        }),
        ...[
          { name: 'index.html', desc: 'Main discovery portal containing header, search & filter controls, park grid container, empty state, and modal wrapper.' },
          { name: 'itinerary.html', desc: 'Secondary dashboard for trip itinerary planning, bucket list favorites, and the visited parks journal.' },
          { name: 'src/css/main.css', desc: 'Global design tokens (CSS variables), CSS resets, base typography, responsive grid/flex layout, header and footer.' },
          { name: 'src/css/components.css', desc: 'Component styling for park cards, filter tags, badges, buttons, form controls, and star ratings.' },
          { name: 'src/css/modal.css', desc: 'Styling for accessible modal backdrop, responsive dialog sizing, image carousel, and weather widgets.' },
          { name: 'src/css/animations.css', desc: 'Keyframe transitions for modal zoom/fade, card hover elevations, loading spinners, and skeleton loaders.' },
          { name: 'src/js/main.js', desc: 'Main entry controller for index.html; initializes components, search/filter listeners, and random park feature.' },
          { name: 'src/js/itineraryPage.js', desc: 'Controller for itinerary.html; manages trip creation forms, rendering saved trips, and journal updates.' },
          { name: 'src/js/ParkService.mjs', desc: 'Data access module for NPS API; handles fetch requests, query parameters, debouncing, and in-memory caching.' },
          { name: 'src/js/WeatherService.mjs', desc: 'Data access module for Open-Meteo API; translates coordinates into 7-day weather forecasts and condition icons.' },
          { name: 'src/js/Storage.mjs', desc: 'Centralized localStorage utility handling read, write, and deletion of favorites, trips, and visited journals.' },
          { name: 'src/js/ParkList.mjs', desc: 'UI component class that dynamically renders park cards into the grid container and manages empty states.' },
          { name: 'src/js/ParkDetails.mjs', desc: 'UI component class managing the detailed modal dialog, photo carousel, tab switching, and weather widgets.' },
          { name: 'src/js/PackingList.mjs', desc: 'Logic module generating activity-based gear checklists and managing item completion states.' },
          { name: 'src/js/utils.mjs', desc: 'Reusable utilities including DOM template helpers, debounce functions, alert toasts, and date formatters.' }
        ].map(
          mod =>
            new Paragraph({
              bullet: { level: 0 },
              children: [
                new TextRun({ text: `${mod.name}: `, bold: true }),
                new TextRun(mod.desc)
              ]
            })
        ),

        // 7. Graphic Identity
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '7. Graphic Identity',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Color Scheme:\n', bold: true }),
            new TextRun('• Evergreen Forest (#1B4332): Primary brand color for header, primary buttons, and major headings.\n'),
            new TextRun('• Sage Green (#40916C): Secondary brand color for filter tags, badge backgrounds, and secondary buttons.\n'),
            new TextRun('• Trail Amber (#D4A373): Accent color for star ratings, highlight icons, bookmark hearts, and callouts.\n'),
            new TextRun('• Granite Slate (#1F2421): High-contrast neutral dark color for body copy and headings.\n'),
            new TextRun('• Mountain Mist (#F4F6F4): Neutral light background for pages and inputs.\n'),
            new TextRun('• Clean Snow (#FFFFFF): Card surfaces, modal background, and clean contrast surfaces.\n'),
            new TextRun('• Canyon Coral (#BC4749): Danger/alert color for park closures, error toasts, and deletion buttons.')
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Typography:\n', bold: true }),
            new TextRun('• Headings: Montserrat (Weights: 600 Semi-Bold, 700 Bold). Modern geometric outdoor signage aesthetic.\n'),
            new TextRun('• Body Text: Open Sans or Inter (Weights: 400 Regular, 600 Semi-Bold). Superior readability on mobile screens.')
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Application Icon:\n', bold: true }),
            new TextRun(
              'A circular outdoor emblem badge featuring a crisp silhouette of two evergreen pine trees in Evergreen Forest (#1B4332) standing in front of two overlapping angular mountain peaks in Sage Green (#40916C). A warm rising sun arc in Trail Amber (#D4A373) crowns the mountain valley against a Mountain Mist circular sky. Designed as an SVG vector and exported as 32x32 favicon.ico and mobile touch icon.'
            )
          ]
        }),

        // 8. Schedule
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '8. Schedule (Weeks 5 through 7)',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Week 05: Core Architecture, API Integration & Search/Filter Engine\n', bold: true }),
            new TextRun('• Mon-Tue: Initialize repository, Vite config, folder structure, HTML scaffolding, and CSS design tokens.\n'),
            new TextRun('• Wed-Thu: Implement ParkService.mjs with NPS API queries; build ParkList.mjs dynamic card rendering.\n'),
            new TextRun('• Fri-Sat: Implement debounced search and state/activity multi-criteria filtering logic.\n'),
            new TextRun({ text: 'Deliverables: ', bold: true }),
            new TextRun('Operational home page pulling live data from NPS API with functional search, filters, and responsive card grid.')
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Week 06: Secondary API, Detail Modal, Weather Integration & Itinerary\n', bold: true }),
            new TextRun('• Mon-Tue: Build ParkDetails.mjs modal with image carousel, entrance fee tables, and operating hours.\n'),
            new TextRun('• Wed-Thu: Implement WeatherService.mjs with Open-Meteo API to render 7-day weather forecasts in modal.\n'),
            new TextRun('• Fri-Sat: Implement Storage.mjs for localStorage, build itinerary.html trip planner and PackingList.mjs checklist.\n'),
            new TextRun({ text: 'Deliverables: ', bold: true }),
            new TextRun('Complete park detail modal with live weather integration, working bucket list favorites, and trip itinerary dashboard.')
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Week 07: Polish, Animations, Visited Journal, Validation & Deployment\n', bold: true }),
            new TextRun('• Mon-Tue: Implement Visited Parks journal with star ratings and "Surprise Adventure" random park discovery.\n'),
            new TextRun('• Wed-Thu: Add CSS keyframe animations (modal zoom/fade, hover lifts, skeleton loaders, toast notifications).\n'),
            new TextRun('• Fri-Sat: ESLint zero-error validation, Lighthouse audit (>90 score), Netlify deployment, and final report.\n'),
            new TextRun({ text: 'Deliverables: ', bold: true }),
            new TextRun('Fully deployed, responsive, error-free web application meeting all requirements with live URL and report.')
          ]
        }),

        // 9. Trello Board
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '9. Project Planning (Trello Board)',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Trello Board Link: ', bold: true }),
            new TextRun('https://trello.com/b/wdd330-trailblazer-project-board (public board)\n'),
            new TextRun('The Trello board is configured with the following organized lists and task cards:\n'),
            new TextRun('• List 1: Product Backlog & User Stories (6 user story cards covering search, weather, planning, and journal)\n'),
            new TextRun('• List 2: Sprint 1 - Week 05 (7 technical cards for repo setup, CSS grid, ParkService, ParkList, and filters)\n'),
            new TextRun('• List 3: Sprint 2 - Week 06 (8 technical cards for modal, Open-Meteo weather API, localStorage, and itinerary)\n'),
            new TextRun('• List 4: Sprint 3 - Week 07 (7 technical cards for visited journal, CSS animations, ESLint, and Netlify deployment)\n'),
            new TextRun('• List 5: In Progress (active development sprint items)\n'),
            new TextRun('• List 6: Testing & Review (verification and lint validation)\n'),
            new TextRun('• List 7: Done (completed deliverables)')
          ]
        }),

        // 10. Challenges
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [
            new TextRun({
              text: '10. Anticipated Challenges & Mitigation Strategies',
              bold: true,
              size: 28,
              color: '1B4332'
            })
          ]
        }),
        new Paragraph({
          bullet: { level: 0 },
          children: [
            new TextRun({ text: '1. Inconsistent and Missing API Data: ', bold: true }),
            new TextRun(
              'Some park records lack entrance fees, operating hours, or images. Mitigation: Defensive coding in ParkService.mjs with fallback placeholder imagery, "Free / Inquire at gate" labels, and standard default operating notices.'
            )
          ]
        }),
        new Paragraph({
          bullet: { level: 0 },
          children: [
            new TextRun({ text: '2. Asynchronous Multi-API Coordination: ', bold: true }),
            new TextRun(
              'Weather forecasts depend on coordinates extracted from the primary NPS API. Mitigation: Decoupled service calls, lazy-loading weather only when the modal opens, with independent try/catch error handling and skeleton loading indicators.'
            )
          ]
        }),
        new Paragraph({
          bullet: { level: 0 },
          children: [
            new TextRun({ text: '3. Client-Side State Synchronization: ', bold: true }),
            new TextRun(
              'Keeping favorites and itineraries in sync across multi-page views without page reloads. Mitigation: Centralized Storage.mjs module that dispatches custom window events (trailblazer-storage-update) to update UI badge counters reactively.'
            )
          ]
        }),
        new Paragraph({
          bullet: { level: 0 },
          children: [
            new TextRun({ text: '4. Mobile Viewport Density: ', bold: true }),
            new TextRun(
              'Fitting dense weather charts, photo galleries, and filter controls on mobile screens. Mitigation: Progressive disclosure with collapsible filter drawers, tabbed modal panels, and horizontal touch-scrolling cards.'
            )
          ]
        })
      ]
    }
  ]
});

// Write to DOCX
Packer.toBuffer(doc).then(buffer => {
  const outputPath = path.join(__dirname, 'wdd330-final-project-proposal.docx');
  fs.writeFileSync(outputPath, buffer);
  console.log('Successfully generated:', outputPath);
});
