# README

Convert Finanztip comparison from JSON to Markdown



## Usage

- save JSON from request to `https://calc-comparison-table.finanztip.de/api/v1/comparison-table/<identifier>/1?`
- pipe to script

```sh
cat data.json | deno task run > data.md
```
