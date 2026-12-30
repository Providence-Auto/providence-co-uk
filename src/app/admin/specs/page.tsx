"use client";

import {
  Armchair,
  CalendarClock,
  ExternalLink,
  Eye,
  Globe,
  Hash,
  Info,
  Layers,
  Link2,
  Loader2,
  Newspaper,
  Palette,
  Plus,
  Printer,
  Save,
  Settings2,
  ShieldCheck,
  Tag,
  Trash2,
  Zap,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
// Actions & Components
import type { AuctionSheetTranslation } from "@/actions/auction-sheet-actions";
import { getSpecDossierById, saveSpecDossier } from "@/actions/spec-actions";
import { AuctionListingEditor } from "@/components/admin/AuctionListingEditor";
import { SpecSheetExportDialog } from "@/components/admin/SpecSheetExportDialog";
import { DestinationEditor } from "@/components/DestinationEditor";
import { GradeEditor, SteeringOptionsEditor } from "@/components/GradeEditor";
import { SpecSection } from "@/components/SpecSection";
import { Badge } from "@/components/ui/badge";
// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FEATURED_DESTINATION_LIMIT } from "@/config/destinations";
import {
  parseTags,
  slugifyTag,
  TAG_BASE_PATH,
  TAG_COLLECTIONS,
} from "@/config/vehicle-tags";
import {
  type AuctionListing,
  auctionSlug,
  parseAuctionListing,
} from "@/lib/auction-listing";
import { autoSlug } from "@/lib/dossier-slug";
import { getPresignedUrls } from "@/lib/file-actions";
import {
  AUCTION_CARS_PATH,
  B2B_GALLERY_PATH,
  dealerCarPath,
  isAuctionListing,
  onDealer,
  onRetail,
  parseListingAudience,
} from "@/lib/listing-audience";
import { CAR_MAKES, getLogoFilename } from "@/lib/logo-utils";
import {
  galleryPathForDossier,
  isLiveStatus,
  parseSteeringOptions,
} from "@/lib/vehicle";
import {
  colorLabel,
  emptyColor,
  parseColors,
  swatchStyle,
  type VehicleColor,
} from "@/lib/vehicle-colors";
import {
  cleanDestinationsForSave,
  defaultDestinationSlugs,
  parseDestinationSlugs,
} from "@/lib/vehicle-destinations";
import {
  cleanGradesForSave,
  emptyGrade,
  parseGrades,
  type VehicleGrade,
} from "@/lib/vehicle-grades";
import { MOTORCYCLE_MAKES } from "@/lib/vehicle-type";

// Full Country List for the Datalist
const COUNTRIES = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Côte d'Ivoire",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo (Congo-Brazzaville)",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czechia (Czech Republic)",
  "Democratic Republic of the Congo",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  'Eswatini (fmr. "Swaziland")',
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Holy See",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar (formerly Burma)",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine State",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States of America",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe",
];

const R2_PUBLIC_URL =
  process.env.NEXT_PUBLIC_R2_PUBLIC_URL ||
  "https://pub-0c6552f09f244121ac51914a1f782578.r2.dev";

// --- REPLACE YOUR CURRENT initialSpecData WITH THIS DESIGNATED TYPE STRUCTURE ---

interface PriceEntry {
  country: string;
  currency: string;
  amount: number;
  type: string;
}

interface CustomDataEntry {
  label: string;
  value: string;
}

interface ValuePointEntry {
  title: string;
  description: string;
}

interface SpecDataType {
  make: string;
  model: string;
  year: string;
  trim: string;
  condition: string;
  mileage: string;
  countryOfOrigin: string;
  builtIn: string;
  /** Typed as text; the save action turns it into whole kilograms. */
  grossWeightKg: string;
  engineConfig: string;
  displacement: string;
  pricing: PriceEntry[];
  maxPower: string;
  maxTorque: string;
  transmission: string;
  heroImageUrl: string; // Add this
  fuelSystem: string;
  upholstery: string;
  infotainment: string;
  slug: string;
  notes: string;
  emissions: string;
  steering: string;
  status: string;
  /** Marks the model as coming soon rather than available to order today. */
  isUpcoming: boolean;
  expectedAvailability: string;
  /** Slug of the /latest-news announcement this model launched in. */
  newsSlug: string;
  customData: CustomDataEntry[];
  valuePoints: ValuePointEntry[];
  /** "b2c" or "b2b" — B2B also lists the car on /b2b/gallery and exports the dealer PDF. */
  audience: string;
  /** "car" or "motorcycle" — decides the public URL and which listings it joins. */
  vehicleType: string;
}

const initialSpecData: SpecDataType = {
  audience: "b2c",
  vehicleType: "car",
  make: "",
  model: "",
  year: "",
  trim: "",
  condition: "New",
  mileage: "",
  countryOfOrigin: "Japan",
  builtIn: "",
  grossWeightKg: "",
  engineConfig: "",
  heroImageUrl: "",
  displacement: "",
  pricing: [],
  maxPower: "",
  maxTorque: "",
  transmission: "",
  fuelSystem: "Petrol",
  slug: "",
  upholstery: "",
  infotainment: "",
  notes: "",
  emissions: "",
  steering: "RHD",
  status: "Draft",
  isUpcoming: false,
  expectedAvailability: "",
  newsSlug: "",
  customData: [],
  valuePoints: [],
};

/**
 * One palette editor — used twice, for exterior paint and interior trim.
 * Rows are edited in place: name, primary swatch, and (when two-tone) a
 * secondary swatch plus its own name so the lead reads "Sonic Grey / Black
 * roof" rather than an ambiguous "two-tone".
 *
 * Each row can also be linked to one of the dossier's photographs, so picking
 * that swatch on the car page swaps the gallery to the car in that finish.
 */
function ColorPaletteEditor({
  title,
  description,
  colors,
  onChange,
  onAdd,
  onRemove,
  namePlaceholder,
  secondaryPlaceholder,
  images,
}: {
  title: string;
  description: string;
  colors: VehicleColor[];
  onChange: (index: number, patch: Partial<VehicleColor>) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
  namePlaceholder: string;
  secondaryPlaceholder: string;
  /** The dossier's gallery, in order — `imageIndex` points into this. */
  images: string[];
}) {
  return (
    <div className="space-y-4">
      <div>
        <Label className="font-bold text-lg">{title}</Label>
        <p className="text-sm text-zinc-500 mt-1">{description}</p>
      </div>

      <div className="p-6 bg-zinc-50 rounded-[2.5rem] border border-zinc-200 space-y-4">
        {colors.length === 0 && (
          <p className="text-zinc-500 text-sm italic px-1">
            No colours added yet. Customers will see a free-text colour field on
            the inquiry form instead.
          </p>
        )}

        {colors.map((color, index) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: rows are positional and freely reorderable by add/remove; no stable id exists
            key={index}
            className="bg-white rounded-[1.75rem] border border-black/5 p-5 space-y-4"
          >
            <div className="flex items-start gap-4">
              {/* Live preview of exactly what the customer will see. */}
              <div
                className="h-12 w-12 shrink-0 rounded-full border border-black/10 shadow-inner"
                style={swatchStyle(color)}
                aria-hidden="true"
              />

              <div className="flex-1 grid sm:grid-cols-[1fr_auto] gap-3 items-start">
                <Input
                  value={color.name}
                  onChange={(e) => onChange(index, { name: e.target.value })}
                  placeholder={namePlaceholder}
                  className="h-11 rounded-xl bg-zinc-50 border-transparent focus:bg-white transition-feedback"
                />
                <input
                  type="color"
                  aria-label={`${title} primary swatch`}
                  value={color.hex}
                  onChange={(e) => onChange(index, { hex: e.target.value })}
                  className="h-11 w-16 rounded-xl border border-zinc-200 bg-white p-1 cursor-pointer"
                />
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onRemove(index)}
                aria-label={`Remove ${color.name || "colour"}`}
                className="shrink-0 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-xl"
              >
                <Trash2 size={16} />
              </Button>
            </div>

            <div className="pl-16 space-y-3">
              <button
                type="button"
                onClick={() =>
                  onChange(index, { isDualTone: !color.isDualTone })
                }
                aria-pressed={color.isDualTone === true}
                className="inline-flex items-center gap-2.5 text-xs font-bold text-zinc-600 hover:text-black transition-colors"
              >
                <span
                  className={`h-4 w-7 shrink-0 rounded-full p-0.5 transition-colors ${
                    color.isDualTone ? "bg-sky-500" : "bg-zinc-300"
                  }`}
                >
                  <span
                    className={`block h-3 w-3 rounded-full bg-white transition-transform duration-(--pa-spring-snappy-duration) ease-(--pa-spring-snappy) ${
                      color.isDualTone ? "translate-x-3" : "translate-x-0"
                    }`}
                  />
                </span>
                Dual tone
              </button>

              {color.isDualTone && (
                <div className="grid sm:grid-cols-[1fr_auto] gap-3 items-start">
                  <Input
                    value={color.secondaryName || ""}
                    onChange={(e) =>
                      onChange(index, { secondaryName: e.target.value })
                    }
                    placeholder={secondaryPlaceholder}
                    className="h-11 rounded-xl bg-zinc-50 border-transparent focus:bg-white transition-feedback"
                  />
                  <input
                    type="color"
                    aria-label={`${title} secondary swatch`}
                    value={color.hex2 || "#f5f5f5"}
                    onChange={(e) => onChange(index, { hex2: e.target.value })}
                    className="h-11 w-16 rounded-xl border border-zinc-200 bg-white p-1 cursor-pointer"
                  />
                </div>
              )}

              {/* Link this finish to the photograph that shows it. Optional —
                  most of a factory palette has no matching shot, and an
                  unlinked swatch simply stays non-interactive on the car page
                  rather than showing the car in the wrong colour. */}
              {images.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
                    Linked photo
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onChange(index, { imageIndex: undefined })}
                      aria-pressed={color.imageIndex === undefined}
                      className={`h-12 px-3 rounded-lg border-2 text-[11px] font-bold uppercase tracking-wider transition-feedback ${
                        color.imageIndex === undefined
                          ? "border-black bg-black text-white"
                          : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-400"
                      }`}
                    >
                      None
                    </button>
                    {images.map((img, imgIdx) => (
                      <button
                        // biome-ignore lint/suspicious/noArrayIndexKey: the index IS the stored value
                        key={imgIdx}
                        type="button"
                        onClick={() => onChange(index, { imageIndex: imgIdx })}
                        aria-pressed={color.imageIndex === imgIdx}
                        title={`Link photo ${imgIdx + 1}`}
                        className={`h-12 w-16 rounded-lg overflow-hidden border-2 transition-feedback ${
                          color.imageIndex === imgIdx
                            ? "border-sky-500 ring-2 ring-sky-200"
                            : "border-zinc-200 hover:border-zinc-400"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Photo ${imgIdx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {color.name.trim() && (
                <p className="text-[11px] text-zinc-400 font-medium">
                  Shows as{" "}
                  <span className="text-zinc-600 font-bold">
                    {colorLabel(color)}
                  </span>
                </p>
              )}
            </div>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={onAdd}
          className="w-full h-12 rounded-xl border-dashed border-zinc-300 text-zinc-600 hover:text-black hover:border-zinc-400 bg-white"
        >
          <Plus size={16} className="mr-2" /> Add colour
        </Button>
      </div>
    </div>
  );
}

function SpecBuilderContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const editId = searchParams.get("editId");

  const [pricing, setPricing] = useState<any[]>([]);
  const [newPrice, setNewPrice] = useState({
    country: "",
    currency: "USD",
    amount: "",
    type: "CIF",
  });

  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [isDirty, setIsDirty] = useState(false);
  const isSavingRef = useRef(false);

  // Core Data
  const [specData, setSpecData] = useState(initialSpecData);

  // Tagging Systems
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeature, setNewFeature] = useState("");
  const [searchTags, setSearchTags] = useState<string[]>([]);
  const [newSearchTag, setNewSearchTag] = useState("");
  // Landing-page tags: each one is a public page at /import/<tag>.
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  const [newCustomLabel, setNewCustomLabel] = useState("");
  const [newCustomValue, setNewCustomValue] = useState("");

  const [newValueTitle, setNewValueTitle] = useState("");
  const [newValueDesc, setNewValueDesc] = useState("");

  // Colour palettes. Edited in place (rather than the add-then-commit pattern
  // used for pricing) because a colour is three coupled fields — name, swatch,
  // second swatch — and admins invariably tweak the hex after naming it.
  const [exteriorColors, setExteriorColors] = useState<VehicleColor[]>([]);
  const [interiorColors, setInteriorColors] = useState<VehicleColor[]>([]);

  // Grade ladder and the hands this model can be sourced in. Both are kept
  // out of specData because they are lists edited in place, like the colour
  // palettes above, rather than single scalar fields.
  const [grades, setGrades] = useState<VehicleGrade[]>([]);
  const [steeringOptions, setSteeringOptions] = useState<string[]>(["RHD"]);

  // Destination markets this car is offered into. An ORDERED list of slugs —
  // the order is the ranking the car page renders, so it is never sorted here.
  // A new listing starts on the default markets so no car page goes out
  // without a country selector; the admin re-ranks or trims from there.
  const [destinations, setDestinations] = useState<string[]>(() =>
    defaultDestinationSlugs(["RHD"]),
  );

  // The auction half of an "Auction" listing, and its sheet until the save.
  const [auction, setAuction] = useState<AuctionListing>(() =>
    parseAuctionListing({}),
  );
  const [sheetFile, setSheetFile] = useState<File | null>(null);

  // Image Management State
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const getImageUrl = (path: string) => {
    if (!path) return "";
    if (
      path.startsWith("http://") ||
      path.startsWith("https://") ||
      path.startsWith("blob:")
    )
      return path;
    const base = R2_PUBLIC_URL.replace(/\/$/, "");
    const cleanPath = path.replace(/^\//, "");
    return `${base}/${cleanPath}`;
  };

  useEffect(() => {
    if (editId) {
      const loadDossier = async () => {
        setIsLoading(true);
        // `finally` is what keeps the spinner from becoming permanent: a
        // rejected server action (expired session, redeploy, network blip)
        // would otherwise skip setIsLoading(false) entirely.
        try {
          const res = await getSpecDossierById(editId);
          if (res.success && res.data) {
            // --- ADD THESE INSIDE THE loadDossier useEffect SUCCESS BLOCK ---
            setSpecData((_prev) => ({
              ...res.data,
              heroImageUrl: res.data.heroImageUrl || "",
              // An older listing saved without a slug gets one from its make
              // and model, which is what the server would save anyway.
              slug: res.data.slug || autoSlug(res.data.make, res.data.model),
              condition: res.data.condition || "New",
              mileage: res.data.mileage || "",
              builtIn: res.data.builtIn || "",
              grossWeightKg: res.data.grossWeightKg
                ? String(res.data.grossWeightKg)
                : "",
              customData: res.data.customData || [],
              valuePoints: res.data.valuePoints || [],
              isUpcoming: res.data.isUpcoming === true,
              expectedAvailability: res.data.expectedAvailability || "",
              newsSlug: res.data.newsSlug || "",
              vehicleType: res.data.vehicleType || "car",
              audience: parseListingAudience(res.data.audience),
            }));
            setAuction(parseAuctionListing(res.data.auction));
            setPricing(res.data.pricing || []);
            setFeatures(res.data.features || []);
            setSearchTags(res.data.searchTags || []);
            setTags(parseTags(res.data.tags));
            setExistingImages(res.data.images || []);
            setExteriorColors(parseColors(res.data.exteriorColors));
            setInteriorColors(parseColors(res.data.interiorColors));
            setGrades(parseGrades(res.data.grades));
            // Falls back to the single `steering` column for every dossier
            // authored before this list existed.
            setSteeringOptions(
              parseSteeringOptions(res.data.steeringOptions, res.data.steering),
            );
            // A dossier saved with no markets is prefilled with the defaults,
            // so saving it puts the country selector on its page.
            const savedDestinations = parseDestinationSlugs(
              res.data.destinations,
            );
            setDestinations(
              savedDestinations.length > 0
                ? savedDestinations
                : defaultDestinationSlugs(
                    parseSteeringOptions(
                      res.data.steeringOptions,
                      res.data.steering,
                    ),
                  ),
            );
          } else {
            alert("Dossier not found or error fetching.");
          }
        } catch (err) {
          console.error("[admin/specs] Failed to load dossier:", err);
          alert("Dossier not found or error fetching.");
        } finally {
          setIsLoading(false);
        }
      };
      loadDossier();
    }
  }, [editId]);

  useEffect(() => {
    const handleRouteChange = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      const link = target.closest("a");

      if (link && isDirty && !isSavingRef.current) {
        const confirmed = window.confirm(
          "You have unsaved changes. Are you sure you want to leave this page?",
        );

        if (!confirmed) {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    };

    document.addEventListener("click", handleRouteChange, true);

    return () => {
      document.removeEventListener("click", handleRouteChange, true);
    };
  }, [isDirty]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty && !isSavingRef.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isDirty]);

  const handleAddPrice = () => {
    if (!newPrice.country || !newPrice.amount) return;

    setIsDirty(true);

    setPricing([
      ...pricing,
      { ...newPrice, amount: parseFloat(newPrice.amount) },
    ]);
    setNewPrice({ country: "", currency: "USD", amount: "", type: "CIF" });
  };

  const removePrice = (index: number) => {
    setIsDirty(true);
    setPricing(pricing.filter((_, i) => i !== index));
  };

  // Export asks first whose contact details go on the sheet
  // (SpecSheetExportDialog); the sheet's audience is the listing's switch.
  const handlePrint = () => {
    if (!editId)
      return alert("Please save the dossier first before generating a PDF.");
    setIsExportOpen(true);
  };

  // The slug follows the fields it is built from while it is still the one
  // built from them — never on a live listing, whose URL is out there. An
  // auction car's carries its year, so it never takes the model's own slug.
  const builtSlug = (d: SpecDataType) =>
    isAuctionListing(d.audience) ? auctionSlug(d) : autoSlug(d.make, d.model);
  const followSlug = (prev: SpecDataType, next: SpecDataType) =>
    !isLiveStatus(prev.status) && (!prev.slug || prev.slug === builtSlug(prev))
      ? builtSlug(next)
      : next.slug;

  // What the translated sheet says about the car fills the builder's own
  // fields, but never replaces something already typed.
  const handleTranslated = (d: AuctionSheetTranslation) => {
    setIsDirty(true);
    setSpecData((prev) => {
      const next = {
        ...prev,
        make: prev.make || d.make || "",
        model: prev.model || d.model || "",
        year: prev.year || (d.year ? String(d.year) : ""),
        trim: prev.trim || d.trim || "",
        condition: "Used",
        mileage:
          prev.mileage ||
          (d.mileageKm ? `${d.mileageKm.toLocaleString("en-GB")} km` : ""),
        displacement:
          prev.displacement ||
          (d.displacementCc ? `${d.displacementCc} cc` : ""),
        transmission: prev.transmission || d.transmission || "",
        fuelSystem:
          d.fuel &&
          ["Petrol", "Diesel", "Electric", "Hybrid", "Hydrogen"].includes(
            d.fuel,
          )
            ? d.fuel
            : prev.fuelSystem,
      };
      return { ...next, slug: followSlug(prev, next) };
    });
    if (d.steering === "RHD" || d.steering === "LHD") {
      setSteeringOptions([d.steering]);
    }
    if (d.colour) {
      setExteriorColors((prev) =>
        prev.length > 0 ? prev : [{ ...emptyColor(), name: d.colour ?? "" }],
      );
    }
  };

  const handleInputChange = (
    field: keyof typeof initialSpecData,
    value: string | boolean,
  ) => {
    setIsDirty(true);

    setSpecData((prev) => {
      const next = { ...prev, [field]: value };
      // There is no auction page for a bike.
      if (
        next.vehicleType === "motorcycle" &&
        isAuctionListing(next.audience)
      ) {
        next.audience = "b2c";
      }
      return { ...next, slug: followSlug(prev, next) };
    });
  };

  // --- Colour palette helpers -------------------------------------------
  // Both palettes share one set of handlers, parameterised by which setter to
  // drive, so the exterior and interior editors can't drift apart.
  const updateColor = (
    setter: React.Dispatch<React.SetStateAction<VehicleColor[]>>,
    index: number,
    patch: Partial<VehicleColor>,
  ) => {
    setIsDirty(true);
    setter((prev) =>
      prev.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    );
  };

  const addColor = (
    setter: React.Dispatch<React.SetStateAction<VehicleColor[]>>,
  ) => {
    setIsDirty(true);
    setter((prev) => [...prev, emptyColor()]);
  };

  const removeColor = (
    setter: React.Dispatch<React.SetStateAction<VehicleColor[]>>,
    index: number,
  ) => {
    setIsDirty(true);
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const updateGrade = (index: number, patch: Partial<VehicleGrade>) => {
    setIsDirty(true);
    setGrades((prev) =>
      prev.map((g, i) => {
        if (i !== index) {
          // Marking one grade as the default un-marks the rest — the car page
          // opens on exactly one, so two ticks is not a state to save.
          return patch.isDefault === true ? { ...g, isDefault: false } : g;
        }
        return { ...g, ...patch };
      }),
    );
  };

  const addGrade = () => {
    setIsDirty(true);
    setGrades((prev) => [...prev, emptyGrade()]);
  };

  const removeGrade = (index: number) => {
    setIsDirty(true);
    setGrades((prev) => prev.filter((_, i) => i !== index));
  };

  /** Reorder a grade. The list order is the ladder order on the car page. */
  const moveGrade = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    setGrades((prev) => {
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setIsDirty(true);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setPendingFiles((prev) => [...prev, ...filesArray]);
      setPreviewUrls((prev) => [
        ...prev,
        ...filesArray.map((f) => URL.createObjectURL(f)),
      ]);

      setIsDirty(true);
    }
  };

  const removeExistingImage = (urlToRemove: string) => {
    setIsDirty(true);
    setExistingImages((prev) => prev.filter((url) => url !== urlToRemove));
    // If the removed image was the hero, drop the hero marker so it doesn't
    // point at a deleted image. Save will re-pick a valid hero on its own.
    setSpecData((prev) =>
      prev.heroImageUrl === urlToRemove ? { ...prev, heroImageUrl: "" } : prev,
    );
  };

  const removePendingFile = (index: number) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  // --- Tag Helpers to prevent empty or duplicate tags ---
  const handleAddFeature = () => {
    const val = newFeature.trim();
    if (val && !features.includes(val)) setFeatures([...features, val]);
    setNewFeature("");
  };

  const handleAddSearchTag = () => {
    const val = newSearchTag.trim().toLowerCase();
    if (val && !searchTags.includes(val)) setSearchTags([...searchTags, val]);
    setNewSearchTag("");
  };

  const addTag = (raw: string) => {
    const slug = slugifyTag(raw);
    if (slug && !tags.includes(slug)) {
      setTags([...tags, slug]);
      setIsDirty(true);
    }
    setNewTag("");
  };

  const handleSave = async () => {
    if (!specData.make || !specData.model)
      return alert("Make and Model are required.");
    setIsSaving(true);
    isSavingRef.current = true;

    try {
      let finalImageUrls = [...existingImages];

      if (pendingFiles.length > 0) {
        // Get secure URLs
        const fileMeta = pendingFiles.map((f) => ({
          name: f.name,
          type: f.type,
          size: f.size,
        }));
        const { success, uploadData, message } = await getPresignedUrls(
          fileMeta,
          "dossiers",
        );

        if (!success || !uploadData)
          throw new Error(message || "Failed to get upload URLs.");

        // Upload all files directly to Cloudflare concurrently
        const uploadPromises = pendingFiles.map(async (file, index) => {
          const { uploadUrl, fileUrl } = uploadData[index];

          const uploadRes = await fetch(uploadUrl, {
            method: "PUT",
            body: file,
            headers: { "Content-Type": file.type },
          });

          if (!uploadRes.ok) throw new Error(`Failed to upload ${file.name}`);
          return fileUrl;
        });

        const uploadedUrls = await Promise.all(uploadPromises);
        finalImageUrls = [...finalImageUrls, ...uploadedUrls];
      }

      // The auction sheet goes up beside the photos, and only for an auction.
      let finalAuction = auction;
      if (sheetFile && isAuctionListing(specData.audience)) {
        const { success, uploadData, message } = await getPresignedUrls(
          [
            {
              name: sheetFile.name,
              type: sheetFile.type,
              size: sheetFile.size,
            },
          ],
          "auction-sheets",
        );
        if (!success || !uploadData)
          throw new Error(message || "Failed to get upload URLs.");
        const uploadRes = await fetch(uploadData[0].uploadUrl, {
          method: "PUT",
          body: sheetFile,
          headers: { "Content-Type": sheetFile.type },
        });
        if (!uploadRes.ok)
          throw new Error("Failed to upload the auction sheet.");
        finalAuction = { ...auction, sheetUrl: uploadData[0].fileUrl };
        setAuction(finalAuction);
        setSheetFile(null);
      }

      // Hero must be one of the final images. If the selected hero was
      // removed (or none was chosen), fall back to the first image — this
      // prevents a stale hero from being "hard saved" after images change.
      const heroIsValid =
        specData.heroImageUrl && finalImageUrls.includes(specData.heroImageUrl);
      const resolvedHero = heroIsValid
        ? specData.heroImageUrl
        : finalImageUrls[0] || "";

      // Drop half-filled colour rows (an admin clicked "add" then moved on) so
      // an unnamed swatch never renders on the public page or a lead. Also
      // clear any photo link that now points past the end of the gallery —
      // deleting an image would otherwise leave the swatch aimed at nothing.
      const namedColors = (colors: VehicleColor[]) =>
        colors
          .filter((c) => c.name.trim().length > 0)
          .map((c) =>
            typeof c.imageIndex === "number" &&
            c.imageIndex >= finalImageUrls.length
              ? { ...c, imageIndex: undefined }
              : c,
          );

      const payload: any = {
        ...specData,
        heroImageUrl: resolvedHero,
        features,
        searchTags,
        tags,
        images: finalImageUrls,
        pricing,
        exteriorColors: namedColors(exteriorColors),
        interiorColors: namedColors(interiorColors),
        grades: cleanGradesForSave(grades, finalImageUrls.length),
        destinations: cleanDestinationsForSave(destinations),
        steeringOptions,
        // The legacy single-value column stays the primary hand, so the PDF
        // and anything else reading `steering` keeps working unchanged.
        steering: steeringOptions[0] || "RHD",
        auction: parseAuctionListing(finalAuction),
      };
      const result = await saveSpecDossier(payload);

      if (result.success) {
        // The server builds the slug from the make and model when none was
        // typed, and adds a code when another listing has it — show the one
        // it saved.
        const saved = (result as any).data as
          | { _id?: string; slug?: string }
          | undefined;
        const typed = specData.slug.trim();
        if (saved?.slug !== undefined) {
          setSpecData((prev) => ({ ...prev, slug: saved.slug ?? "" }));
        }
        setIsDirty(false);

        const renamed =
          typed && saved?.slug && saved.slug !== typed
            ? `\n\nThe URL "${typed}" is used by another listing, so this one was saved as "${saved.slug}".`
            : "";
        alert(
          (editId
            ? "Dossier Template Updated!"
            : "New Dossier Template Created!") + renamed,
        );

        // A new listing opens as itself, so the next save updates it rather
        // than creating a second one, and Export can find it.
        if (!editId && saved?._id) {
          router.replace(`/admin/specs?editId=${saved._id}`);
        }
      } else {
        alert(result.message);
      }
    } catch (err: any) {
      alert(err.message || "An unexpected error occurred.");
    } finally {
      setIsSaving(false);
      isSavingRef.current = false;
    }
  };

  // Public page path for the current template. Only meaningful once saved
  // (editId present). Live templates resolve to their clean slug; drafts fall
  // back to the _id so they stay previewable before a slug is set.
  const isLive = isLiveStatus(specData.status);
  const publicPath =
    editId && specData.slug
      ? galleryPathForDossier({
          _id: editId,
          slug: specData.slug,
          status: specData.status,
          vehicleType: specData.vehicleType,
          audience: specData.audience,
        })
      : null;
  // A "both" listing has a second page, for dealers.
  const dealerPath =
    editId &&
    specData.slug &&
    specData.vehicleType !== "motorcycle" &&
    onDealer(specData.audience) &&
    onRetail(specData.audience)
      ? dealerCarPath(specData.slug)
      : null;

  if (isLoading)
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-zinc-400" size={40} />
      </div>
    );

  return (
    <div className="p-6 lg:p-10 space-y-10 max-w-[1400px] mx-auto pb-24">
      <header className="sticky top-0 z-40 bg-zinc-50/80 backdrop-blur-md border-b border-black/5 pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            {editId ? "Edit Dossier Template" : "Master Spec Builder"}
          </h1>
          <p className="text-zinc-500 mt-1">
            {editId
              ? `Editing Template ID: ${editId}`
              : "Create a new blueprint for vehicles"}
          </p>
        </div>
        <div className="flex gap-3">
          {editId && publicPath && (
            <a href={publicPath} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="rounded-2xl h-12 px-6 gap-2">
                <Eye size={20} /> {isLive ? "View Live Page" : "Preview Draft"}
              </Button>
            </a>
          )}
          <Button
            variant="outline"
            onClick={handlePrint}
            className="rounded-2xl h-12 px-6"
          >
            <Printer size={20} className="mr-2" />
            Export PDF
          </Button>
          {editId ? (
            <SpecSheetExportDialog
              open={isExportOpen}
              onOpenChange={setIsExportOpen}
              dossierId={editId}
              audience={parseListingAudience(specData.audience)}
              isLive={isLiveStatus(specData.status)}
            />
          ) : null}
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="rounded-2xl gap-2 bg-black text-white h-12 px-8 shadow-xl shadow-black/10"
          >
            {isSaving ? <Loader2 className="animate-spin" /> : <Save />}
            {editId ? "Update Template" : "Save Template"}
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* --- SIDEBAR (PROVENANCE & COMPLIANCE) --- */}
        <div className="lg:col-span-4 space-y-8">
          <SpecSection title="Target Market & Origin" icon={Globe}>
            <div className="space-y-4">
              {/* Who the listing is for (src/lib/listing-audience.ts): B2C is
                  the retail page, B2B the dealer page on /b2b/gallery (off
                  the retail site), Both is two pages. The B2B side exports
                  the dealer PDF: no markets list, no landed-quote box. */}
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-zinc-400">
                  Listing for
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { value: "b2c", label: "B2C" },
                    { value: "b2b", label: "B2B" },
                    { value: "both", label: "Both" },
                    { value: "auction", label: "Auction" },
                  ]
                    .filter(
                      // There is no dealer or auction page for a bike.
                      (option) =>
                        specData.vehicleType !== "motorcycle" ||
                        option.value === "b2c",
                    )
                    .map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={specData.audience === option.value}
                        onClick={() =>
                          handleInputChange("audience", option.value)
                        }
                        className={`h-11 rounded-xl text-sm font-bold border transition-colors ${
                          specData.audience === option.value
                            ? "bg-black text-white border-black"
                            : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                </div>
                {specData.vehicleType === "motorcycle" ? (
                  <p className="text-xs text-zinc-500">
                    Bikes are listed for retail buyers only.
                  </p>
                ) : isAuctionListing(specData.audience) ? (
                  <p className="text-xs text-zinc-500">
                    One car coming up at a Japanese auction, listed on{" "}
                    <a
                      href={AUCTION_CARS_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      Japanese Auction Cars
                    </a>{" "}
                    only, until its auction day. Kept off both galleries.
                  </p>
                ) : specData.audience !== "b2c" ? (
                  <p className="text-xs text-zinc-500">
                    {specData.audience === "both"
                      ? "Two pages: the retail one, and a dealer page on "
                      : "A dealer page on "}
                    <a
                      href={B2B_GALLERY_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      {B2B_GALLERY_PATH}
                    </a>
                    {specData.audience === "both"
                      ? " with the dealer form. Export asks which PDF."
                      : " with the dealer form, kept off the retail site. Exports the B2B PDF."}
                  </p>
                ) : null}
              </div>
              {/* Car or motorcycle: a motorcycle's page is
                  /import-bikes/<slug>, listed on /import-bikes and kept out of
                  the car gallery. */}
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-zinc-400">
                  Vehicle type
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: "car", label: "Car" },
                    { value: "motorcycle", label: "Motorcycle" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={specData.vehicleType === option.value}
                      onClick={() =>
                        handleInputChange("vehicleType", option.value)
                      }
                      className={`h-11 rounded-xl text-sm font-bold border transition-colors ${
                        specData.vehicleType === option.value
                          ? "bg-black text-white border-black"
                          : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-zinc-400">
                  Exported From / Country Spec
                </Label>
                <Input
                  list="country-list"
                  value={specData.countryOfOrigin}
                  onChange={(e) =>
                    handleInputChange("countryOfOrigin", e.target.value)
                  }
                  className="h-11 rounded-xl"
                  placeholder="Type to search countries..."
                />
                <datalist id="country-list">
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country} />
                  ))}
                </datalist>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-zinc-400">
                  Built In (only if different)
                </Label>
                <Input
                  list="country-list"
                  value={specData.builtIn}
                  onChange={(e) => handleInputChange("builtIn", e.target.value)}
                  className="h-11 rounded-xl"
                  placeholder="e.g. Japan"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-zinc-400">
                  Rated Weight, Fully Loaded (kg)
                </Label>
                <Input
                  inputMode="numeric"
                  value={specData.grossWeightKg}
                  onChange={(e) =>
                    handleInputChange("grossWeightKg", e.target.value)
                  }
                  className="h-11 rounded-xl"
                  placeholder="e.g. 3550"
                />
              </div>
            </div>
          </SpecSection>

          <SpecSection title="Compliance" icon={ShieldCheck}>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-zinc-400">
                  Steering Configuration
                </Label>
                <SteeringOptionsEditor
                  value={steeringOptions}
                  onChange={(next) => {
                    setIsDirty(true);
                    setSteeringOptions(next);
                    // While the markets are still the untouched defaults, keep
                    // them in step with the hand: an LHD-only car drops the
                    // markets that require right-hand drive.
                    const untouched = defaultDestinationSlugs(steeringOptions);
                    if (
                      destinations.length === untouched.length &&
                      destinations.every((slug, i) => slug === untouched[i])
                    ) {
                      setDestinations(defaultDestinationSlugs(next));
                    }
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-zinc-400">
                  Emissions Standard
                </Label>
                <Input
                  value={specData.emissions}
                  onChange={(e) =>
                    handleInputChange("emissions", e.target.value)
                  }
                  className="h-11 rounded-xl"
                  placeholder="e.g., Euro 6d"
                />
              </div>
            </div>
          </SpecSection>

          {/* Final Status & Notes */}
          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm flex flex-col gap-10">
            {/* Top: Notes Area */}
            <div className="space-y-4">
              <Label className="font-bold flex items-center gap-2">
                <Info size={18} /> Additional Template Notes
              </Label>
              <Textarea
                placeholder="Internal notes regarding this specific vehicle blueprint..."
                value={specData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                className="min-h-[150px] rounded-[2rem] bg-zinc-50 border-transparent p-6 focus:bg-white transition-feedback"
              />
            </div>

            {/* Bottom: Status Selection */}
            <div className="pt-6 border-t border-black/5 space-y-4">
              <div className="max-w-xs">
                {" "}
                {/* Keeps the select at a reasonable width */}
                <Label className="font-bold mb-2 block">Template Status</Label>
                <Select
                  value={specData.status}
                  onValueChange={(v) => handleInputChange("status", v)}
                >
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 inline-flex">
                <p className="text-[10px] text-amber-700 font-bold leading-tight flex gap-2 items-center">
                  <ShieldCheck size={14} className="shrink-0" />
                  Drafts cannot be assigned to concrete vehicles.
                </p>
              </div>
            </div>

            {/* --- Upcoming / Coming Soon ------------------------------- */}
            {/* Orthogonal to status: an upcoming car is still Active and still
                has a public page — it just sells a pre-order, and every lead
                off it is flagged for the pipeline. */}
            <div className="pt-6 border-t border-black/5 space-y-4">
              <Label className="font-bold flex items-center gap-2 text-zinc-700">
                <CalendarClock size={18} className="text-zinc-400" /> Release
                Status
              </Label>

              <button
                type="button"
                onClick={() =>
                  handleInputChange("isUpcoming", !specData.isUpcoming)
                }
                aria-pressed={specData.isUpcoming}
                className={`w-full flex items-start gap-3 p-4 rounded-2xl border text-left transition-colors ${
                  specData.isUpcoming
                    ? "bg-sky-50 border-sky-200"
                    : "bg-zinc-50 border-transparent hover:border-zinc-200"
                }`}
              >
                <span
                  className={`mt-0.5 h-5 w-9 shrink-0 rounded-full p-0.5 transition-colors ${
                    specData.isUpcoming ? "bg-sky-500" : "bg-zinc-300"
                  }`}
                >
                  <span
                    className={`block h-4 w-4 rounded-full bg-white transition-transform duration-(--pa-spring-snappy-duration) ease-(--pa-spring-snappy) ${
                      specData.isUpcoming ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </span>
                <span>
                  <span className="block text-sm font-bold text-zinc-800">
                    Mark as an upcoming car / coming soon
                  </span>
                  <span className="block text-[11px] text-zinc-500 leading-snug mt-0.5">
                    Adds a &ldquo;Coming Soon&rdquo; badge to the gallery and
                    car page, lists it on Latest News, and tags every inquiry
                    from this page as an upcoming-car lead.
                  </span>
                </span>
              </button>

              {specData.isUpcoming && (
                <div className="space-y-4 pl-1">
                  <div className="space-y-1">
                    <Label className="text-xs font-bold text-zinc-600">
                      Expected availability
                    </Label>
                    <Input
                      placeholder="e.g. Q3 2026, or Deliveries from March 2027"
                      value={specData.expectedAvailability}
                      onChange={(e) =>
                        handleInputChange(
                          "expectedAvailability",
                          e.target.value,
                        )
                      }
                      className="h-11 rounded-xl bg-zinc-50 border-transparent focus:bg-white transition-feedback"
                    />
                    <p className="text-[10px] text-zinc-400 pl-1 font-medium">
                      Shown verbatim on the car page. Leave blank if the date
                      isn&rsquo;t confirmed &mdash; don&rsquo;t guess.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <Label className="text-xs font-bold text-zinc-600 flex items-center gap-1.5">
                      <Newspaper size={13} className="text-zinc-400" />
                      Announcement article slug
                    </Label>
                    <Input
                      placeholder="e.g. monterey-car-week-2026-new-car-debuts"
                      value={specData.newsSlug}
                      onChange={(e) =>
                        handleInputChange(
                          "newsSlug",
                          e.target.value
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                            .replace(/[^a-z0-9-_]/g, ""),
                        )
                      }
                      className="h-11 rounded-xl bg-zinc-50 border-transparent focus:bg-white transition-feedback font-mono text-xs"
                    />
                    {specData.newsSlug ? (
                      <a
                        href={`/latest-news/${specData.newsSlug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-sky-600 hover:text-sky-700 font-mono break-all inline-flex items-start gap-1 pl-1"
                      >
                        {`/latest-news/${specData.newsSlug}`}
                        <ExternalLink size={11} className="shrink-0 mt-0.5" />
                      </a>
                    ) : (
                      <p className="text-[10px] text-zinc-400 pl-1 font-medium">
                        Links this car to its launch story, both ways.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* --- ADD THIS SLUG INPUT BOX DIRECTLY UNDER THE NOTES AREA CONTAINER --- */}
            <div className="space-y-4 pt-4 border-t border-black/5">
              <Label className="font-bold flex items-center gap-2 text-zinc-700">
                <Tag size={18} className="text-zinc-400" /> URL Slug
                Configuration
              </Label>
              <div className="space-y-1">
                <Input
                  placeholder="e.g. land-cruiser-300-gr-sport"
                  value={specData.slug || ""}
                  onChange={(e) => {
                    // Auto-formats input to url-safe slugs (lowercase, dashes instead of spaces)
                    const processedSlug = e.target.value
                      .toLowerCase()
                      .replace(/\s+/g, "-")
                      .replace(/[^a-z0-9-_]/g, "");
                    handleInputChange("slug", processedSlug);
                  }}
                  className="h-11 rounded-xl bg-zinc-50 border-transparent focus:bg-white transition-feedback font-mono text-sm text-zinc-800"
                />
                <p className="text-[10px] text-zinc-400 pl-1 font-medium">
                  Built from the make and model when left blank. If another
                  listing already has it, a short code is added on save.
                </p>
              </div>

              {/* Live requirement notice + the exact URL that will be created. */}
              {isLive &&
              !specData.slug.trim() &&
              !autoSlug(specData.make, specData.model) ? (
                <div className="p-3 bg-red-50 rounded-xl border border-red-100">
                  <p className="text-[10px] text-red-600 font-bold leading-tight flex gap-2 items-center">
                    <ShieldCheck size={13} className="shrink-0" />
                    Add a make and model, or type a slug, to save this listing
                    as Active.
                  </p>
                </div>
              ) : specData.slug.trim() ? (
                <div className="p-3 bg-zinc-50 rounded-xl border border-black/5 space-y-1">
                  <p className="text-[9px] font-black uppercase text-zinc-400 tracking-widest flex items-center gap-1">
                    <Link2 size={11} />{" "}
                    {isLive ? "Live URL" : "Public URL (once Active)"}
                  </p>
                  {editId && publicPath ? (
                    <a
                      href={publicPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-sky-600 hover:text-sky-700 font-mono break-all leading-snug flex items-start gap-1"
                    >
                      {publicPath}
                      <ExternalLink size={11} className="shrink-0 mt-0.5" />
                    </a>
                  ) : (
                    <p className="text-[11px] text-zinc-600 font-mono break-all leading-snug">
                      {galleryPathForDossier({
                        slug: specData.slug,
                        vehicleType: specData.vehicleType,
                        audience: specData.audience,
                      })}
                    </p>
                  )}
                  {dealerPath ? (
                    <a
                      href={dealerPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-sky-600 hover:text-sky-700 font-mono break-all leading-snug flex items-start gap-1"
                    >
                      {dealerPath}
                      <ExternalLink size={11} className="shrink-0 mt-0.5" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* --- MAIN COLUMN --- */}
        <div className="lg:col-span-8 space-y-10">
          {/* Media & Gallery Section */}
          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-purple-50 text-purple-600 p-4 rounded-2xl">
                <Settings2 size={28} />
              </div>
              <h3 className="text-2xl font-bold">Media & Gallery</h3>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Existing Images (from R2) */}
                {existingImages.map((url, idx) => {
                  const isHero = specData.heroImageUrl === url;
                  return (
                    <div
                      key={idx}
                      className={`relative aspect-video rounded-2xl overflow-hidden border-2 group ${isHero ? "border-blue-500" : "border-zinc-200"}`}
                    >
                      <img
                        src={getImageUrl(url)}
                        alt="Gallery"
                        className="object-cover w-full h-full"
                      />
                      {/* Hero Toggle Button */}
                      <button
                        onClick={() => handleInputChange("heroImageUrl", url)}
                        className={`absolute top-2 left-2 p-1.5 rounded-full transition-colors ${isHero ? "bg-blue-500 text-white" : "bg-black/50 text-white opacity-0 group-hover:opacity-100"}`}
                        title="Set as Hero Image"
                      >
                        <Zap size={14} />
                      </button>

                      <button
                        onClick={() => removeExistingImage(url)}
                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 size={14} />
                      </button>

                      {isHero && (
                        <div className="absolute bottom-2 left-2 bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                          HERO
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Pending Upload Previews */}
                {previewUrls.map((url, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-video rounded-2xl overflow-hidden border-2 border-dashed border-blue-200 group"
                  >
                    <img
                      src={url}
                      alt="Preview"
                      className="object-cover w-full h-full opacity-60"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Badge className="bg-blue-500 text-white">Pending</Badge>
                    </div>
                    <button
                      onClick={() => removePendingFile(idx)}
                      className="absolute top-2 right-2 p-1.5 bg-zinc-800 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}

                {/* Upload Trigger */}
                <label className="flex flex-col items-center justify-center aspect-video rounded-2xl border-2 border-dashed border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50 transition-feedback cursor-pointer">
                  <div className="flex flex-col items-center gap-2 text-zinc-500">
                    <Save size={24} />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Upload Images
                    </span>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileSelect}
                  />
                </label>
              </div>
              <p className="text-[11px] text-zinc-400 font-medium">
                Images will be uploaded to the R2 storage bucket upon saving the
                template.
              </p>
            </div>
          </div>

          {isAuctionListing(specData.audience) ? (
            <AuctionListingEditor
              value={auction}
              onChange={(next) => {
                setIsDirty(true);
                setAuction(next);
              }}
              sheetFile={sheetFile}
              onSheetFile={(file) => {
                setIsDirty(true);
                setSheetFile(file);
              }}
              onTranslated={handleTranslated}
            />
          ) : null}

          {/* Vehicle Overview Section */}
          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl">
                <Tag size={28} />
              </div>
              <h3 className="text-2xl font-bold">Template Overview</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-6">
              <div className="space-y-2 relative">
                <Label className="font-bold text-zinc-700 flex items-center gap-2">
                  Make (Brand)
                  {/* Dynamic Logo Display */}
                  {specData.make && getLogoFilename(specData.make) && (
                    <img
                      src={`/car_logo/${getLogoFilename(specData.make)}`}
                      alt={`${specData.make} logo`}
                      className="h-6 w-auto opacity-70"
                    />
                  )}
                </Label>

                {/* Pick a known manufacturer from the list, or type a custom brand. */}
                <Input
                  list="make-list"
                  value={specData.make}
                  onChange={(e) => handleInputChange("make", e.target.value)}
                  className="rounded-xl h-12 bg-zinc-50 border-transparent focus:bg-white transition-feedback"
                  placeholder="Select or type a brand"
                />
                <datalist id="make-list">
                  {(specData.vehicleType === "motorcycle"
                    ? MOTORCYCLE_MAKES
                    : CAR_MAKES
                  ).map((make) => (
                    <option key={make} value={make} />
                  ))}
                </datalist>
                <p className="text-[10px] text-zinc-400 pl-1 font-medium">
                  Not in the list? Just type the brand name to add a custom
                  make.
                </p>
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-zinc-700">Model</Label>
                <Input
                  value={specData.model}
                  onChange={(e) => handleInputChange("model", e.target.value)}
                  className="rounded-xl h-12 bg-zinc-50"
                  placeholder="e.g. Land Cruiser 300"
                />
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-zinc-700">
                  Year (Model Year)
                </Label>
                <Input
                  value={specData.year}
                  onChange={(e) => handleInputChange("year", e.target.value)}
                  className="rounded-xl h-12 bg-zinc-50"
                  placeholder="e.g. 2024"
                />
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-zinc-700">
                  Trim / Edition
                </Label>
                <Input
                  value={specData.trim}
                  onChange={(e) => handleInputChange("trim", e.target.value)}
                  className="rounded-xl h-12 bg-zinc-50"
                  placeholder="e.g. GR Sport"
                />
              </div>

              {/* Condition — Brand New vs. Pre-Owned. Prefills the public inquiry form. */}
              <div className="space-y-2">
                <Label className="font-bold text-zinc-700">Condition</Label>
                <div className="flex gap-3">
                  {[
                    { value: "New", label: "Brand New" },
                    { value: "Used", label: "Used" },
                  ].map((opt) => {
                    const active = specData.condition === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setIsDirty(true);
                          setSpecData((prev) => ({
                            ...prev,
                            condition: opt.value,
                            // Clear the odometer when switching back to Brand New.
                            mileage: opt.value === "New" ? "" : prev.mileage,
                          }));
                        }}
                        className={`flex-1 h-12 rounded-xl font-bold border transition-feedback ${active ? "bg-black text-white border-black shadow-md" : "bg-zinc-50 text-zinc-500 border-transparent hover:border-black/20"}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mileage — only relevant (and only saved) for used vehicles. */}
              <div className="space-y-2">
                <Label
                  className={`font-bold ${specData.condition === "Used" ? "text-zinc-700" : "text-zinc-300"}`}
                >
                  Mileage{" "}
                  {specData.condition === "Used" ? "" : "(used vehicles only)"}
                </Label>
                <Input
                  type="number"
                  min={0}
                  value={specData.mileage}
                  onChange={(e) => handleInputChange("mileage", e.target.value)}
                  disabled={specData.condition !== "Used"}
                  className="rounded-xl h-12 bg-zinc-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  placeholder="e.g. 45000"
                />
              </div>
            </div>
          </div>

          {/* Mechanics Section */}
          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl">
                <Zap size={28} />
              </div>
              <h3 className="text-2xl font-bold">Mechanical Specifications</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-6">
              {[
                {
                  id: "engineConfig",
                  label: "Engine Configuration",
                  placeholder: "V8 Twin-Turbo",
                },
                {
                  id: "displacement",
                  label: "Displacement",
                  placeholder: "3,445 cc",
                },
                {
                  id: "maxPower",
                  label: "Max Power Output",
                  placeholder: "304 kW / 409 HP",
                },
                { id: "maxTorque", label: "Max Torque", placeholder: "700 Nm" },
                {
                  id: "transmission",
                  label: "Transmission Type",
                  placeholder: "10-Speed Direct Shift",
                },
              ].map((item) => (
                <div key={item.id} className="space-y-2">
                  <Label className="font-bold text-zinc-700">
                    {item.label}
                  </Label>
                  <Input
                    value={(specData as any)[item.id]}
                    onChange={(e) =>
                      handleInputChange(item.id as any, e.target.value)
                    }
                    className="rounded-xl h-12 bg-zinc-50 border-transparent focus:bg-white transition-feedback"
                    placeholder={item.placeholder}
                  />
                </div>
              ))}

              <div className="space-y-2">
                <Label className="font-bold text-zinc-700">Fuel System</Label>
                <Select
                  value={specData.fuelSystem}
                  onValueChange={(v) => handleInputChange("fuelSystem", v)}
                >
                  <SelectTrigger className="rounded-xl h-12 bg-zinc-50 border-transparent focus:bg-white transition-feedback">
                    <SelectValue placeholder="Select Fuel Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Petrol">Petrol</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                    <SelectItem value="Electric">Electric (EV)</SelectItem>
                    <SelectItem value="Hybrid">Hybrid (HEV / PHEV)</SelectItem>
                    <SelectItem value="Hydrogen">Hydrogen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Grades / Variants Section */}
          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-violet-50 text-violet-600 p-4 rounded-2xl">
                <Layers size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Grades &amp; Variants</h3>
                <p className="text-sm text-zinc-500 mt-1">
                  One page, the whole ladder. Each grade you add becomes a
                  selectable variant on the car page and an option on the
                  inquiry form, and the customer&rsquo;s choice lands on the
                  lead next to the make and model.
                </p>
              </div>
            </div>

            <GradeEditor
              grades={grades}
              baseSpecs={{
                engineConfig: specData.engineConfig,
                displacement: specData.displacement,
                maxPower: specData.maxPower,
                maxTorque: specData.maxTorque,
                transmission: specData.transmission,
                fuelSystem: specData.fuelSystem,
                emissions: specData.emissions,
              }}
              images={existingImages}
              onChange={updateGrade}
              onAdd={addGrade}
              onRemove={removeGrade}
              onMove={moveGrade}
            />
          </div>

          {/* Destination Markets Section */}
          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-sky-50 text-sky-600 p-4 rounded-2xl">
                <Globe size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Destination Markets</h3>
                <p className="text-sm text-zinc-500 mt-1">
                  Where this car can be imported to. The top{" "}
                  {FEATURED_DESTINATION_LIMIT} become buttons on the car page
                  and the rest become text links; every one of them gets its own
                  shareable URL that opens on that country, with the market
                  rules on screen and the inquiry form already set to it.
                </p>
              </div>
            </div>

            <DestinationEditor
              value={destinations}
              onChange={(next) => {
                setIsDirty(true);
                setDestinations(next);
              }}
            />
          </div>

          {/* Tags & Features Section */}
          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl">
                <Armchair size={28} />
              </div>
              <h3 className="text-2xl font-bold">Interior & Technology</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-2">
                <Label className="font-bold">Standard Upholstery</Label>
                <Input
                  value={specData.upholstery}
                  onChange={(e) =>
                    handleInputChange("upholstery", e.target.value)
                  }
                  placeholder="Semi-Aniline Leather Black"
                  className="rounded-xl h-12 bg-zinc-50"
                />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Infotainment System</Label>
                <Input
                  value={specData.infotainment}
                  onChange={(e) =>
                    handleInputChange("infotainment", e.target.value)
                  }
                  placeholder="12.3-inch Multimedia Display"
                  className="rounded-xl h-12 bg-zinc-50"
                />
              </div>
            </div>

            {/* --- Colour palettes ------------------------------------- */}
            <div className="space-y-8 mb-10 pt-8 border-t border-black/5">
              <div className="flex items-center gap-3">
                <Palette size={20} className="text-zinc-400" />
                <h4 className="text-lg font-bold">Colours &amp; Finishes</h4>
              </div>
              <p className="text-sm text-zinc-500 -mt-4">
                Whatever you list here becomes the colour picker on this
                car&rsquo;s inquiry form, and the customer&rsquo;s choice is
                written onto the lead.
              </p>

              <ColorPaletteEditor
                title="Exterior colours"
                description="Paint options offered for this model. Use dual tone for a contrast roof or two-tone body."
                colors={exteriorColors}
                onChange={(i, patch) =>
                  updateColor(setExteriorColors, i, patch)
                }
                onAdd={() => addColor(setExteriorColors)}
                onRemove={(i) => removeColor(setExteriorColors, i)}
                namePlaceholder="e.g. Sonic Grey Pearl"
                secondaryPlaceholder="Second tone, e.g. Black roof"
                images={existingImages}
              />

              <ColorPaletteEditor
                title="Interior colours"
                description="Cabin trim options. Use dual tone for two-tone upholstery or a contrast stitch."
                colors={interiorColors}
                onChange={(i, patch) =>
                  updateColor(setInteriorColors, i, patch)
                }
                onAdd={() => addColor(setInteriorColors)}
                onRemove={(i) => removeColor(setInteriorColors, i)}
                namePlaceholder="e.g. Black Semi-Aniline Leather"
                secondaryPlaceholder="Second tone, e.g. Saddle Tan inserts"
                images={existingImages}
              />
            </div>

            {/* Physical Features Array */}
            <div className="space-y-4 mb-10">
              <Label className="font-bold text-lg flex items-center gap-2">
                <Settings2 size={20} className="text-zinc-400" /> Hardware &
                Features
              </Label>
              <p className="text-sm text-zinc-500">
                List specific physical attributes of this trim (e.g. Sunroof,
                360 Camera).
              </p>
              <div className="p-8 bg-zinc-50 rounded-[2.5rem] space-y-6 border border-zinc-200">
                <div className="flex flex-wrap gap-2">
                  {features.map((tag) => (
                    <Badge
                      key={tag}
                      className="bg-zinc-200 text-zinc-800 hover:bg-zinc-300 border-transparent px-4 py-2 rounded-full gap-2 transition-colors cursor-default"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() =>
                          setFeatures(features.filter((t) => t !== tag))
                        }
                        className="focus:outline-none flex items-center justify-center rounded-full hover:bg-red-500/50 p-0.5 transition-colors"
                      >
                        <Trash2
                          size={12}
                          className="text-zinc-500 hover:text-red-600"
                        />
                      </button>
                    </Badge>
                  ))}
                  {features.length === 0 && (
                    <p className="text-zinc-600 text-sm italic">
                      No features added yet...
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    className="bg-white border-zinc-200 text-black h-12 rounded-xl"
                    placeholder="Add a feature (e.g. Panoramic Roof)..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddFeature();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={handleAddFeature}
                    className="bg-zinc-950 text-white hover:bg-zinc-900 rounded-xl h-12 px-6"
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>

            {/* Landing-page tags: each becomes a page at /import/<tag> */}
            <div className="space-y-4">
              <Label className="font-bold text-lg flex items-center gap-2">
                <Hash size={20} className="text-zinc-400" /> Landing-page tags
              </Label>
              <p className="text-sm text-zinc-500">
                Each tag is a public landing page at {TAG_BASE_PATH}/&lt;tag&gt;
                listing every live vehicle that carries it, e.g. Luxury Cars
                becomes {TAG_BASE_PATH}/luxury-cars. Pick a suggested one, or
                type a new tag to create a new page.
              </p>
              <div className="p-8 bg-zinc-50 rounded-[2.5rem] space-y-6 border border-zinc-200">
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="bg-sky-100 text-sky-900 hover:bg-sky-200 border-transparent px-4 py-2 rounded-full gap-2 transition-colors cursor-default"
                    >
                      {TAG_BASE_PATH}/{tag}
                      <button
                        type="button"
                        onClick={() => {
                          setTags(tags.filter((t) => t !== tag));
                          setIsDirty(true);
                        }}
                        className="focus:outline-none flex items-center justify-center rounded-full hover:bg-red-200 p-0.5 transition-colors"
                      >
                        <Trash2
                          size={12}
                          className="text-zinc-500 hover:text-red-600"
                        />
                      </button>
                    </Badge>
                  ))}
                  {tags.length === 0 && (
                    <p className="text-zinc-400 text-sm italic">
                      No landing-page tags yet...
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {TAG_COLLECTIONS.filter(
                    (c) =>
                      !c.all &&
                      !tags.includes(c.slug) &&
                      (c.vehicleType === null ||
                        c.vehicleType ===
                          (specData.vehicleType === "motorcycle"
                            ? "motorcycle"
                            : "car")),
                  ).map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => addTag(c.slug)}
                      className="px-3 py-1.5 rounded-full border border-dashed border-zinc-300 text-xs font-medium text-zinc-600 hover:border-black hover:text-black transition-colors"
                    >
                      + {c.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    className="bg-white border-zinc-200 text-black h-12 rounded-xl"
                    placeholder="New tag (e.g. Diesel Cars)..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag(newTag);
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => addTag(newTag)}
                    className="bg-black text-white hover:bg-zinc-800 rounded-xl h-12 px-6"
                  >
                    Add Tag
                  </Button>
                </div>
              </div>
            </div>

            {/* Search Tags Array */}
            <div className="space-y-4">
              <Label className="font-bold text-lg flex items-center gap-2">
                <Hash size={20} className="text-zinc-400" /> Search & Filtration
                Tags
              </Label>
              <p className="text-sm text-zinc-500">
                Add metadata keywords to help customers filter and search (e.g.
                SUV, Off-Road, Family).
              </p>
              <div className="p-8 bg-zinc-50 rounded-[2.5rem] space-y-6 border border-zinc-200">
                <div className="flex flex-wrap gap-2">
                  {searchTags.map((tag) => (
                    <Badge
                      key={tag}
                      className="bg-zinc-200 text-zinc-800 hover:bg-zinc-300 border-transparent px-4 py-2 rounded-full gap-2 transition-colors cursor-default"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() =>
                          setSearchTags(searchTags.filter((t) => t !== tag))
                        }
                        className="focus:outline-none flex items-center justify-center rounded-full hover:bg-red-200 p-0.5 transition-colors"
                      >
                        <Trash2
                          size={12}
                          className="text-zinc-500 hover:text-red-600"
                        />
                      </button>
                    </Badge>
                  ))}
                  {searchTags.length === 0 && (
                    <p className="text-zinc-400 text-sm italic">
                      No search tags added yet...
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newSearchTag}
                    onChange={(e) => setNewSearchTag(e.target.value)}
                    className="bg-white border-zinc-200 text-black h-12 rounded-xl"
                    placeholder="Add a tag (e.g. JDM)..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSearchTag();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={handleAddSearchTag}
                    className="bg-black text-white hover:bg-zinc-800 rounded-xl h-12 px-6"
                  >
                    Add Tag
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-amber-50 text-amber-600 p-4 rounded-2xl">
                <Globe size={28} />
              </div>
              <h3 className="text-2xl font-bold">
                International Pricing Matrix
              </h3>
            </div>

            <div className="space-y-6">
              {/* Price Table Headings */}
              <div className="grid grid-cols-12 gap-4 px-4 text-[10px] font-black uppercase text-zinc-400">
                <div className="col-span-4">Country</div>
                <div className="col-span-2">Currency</div>
                <div className="col-span-3">Amount</div>
                <div className="col-span-2">Type</div>
                <div className="col-span-1"></div>
              </div>

              {/* Existing Prices */}
              {pricing.map((p, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 gap-4 items-center bg-zinc-50 p-3 rounded-2xl border border-black/5"
                >
                  <div className="col-span-4 font-bold text-sm">
                    {p.country}
                  </div>
                  <div className="col-span-2 text-zinc-500 text-sm">
                    {p.currency}
                  </div>
                  <div className="col-span-3 font-mono font-bold">
                    {p.amount.toLocaleString()}
                  </div>
                  <div className="col-span-2">
                    <Badge variant="outline" className="bg-white">
                      {p.type}
                    </Badge>
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removePrice(idx)}
                      className="text-zinc-400 hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}

              {/* Add New Price Row */}
              <div className="grid grid-cols-12 gap-4 items-end bg-blue-50/50 p-6 rounded-[2rem] border border-blue-100 mt-4">
                <div className="col-span-4 space-y-2">
                  <Label className="text-[10px] font-bold uppercase">
                    Destination
                  </Label>
                  <Input
                    list="country-list"
                    placeholder="Select Country"
                    value={newPrice.country}
                    onChange={(e) =>
                      setNewPrice({ ...newPrice, country: e.target.value })
                    }
                    className="bg-white rounded-xl"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label className="text-[10px] font-bold uppercase">
                    Curr.
                  </Label>
                  <Input
                    placeholder="USD"
                    value={newPrice.currency}
                    onChange={(e) =>
                      setNewPrice({ ...newPrice, currency: e.target.value })
                    }
                    className="bg-white rounded-xl"
                  />
                </div>
                <div className="col-span-3 space-y-2">
                  <Label className="text-[10px] font-bold uppercase">
                    Price
                  </Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={newPrice.amount}
                    onChange={(e) =>
                      setNewPrice({ ...newPrice, amount: e.target.value })
                    }
                    className="bg-white rounded-xl"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label className="text-[10px] font-bold uppercase">
                    Basis
                  </Label>
                  <Select
                    value={newPrice.type}
                    onValueChange={(v) => setNewPrice({ ...newPrice, type: v })}
                  >
                    <SelectTrigger className="bg-white rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CIF">CIF</SelectItem>
                      <SelectItem value="FOB">FOB</SelectItem>
                      <SelectItem value="Landed">Landed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-1">
                  <Button
                    onClick={handleAddPrice}
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* --- CUSTOM SPEC DATA & VALUE POINTS SECTION --- */}
          <div className="bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm space-y-12">
            {/* 1. Custom Data Engine */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-zinc-100 text-zinc-800 p-4 rounded-2xl">
                  <Settings2 size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Custom Specific Data</h3>
                  <p className="text-sm text-zinc-500">
                    Add unique parameters not found globally (e.g., "4L Engine"
                    or "Special Edition Color").
                  </p>
                </div>
              </div>

              {/* Render Custom Specs */}
              <div className="space-y-3">
                {(specData.customData || []).map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-zinc-50 p-4 rounded-2xl border border-black/5"
                  >
                    <div>
                      <span className="text-xs font-black uppercase text-zinc-400 block">
                        {item.label}
                      </span>
                      <span className="font-semibold text-zinc-900">
                        {item.value}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setIsDirty(true);
                        setSpecData((prev) => ({
                          ...prev,
                          customData: prev.customData.filter(
                            (_, i) => i !== idx,
                          ),
                        }));
                      }}
                      className="text-zinc-400 hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Add Custom Spec Form Row */}
              <div className="flex flex-col sm:flex-row gap-4 p-6 bg-zinc-50 rounded-[2rem] border border-zinc-200">
                <div className="flex-1 space-y-2">
                  <Label className="text-[10px] font-bold uppercase">
                    Metric Label
                  </Label>
                  <Input
                    placeholder="e.g. Engine Variant"
                    value={newCustomLabel}
                    onChange={(e) => setNewCustomLabel(e.target.value)}
                    className="bg-white rounded-xl h-11"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <Label className="text-[10px] font-bold uppercase">
                    Value / Description
                  </Label>
                  <Input
                    placeholder="e.g. 4.0L V8 Twin-Turbo"
                    value={newCustomValue}
                    onChange={(e) => setNewCustomValue(e.target.value)}
                    className="bg-white rounded-xl h-11"
                  />
                </div>
                <div className="sm:self-end">
                  <Button
                    type="button"
                    onClick={() => {
                      if (!newCustomLabel.trim() || !newCustomValue.trim())
                        return;
                      setIsDirty(true);
                      setSpecData((prev) => ({
                        ...prev,
                        customData: [
                          ...(prev.customData || []),
                          {
                            label: newCustomLabel.trim(),
                            value: newCustomValue.trim(),
                          },
                        ],
                      }));
                      setNewCustomLabel("");
                      setNewCustomValue("");
                    }}
                    className="bg-black text-white rounded-xl h-11 px-6 w-full"
                  >
                    Add Metric
                  </Button>
                </div>
              </div>
            </div>

            <hr className="border-black/5" />

            {/* 2. Providence Value Points Engine */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-amber-50 text-amber-600 p-4 rounded-2xl">
                  <Zap size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">
                    Providence Value Points
                  </h3>
                  <p className="text-sm text-zinc-500">
                    Highlight unique structural advantages (e.g., tax
                    loop-holes, regional financial savings).
                  </p>
                </div>
              </div>

              {/* Render Value Points */}
              <div className="space-y-4">
                {(specData.valuePoints || []).map((point: any, idx: number) => (
                  <div
                    key={idx}
                    className="bg-zinc-50 p-6 rounded-3xl border border-black/5 relative group"
                  >
                    <button
                      onClick={() => {
                        setIsDirty(true);
                        setSpecData((prev) => ({
                          ...prev,
                          valuePoints: prev.valuePoints.filter(
                            (_, i) => i !== idx,
                          ),
                        }));
                      }}
                      className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                    <h4 className="text-lg font-bold text-zinc-900 mb-2">
                      ### {point.title}
                    </h4>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Add Value Point Entry Area */}
              <div className="p-6 bg-blue-50/40 rounded-[2rem] border border-blue-100 space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase">
                    Value Hook Heading (H3)
                  </Label>
                  <Input
                    placeholder="e.g. Lowest VAT in Ireland"
                    value={newValueTitle}
                    onChange={(e) => setNewValueTitle(e.target.value)}
                    className="bg-white rounded-xl h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase">
                    Contextual Narrative Description
                  </Label>
                  <Textarea
                    placeholder="Since this model from Japan qualifies criteria 1, 2, and 3..."
                    value={newValueDesc}
                    onChange={(e) => setNewValueDesc(e.target.value)}
                    className="bg-white rounded-2xl min-h-[80px]"
                  />
                </div>
                <div className="flex justify-end">
                  <Button
                    type="button"
                    onClick={() => {
                      if (!newValueTitle.trim() || !newValueDesc.trim()) return;
                      setIsDirty(true);
                      setSpecData((prev) => ({
                        ...prev,
                        valuePoints: [
                          ...(prev.valuePoints || []),
                          {
                            title: newValueTitle.trim(),
                            description: newValueDesc.trim(),
                          },
                        ],
                      }));
                      setNewValueTitle("");
                      setNewValueDesc("");
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-11 px-8"
                  >
                    Add Value Advantage
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdvancedSpecSheetBuilder() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center">
          <Loader2 className="animate-spin text-zinc-400" size={32} />
        </div>
      }
    >
      <SpecBuilderContent />
    </Suspense>
  );
}
