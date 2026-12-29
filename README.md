# Planet Measure Atlas

![Original observatory plate ornament](site/art/plate.svg)

An independent educational atlas comparing all eight planets via two rounded NASA facts: **equatorial diameter in kilometres** and **tropical orbital period in Earth days**. The interactive front page uses no live data requests; it preserves a cited snapshot and derives ratios using those exact input numbers.

## Explore

Select first and second planets independently. The default compares Earth with Jupiter. The receipt calculates B divided by A for diameter and period, plus each diameter divided by Earth's. In linear view circle diameters share the same scale, with Jupiter's equatorial diameter corresponding to 200 diagram units. It is not a photograph or a map; the two circle centres are arbitrary. In logarithmic view the markers are equal-sized and their positions encode log10 of diameter rather than physical circle size. It is not a distance or orbital map.

The catalogue is independently filterable into inner and outer four planets and sortable by diameter or tropical period ascending, or by the standard planet order. Filtering does not replace comparison targets. Swap exchanges A and B and reverses both ratios; Reset restores Earth/Jupiter, linear mode and all eight in source order.

| Planet | Equatorial diameter (km) | Tropical orbital period (Earth days) |
| --- | ---: | ---: |
| Mercury | 4,879 | 88.0 |
| Venus | 12,104 | 224.7 |
| Earth | 12,756 | 365.2 |
| Mars | 6,792 | 687.0 |
| Jupiter | 142,984 | 4,331 |
| Saturn | 120,536 | 10,747 |
| Uranus | 51,118 | 30,589 |
| Neptune | 49,528 | 59,800 |

Source: [NASA NSSDCA Planetary Fact Sheet, metric](https://nssdc.gsfc.nasa.gov/planetary/factsheet/), last updated 13 November 2026, consulted 29 December 2026. [Official definitions](https://nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_notes.html), last updated 20 December 2021, identify diameter as equatorial and the planet period as tropical. Moon and Pluto were excluded. These are rounded/source snapshot values, not more precise sidereal orbital periods or mean diameters. 

```text
Fixed eight row NASA snapshot
              |
       Independent selectors
        /                  \
  A/B receipt        Circle or log scale
              |
    Source catalogue (separate filter/sort)
```

## Source and testing

- `site/model.mjs`: immutable rows, ratio and scale transforms.
- `site/app.mjs`: native controls, actual SVG geometry and accessible numeric table.
- `site/art/plate.svg`, `site/style.css`: original editorial observatory artwork.
- `tests/model.test.mjs`: exact source rows, inverse transform checks across all 64 ordered pairs, nine catalogue configurations.
- `tests/browser.cjs`: four widths and both motion modes, actual native comparisons, scale geometry, swap/equal targets, filtering, reset and missing route.
- Pinned Pages and CodeQL workflows.

See [Model](docs/MODEL.md), [Provenance](docs/PROVENANCE.md), [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md), [Security](SECURITY.md), [Contributing](CONTRIBUTING.md) and [Support](SUPPORT.md).

Serve `site` statically with JavaScript module MIME support; there are no runtime packages or external runtime calls. Run npm test using Node 24. Browser tests are test-only with pinned Playwright and existing Chrome. The source candidate passed in-memory 512 independent numeric inverses across all pairs and all nine catalogue configurations; [Hosted native/browser tests and Pages deployment](https://github.com/brajesh31-dev/planet-measure-atlas/actions/runs/52455076296) and [CodeQL](https://github.com/brajesh31-dev/planet-measure-atlas/actions/runs/52455076200) passed on 29 December 2026. The [live atlas](https://brajesh31-dev.github.io/planet-measure-atlas/) independently demonstrated the displayed NASA source values, linear circle radii, exact log markers, swap, identical targets, independent catalogue sort, and Reset. See [the recorded verification](docs/TESTING.md). No package or license distribution.