// Our own model lists, for the makes the vPIC lookup gets wrong.
//
// vPIC (src/lib/vehicle-inquiry.ts) is a US register. It has no cars, or the
// wrong vehicles, for these makes: BYD came back as buses, Geely as
// motorcycles, MG and Nio as trailers and golf carts (it matches part of a
// name), and Chery, Jaecoo, Omoda and Xpeng as nothing at all. A make listed
// here never reaches vPIC, on either inquiry form.
//
// Every model was read on the manufacturer's own site on 23 December 2026
// (BYD, Chery, Geely, MG, Omoda and Jaecoo: Australia and UK; Xpeng and Zeekr:
// Australia, UK and Europe; Nio: nio.com), or is one of our own car pages.
// Models shown only as "coming soon" are left out. The form always lets the
// customer type a model that is not here.
//
// The models on /import-chinese-rhd-cars keep the exact spelling of their car
// page, so that page's prefill lands on an option; chinese-cars.test.ts checks.

export const MAKE_MODELS: Readonly<Record<string, readonly string[]>> = {
  BYD: [
    "Atto 1",
    "Atto 2",
    "Atto 3",
    "Atto 3 EVO",
    "Dolphin",
    "Dolphin Surf",
    "Seal",
    "Seal 6",
    "Sealion 5",
    "Sealion 6",
    "Sealion 7",
    "Sealion 8",
    "Shark 6",
    "TiTAN 7 DM (Ti7)",
  ],
  Chery: [
    "C5",
    "C5 Hybrid",
    "E5",
    "Stockman",
    "Tiggo 4",
    "Tiggo 4 Hybrid",
    "Tiggo 7",
    "Tiggo 7 Super Hybrid",
    "Tiggo 8",
    "Tiggo 8 Super Hybrid",
    "Tiggo 9 Super Hybrid",
  ],
  Geely: ["EX2", "EX5", "Monjaro EM-i", "Starray EM-i"],
  Jaecoo: ["J5", "J5 EV", "J5 Hybrid", "J7", "J7 SHS", "J8", "J8 SHS"],
  MG: [
    "Cyberster",
    "HS",
    "HS Hybrid",
    "HS PHEV",
    "IM5",
    "IM6",
    "MG3",
    "MG3 Hybrid",
    "MG4 EV",
    "MG4 EV Urban",
    "MG7",
    "MGS5 EV",
    "MGS6 EV",
    "MGS9 PHEV",
    "MGU9",
    "QS",
    "ZS",
    "ZS Hybrid",
  ],
  Nio: [
    "EC6",
    "EC7",
    "ES6",
    "ES7",
    "ES8",
    "ES9",
    "ET5",
    "ET5 Touring",
    "ET7",
    "ET9",
    "Firefly",
  ],
  Omoda: ["C9 SHS", "E5", "Omoda 5", "Omoda 5 SHS-H", "Omoda 7", "Omoda 9"],
  Xpeng: ["G6", "G9", "G9L", "L03", "P7+", "X9"],
  Zeekr: ["001", "009", "7GT", "7X", "9X", "X"],
};
