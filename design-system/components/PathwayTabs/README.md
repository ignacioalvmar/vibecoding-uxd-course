# PathwayTabs

The three ways into one unit: Watch, Explore, Master. Same idea, three ways in, so the tabs are equal in width, weight and colour; only the active one is lifted onto paper-raised and carries the `marker` index tab on its top edge.

## Use
- Place directly under the unit title. The unit number and title stay above the tabs and never change when the tab changes: that is what says "same idea".
- Give each tab a plain meta line in `ui-sm`: time for Watch, step count for Explore, checks for Master. No percentages here.
- Order is fixed: Watch, Explore, Master. Never rename, recolour or hide one.

## Consumer provides
`active` or `defaultActive`, `onChange`, and `meta` strings. Panels are yours: render them below with `role="tabpanel"`.

## Accessibility
Implements the ARIA tabs pattern: arrow keys move between tabs, only the active tab is in the tab order.
