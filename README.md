# Tile Tally

Estimate bathroom tile quantities and costs in Australian dollars. Enter measurements, deduct openings and set the box coverage and price for each tile type. Copy the shopping list for a supplier or print it for a site visit.

## Try it

Download [index.html](index.html) and open the saved file in a browser that runs JavaScript. Some file preview apps only show the page without running the calculator. Everything is contained in that file. No account, server, analytics, network requests or build step is required.

1. Set the length and width in metres. Turn off any surface you are leaving untiled.
2. For walls, enter the height to be tiled and the total area to exclude in square metres. For a half-height wall, only deduct the part of each opening inside the tiled area.
3. Use the box label for coverage and the price **per box**. Enter zero to calculate quantities without a price.
4. Adjust waste for the layout. Check the separate box counts before ordering. Copy the result before closing or reloading the page. Entries are held in memory.

## Worked example

For a 3 m × 2 m room with 2.4 m tiled walls, a 1.8 m² door opening and 10% waste, the estimate comes to **26 boxes for A$975**.

| Surface | Net area | With waste | Coverage per box | Boxes | Price per box | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Floor | 6 m² | 6.6 m² | 1.44 m² | 5 | $48 | $240 |
| Walls | 22.2 m² | 24.42 m² | 1.2 m² | 21 | $35 | $735 |

Each product is rounded up to whole boxes separately. If the same product is used for both surfaces, sharing spare tiles could reduce the order. The sketch is illustrative. It does not model cuts, joints, niches or the location of openings. The estimate assumes a rectangular room, four walls and a complete floor. Confirm the final order with your tiler. Labour, adhesive, grout and delivery are excluded.

## Development

Use Node.js 22 or newer. No packages to install.

```sh
node build.js
node --test
```

Edit src/page.html for the interface or src/estimate.js for the calculations. Rebuild and include the generated index.html in your changes. The tests cover the example, rounding, separate products, bad inputs, file consistency and simulated UI events. They do not check visual layout or printing.

For a manual check, disable wall tiles and look for $240. Disable both surfaces and check that copying is disabled. Reset, enter 24 m² of deductions and check for an error. Reset again and try copying the list and printing on a narrow screen and a desktop.

## Contributing

For a calculation issue, include the measurements, pack details and expected result using fictional examples. Leave out personal information and customer documents. For a fix, include a regression test and run the commands above.

Released under the [MIT licence](LICENSE).
