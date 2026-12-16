# Variable-data codes

VariableDataTag displays six numbered sections and a master reference below the claim ticket photograph. Names and references are fictional. Only the scannable codes use SVG assets.

Run `npm run images:variable-ticket` after changing `ticketExamples.json`. The build script uses bwip-js to generate ECC 200 Data Matrix SVGs encoding `number/reference-piece` for each section and `number/reference` for the master stub. Code 128 and QR SVGs encode the same master reference for the format comparison. No barcode encoder is loaded in the browser. Keep the root original as the design reference.
