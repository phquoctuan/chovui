import { CONDITION_OPTIONS } from "@/lib/validations/listing/common-declare";
import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import {
  getManufacturingYearOptions,
  CAR_COMPANY_OPTIONS,
  CAR_TRANSMISSION_OPTIONS,
  CAR_FUEL_TYPE_OPTIONS,
  CAR_ORIGIN_OPTIONS,
  CAR_SEATS_OPTIONS,
  CAR_BODY_TYPE_OPTIONS,
  CAR_COLOR_OPTIONS,
} from "./vehicle";

export const vehicleCarsAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết Ô tô",
  fields: [
    {
      name: "condition",
      label: "Tình trạng",
      type: "button-group",
      required: true,
      options: CONDITION_OPTIONS,
    },
    {
      name: "car_company",
      label: "Hãng",
      type: "selectLookup",
      required: true,
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      options: CAR_COMPANY_OPTIONS,
    },
    {
      name: "model_year",
      label: "Năm sản xuất",
      type: "selectLookup",
      required: true,
      options: getManufacturingYearOptions(1980),
    },
    {
      name: "transmission",
      label: "Hộp số",
      type: "selectLookup",
      required: true,
      options: CAR_TRANSMISSION_OPTIONS,
    },
    {
      name: "fuel_type",
      label: "Nhiên liệu",
      type: "selectLookup",
      required: true,
      options: CAR_FUEL_TYPE_OPTIONS,
    },
    {
      name: "origin",
      label: "Xuất xứ",
      type: "selectLookup",
      required: false,
      allowCustomInput: true,
      options: CAR_ORIGIN_OPTIONS,
    },
    {
      name: "seats",
      label: "Số chỗ",
      type: "selectLookup",
      required: false,
      options: CAR_SEATS_OPTIONS,
    },
    {
      name: "body_type",
      label: "Kiểu dáng",
      type: "selectLookup",
      required: false,
      options: CAR_BODY_TYPE_OPTIONS,
    },
    {
      name: "car_color",
      label: "Màu sắc",
      type: "selectLookup",
      required: false,
      options: CAR_COLOR_OPTIONS,
    },
  ],
};

export function createCarsBrandSchema(
  modelOptions: SelectOption[],
  options?: {
    startYear?: number;
    ensureOtherOption?: boolean;
  }
): CategoryTemplateConfig {
  const startYear = options?.startYear ?? 1980;
  const ensureOtherOption = options?.ensureOtherOption ?? true;

  const hasOther = modelOptions.some((opt) => opt.value === "other");
  const normalizedModels =
    ensureOtherOption && !hasOther
      ? [...modelOptions, { label: "Dòng khác", value: "other" }]
      : modelOptions;

  return {
    title: "Thông tin chi tiết Ô tô",
    fields: [
      {
        name: "condition",
        label: "Tình trạng",
        type: "button-group",
        required: true,
        options: CONDITION_OPTIONS,
      },
      {
        name: "car_company",
        label: "Hãng",
        type: "selectLookup",
        required: true,
        watchTemplate: true,
        options: CAR_COMPANY_OPTIONS,
      },
      {
        name: "model",
        label: "Dòng xe",
        type: "selectLookup",
        required: true,
        reset: true,
        options: normalizedModels,
      },
      {
        name: "model_year",
        label: "Năm sản xuất",
        type: "selectLookup",
        required: true,
        options: getManufacturingYearOptions(startYear),
      },
      {
        name: "transmission",
        label: "Hộp số",
        type: "selectLookup",
        required: true,
        options: CAR_TRANSMISSION_OPTIONS,
      },
      {
        name: "fuel_type",
        label: "Nhiên liệu",
        type: "selectLookup",
        required: true,
        options: CAR_FUEL_TYPE_OPTIONS,
      },
      {
        name: "origin",
        label: "Xuất xứ",
        type: "selectLookup",
        required: false,
        allowCustomInput: true,
        options: CAR_ORIGIN_OPTIONS,
      },
      {
        name: "seats",
        label: "Số chỗ",
        type: "selectLookup",
        required: false,
        options: CAR_SEATS_OPTIONS,
      },
      {
        name: "body_type",
        label: "Kiểu dáng",
        type: "selectLookup",
        required: false,
        options: CAR_BODY_TYPE_OPTIONS,
      },
      {
        name: "car_color",
        label: "Màu sắc",
        type: "selectLookup",
        required: false,
        options: CAR_COLOR_OPTIONS,
      },
    ],
  };
}

export const CAR_MODELS_BY_BRAND: Record<string, SelectOption[]> = {
  acura: [
    // SUV / Crossover
    { label: "ADX", value: "adx" },
    { label: "CDX", value: "cdx" },
    { label: "MDX", value: "mdx" },
    { label: "RDX", value: "rdx" },
    { label: "SLX", value: "slx" },
    { label: "ZDX", value: "zdx" },
    // Sedan & Hatchback
    { label: "CSX", value: "csx" },
    { label: "EL", value: "el" },
    { label: "ILX", value: "ilx" },
    { label: "Integra", value: "integra" },
    { label: "Legend", value: "legend" },
    { label: "RL", value: "rl" },
    { label: "RLX", value: "rlx" },
    { label: "TL", value: "tl" },
    { label: "TLX", value: "tlx" },
    { label: "TSX", value: "tsx" },
    { label: "Vigor", value: "vigor" },
    // Coupe & Siêu xe thể thao (Sports Car)
    { label: "CL", value: "cl" },
    { label: "NSX", value: "nsx" },
    { label: "RSX", value: "rsx" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  aion: [
    // SUV / Crossover
    { label: "i60", value: "i60" },
    { label: "LX", value: "lx" },
    { label: "LX Plus", value: "lx_plus" },
    { label: "N60", value: "n60" },
    { label: "V", value: "v" },
    { label: "V Plus", value: "v_plus" },
    { label: "Y", value: "y" },
    { label: "Y Plus", value: "y_plus" },
    // Sedan & Hatchback
    { label: "ES", value: "es" },
    { label: "RT", value: "rt" },
    { label: "S", value: "s" },
    { label: "S Plus", value: "s_plus" },
    { label: "UT", value: "ut" },
    // Dòng cao cấp Hyptec (Hyper)
    { label: "Hyptec A800", value: "hyptec_a800" },
    { label: "Hyptec GT", value: "hyptec_gt" },
    { label: "Hyptec HL", value: "hyptec_hl" },
    { label: "Hyptec HT", value: "hyptec_ht" },
    { label: "Hyptec SSR", value: "hyptec_ssr" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  alfa_romeo: [
    // SUV / Crossover
    { label: "Junior", value: "junior" },
    { label: "Stelvio", value: "stelvio" },
    { label: "Tonale", value: "tonale" },
    // Sedan & Hatchback
    { label: "147", value: "147" },
    { label: "156", value: "156" },
    { label: "159", value: "159" },
    { label: "Giulia", value: "giulia" },
    { label: "Giulietta", value: "giulietta" },
    { label: "MiTo", value: "mito" },
    // Coupe & Sports Car
    { label: "33 Stradale", value: "33_stradale" },
    { label: "4C", value: "4c" },
    { label: "8C Competizione", value: "8c_competizione" },
    { label: "Brera", value: "brera" },
    { label: "GT", value: "gt" },
    { label: "GTV", value: "gtv" },
    { label: "Spider", value: "spider" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  aston_martin: [
    // SUV / Crossover
    { label: "DBX", value: "dbx" },
    { label: "DBX707", value: "dbx707" },
    // Grand Tourer & Sedan
    { label: "DB9", value: "db9" },
    { label: "DB11", value: "db11" },
    { label: "DB12", value: "db12" },
    { label: "DBS", value: "dbs" },
    { label: "Rapide", value: "rapide" },
    { label: "Vanquish", value: "vanquish" },
    { label: "Virage", value: "virage" },
    // Sports Car & Hypercar
    { label: "Valhalla", value: "valhalla" },
    { label: "Valkyrie", value: "valkyrie" },
    { label: "Valour", value: "valour" },
    { label: "Vantage", value: "vantage" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  audi: [
    // SUV / Crossover
    { label: "Q2", value: "q2" },
    { label: "Q3", value: "q3" },
    { label: "Q4 e-tron", value: "q4_etron" },
    { label: "Q5", value: "q5" },
    { label: "Q6 e-tron", value: "q6_etron" },
    { label: "Q7", value: "q7" },
    { label: "Q8", value: "q8" },
    { label: "Q8 e-tron", value: "q8_etron" },
    // Sedan & Hatchback
    { label: "A1", value: "a1" },
    { label: "A3", value: "a3" },
    { label: "A4", value: "a4" },
    { label: "A5", value: "a5" },
    { label: "A6", value: "a6" },
    { label: "A6 e-tron", value: "a6_etron" },
    { label: "A7", value: "a7" },
    { label: "A8", value: "a8" },
    // Coupe, Sports Car & Hiệu năng cao (S/RS/e-tron GT)
    { label: "e-tron GT", value: "etron_gt" },
    { label: "R8", value: "r8" },
    { label: "RS3", value: "rs3" },
    { label: "RS4", value: "rs4" },
    { label: "RS5", value: "rs5" },
    { label: "RS6", value: "rs6" },
    { label: "RS7", value: "rs7" },
    { label: "RS Q8", value: "rs_q8" },
    { label: "S3", value: "s3" },
    { label: "S4", value: "s4" },
    { label: "S5", value: "s5" },
    { label: "S6", value: "s6" },
    { label: "S7", value: "s7" },
    { label: "S8", value: "s8" },
    { label: "TT", value: "tt" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  baic: [
    // SUV / Crossover
    { label: "Beijing X3", value: "beijing_x3" },
    { label: "Beijing X5", value: "beijing_x5" },
    { label: "Beijing X7", value: "beijing_x7" },
    { label: "BJ30", value: "bj30" },
    { label: "BJ40", value: "bj40" },
    { label: "BJ60", value: "bj60" },
    { label: "BJ80", value: "bj80" },
    { label: "BJ90", value: "bj90" },
    { label: "Q7", value: "q7" },
    // Sedan & Hatchback
    { label: "Beijing U5", value: "beijing_u5" },
    { label: "Beijing U7", value: "beijing_u7" },
    { label: "EU5", value: "eu5" },
    { label: "EU7", value: "eu7" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  bentley: [
    // SUV
    { label: "Bentayga", value: "bentayga" },
    // Sedan
    { label: "Arnage", value: "arnage" },
    { label: "Flying Spur", value: "flying_spur" },
    { label: "Mulsanne", value: "mulsanne" },
    // Coupe & Convertible
    { label: "Azure", value: "azure" },
    { label: "Bacalar", value: "bacalar" },
    { label: "Batur", value: "batur" },
    { label: "Brooklands", value: "brooklands" },
    { label: "Continental GT", value: "continental_gt" },
    { label: "Continental GTC", value: "continental_gtc" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  bmw: [
    // SUV / Crossover (X Series & iX)
    { label: "iX", value: "ix" },
    { label: "iX1", value: "ix1" },
    { label: "iX2", value: "ix2" },
    { label: "iX3", value: "ix3" },
    { label: "X1", value: "x1" },
    { label: "X2", value: "x2" },
    { label: "X3", value: "x3" },
    { label: "X4", value: "x4" },
    { label: "X5", value: "x5" },
    { label: "X6", value: "x6" },
    { label: "X7", value: "x7" },
    { label: "XM", value: "xm" },
    // Sedan & Hatchback
    { label: "1 Series", value: "1_series" },
    { label: "2 Series", value: "2_series" },
    { label: "3 Series", value: "3_series" },
    { label: "4 Series", value: "4_series" },
    { label: "5 Series", value: "5_series" },
    { label: "6 Series", value: "6_series" },
    { label: "7 Series", value: "7_series" },
    { label: "8 Series", value: "8_series" },
    { label: "i3", value: "i3" },
    { label: "i4", value: "i4" },
    { label: "i5", value: "i5" },
    { label: "i7", value: "i7" },
    // Hiệu năng cao (M Series) & Roadster
    { label: "i8", value: "i8" },
    { label: "M2", value: "m2" },
    { label: "M3", value: "m3" },
    { label: "M4", value: "m4" },
    { label: "M5", value: "m5" },
    { label: "M8", value: "m8" },
    { label: "Z4", value: "z4" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  bugatti: [
    // Hypercar
    { label: "Bolide", value: "bolide" },
    { label: "Centodieci", value: "centodieci" },
    { label: "Chiron", value: "chiron" },
    { label: "Divo", value: "divo" },
    { label: "La Voiture Noire", value: "la_voiture_noire" },
    { label: "Mistral", value: "mistral" },
    { label: "Tourbillon", value: "tourbillon" },
    { label: "Veyron", value: "veyron" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  buick: [
    // SUV / Crossover
    { label: "Enclave", value: "enclave" },
    { label: "Encore", value: "encore" },
    { label: "Encore GX", value: "encore_gx" },
    { label: "Envision", value: "envision" },
    { label: "Envista", value: "envista" },
    { label: "Electra E4", value: "electra_e4" },
    { label: "Electra E5", value: "electra_e5" },
    // Sedan & MPV
    { label: "GL8", value: "gl8" },
    { label: "LaCrosse", value: "lacrosse" },
    { label: "Lucerne", value: "lucerne" },
    { label: "Regal", value: "regal" },
    { label: "Verano", value: "verano" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  byd: [
    // SUV / Crossover
    { label: "Atto 2 (Yuan Up)", value: "atto_2" },
    { label: "Atto 3 (Yuan Plus)", value: "atto_3" },
    { label: "Sea Lion 05", value: "sealion_05" },
    { label: "Sea Lion 07", value: "sealion_07" },
    { label: "Sealion 6 (Song Plus)", value: "sealion_6" },
    { label: "Song L", value: "song_l" },
    { label: "Song Pro", value: "song_pro" },
    { label: "Tang", value: "tang" },
    // Sedan & Hatchback
    { label: "Dolphin", value: "dolphin" },
    { label: "Han", value: "han" },
    { label: "Qin L", value: "qin_l" },
    { label: "Qin Plus", value: "qin_plus" },
    { label: "Seagull (Dolphin Mini)", value: "seagull" },
    { label: "Seal", value: "seal" },
    { label: "Seal 06", value: "seal_06" },
    { label: "Seal U", value: "seal_u" },
    // MPV & Bán tải
    { label: "Denza D9", value: "denza_d9" },
    { label: "M6", value: "m6" },
    { label: "Shark", value: "shark" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  cadillac: [
    // SUV / Crossover
    { label: "Escalade", value: "escalade" },
    { label: "Escalade IQ", value: "escalade_iq" },
    { label: "Lyriq", value: "lyriq" },
    { label: "Optiq", value: "optiq" },
    { label: "SRX", value: "srx" },
    { label: "Vistiq", value: "vistiq" },
    { label: "XT4", value: "xt4" },
    { label: "XT5", value: "xt5" },
    { label: "XT6", value: "xt6" },
    // Sedan
    { label: "ATS", value: "ats" },
    { label: "Celestiq", value: "celestiq" },
    { label: "CT4", value: "ct4" },
    { label: "CT5", value: "ct5" },
    { label: "CT6", value: "ct6" },
    { label: "CTS", value: "cts" },
    { label: "DTS", value: "dts" },
    { label: "XTS", value: "xts" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  changan: [
    // SUV / Crossover
    { label: "CS15", value: "cs15" },
    { label: "CS35 Plus", value: "cs35_plus" },
    { label: "CS55 Plus", value: "cs55_plus" },
    { label: "CS75 Plus", value: "cs75_plus" },
    { label: "CS85 Coupe", value: "cs85_coupe" },
    { label: "CS95", value: "cs95" },
    { label: "Deepal S05", value: "deepal_s05" },
    { label: "Deepal S07", value: "deepal_s07" },
    { label: "UNI-K", value: "uni_k" },
    { label: "UNI-T", value: "uni_t" },
    { label: "UNI-Z", value: "uni_z" },
    // Sedan
    { label: "Alsvin", value: "alsvin" },
    { label: "Deepal L07", value: "deepal_l07" },
    { label: "Eado", value: "eado" },
    { label: "Lumin", value: "lumin" },
    { label: "UNI-V", value: "uni_v" },
    // Bán tải
    { label: "Hunter", value: "hunter" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  chery: [
    // SUV / Crossover
    { label: "EQ1", value: "eq1" },
    { label: "Explore 06", value: "explore_06" },
    { label: "QQ", value: "qq" },
    { label: "Tiggo 2 / Tiggo 3x", value: "tiggo_2" },
    { label: "Tiggo 4 Pro / Tiggo 5x", value: "tiggo_4_pro" },
    { label: "Tiggo 7 Pro", value: "tiggo_7_pro" },
    { label: "Tiggo 8 Pro", value: "tiggo_8_pro" },
    { label: "Tiggo 9", value: "tiggo_9" },
    // Sedan
    { label: "Arrizo 5", value: "arrizo_5" },
    { label: "Arrizo 6", value: "arrizo_6" },
    { label: "Arrizo 8", value: "arrizo_8" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  chevrolet: [
    // SUV / Crossover
    { label: "Blazer", value: "blazer" },
    { label: "Captiva", value: "captiva" },
    { label: "Equinox", value: "equinox" },
    { label: "Groove", value: "groove" },
    { label: "Orlando", value: "orlando" },
    { label: "Suburban", value: "suburban" },
    { label: "Tahoe", value: "tahoe" },
    { label: "Trailblazer", value: "trailblazer" },
    { label: "Traverse", value: "traverse" },
    { label: "Trax", value: "trax" },
    // Sedan & Hatchback
    { label: "Aveo", value: "aveo" },
    { label: "Bolt EV", value: "bolt_ev" },
    { label: "Cruze", value: "cruze" },
    { label: "Impala", value: "impala" },
    { label: "Lacetti", value: "lacetti" },
    { label: "Malibu", value: "malibu" },
    { label: "Onix", value: "onix" },
    { label: "Spark", value: "spark" },
    // Bán tải (Pickup)
    { label: "Colorado", value: "colorado" },
    { label: "Montana", value: "montana" },
    { label: "Silverado", value: "silverado" },
    // Sports Car
    { label: "Camaro", value: "camaro" },
    { label: "Corvette", value: "corvette" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  chrysler: [
    // MPV / Minivan
    { label: "Grand Caravan", value: "grand_caravan" },
    { label: "Pacifica", value: "pacifica" },
    { label: "Town & Country", value: "town_and_country" },
    { label: "Voyager", value: "voyager" },
    // Sedan & Coupe
    { label: "200", value: "200" },
    { label: "300", value: "300" },
    { label: "Crossfire", value: "crossfire" },
    { label: "PT Cruiser", value: "pt_cruiser" },
    { label: "Sebring", value: "sebring" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  citroen: [
    // SUV / Crossover
    { label: "Berlingo", value: "berlingo" },
    { label: "C3 Aircross", value: "c3_aircross" },
    { label: "C4 Cactus", value: "c4_cactus" },
    { label: "C4 X", value: "c4_x" },
    { label: "C5 Aircross", value: "c5_aircross" },
    { label: "C5 X", value: "c5_x" },
    // Sedan & Hatchback
    { label: "Ami", value: "ami" },
    { label: "C1", value: "c1" },
    { label: "C2", value: "c2" },
    { label: "C3", value: "c3" },
    { label: "C4", value: "c4" },
    { label: "C5", value: "c5" },
    { label: "C6", value: "c6" },
    { label: "C-Elysee", value: "c_elysee" },
    // MPV / Van
    { label: "SpaceTourer", value: "spacetourer" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  daewoo: [
    // Sedan & Hatchback
    { label: "Cielo", value: "cielo" },
    { label: "Gentra", value: "gentra" },
    { label: "Kalos", value: "kalos" },
    { label: "Lacetti", value: "lacetti" },
    { label: "Lanos", value: "lanos" },
    { label: "Leganza", value: "leganza" },
    { label: "Magnus", value: "magnus" },
    { label: "Matiz", value: "matiz" },
    { label: "Nexia", value: "nexia" },
    { label: "Nubira", value: "nubira" },
    { label: "Tosca", value: "tosca" },
    // SUV & MPV
    { label: "Korando", value: "korando" },
    { label: "Musso", value: "musso" },
    { label: "Rezzo", value: "rezzo" },
    { label: "Winstorm", value: "winstorm" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  daihatsu: [
    // SUV / Crossover
    { label: "Rocky", value: "rocky" },
    { label: "Taft", value: "taft" },
    { label: "Terios", value: "terios" },
    // Hatchback & Kei Car
    { label: "Ayla", value: "ayla" },
    { label: "Boon", value: "boon" },
    { label: "Charade", value: "charade" },
    { label: "Copen", value: "copen" },
    { label: "Cuore", value: "cuore" },
    { label: "Mira", value: "mira" },
    { label: "Move", value: "move" },
    { label: "Sirion", value: "sirion" },
    { label: "Tanto", value: "tanto" },
    // MPV / Van
    { label: "Citivan", value: "citivan" },
    { label: "Gran Max", value: "gran_max" },
    { label: "Hijet", value: "hijet" },
    { label: "Luxio", value: "luxio" },
    { label: "Sigra", value: "sigra" },
    { label: "Xenia", value: "xenia" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  dodge: [
    // SUV & MPV
    { label: "Durango", value: "durango" },
    { label: "Grand Caravan", value: "grand_caravan" },
    { label: "Hornet", value: "hornet" },
    { label: "Journey", value: "journey" },
    { label: "Nitro", value: "nitro" },
    // Muscle Car & Sedan
    { label: "Avenger", value: "avenger" },
    { label: "Caliber", value: "caliber" },
    { label: "Challenger", value: "challenger" },
    { label: "Charger", value: "charger" },
    { label: "Dart", value: "dart" },
    { label: "Viper", value: "viper" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  dongfeng: [
    // SUV / Crossover
    { label: "Aeolus AX7", value: "aeolus_ax7" },
    { label: "Aeolus Huge", value: "aeolus_huge" },
    { label: "Forthing T5 EVO", value: "forthing_t5_evo" },
    { label: "Mage", value: "mage" },
    { label: "M-Hero 917", value: "m_hero_917" },
    { label: "Voyah Free", value: "voyah_free" },
    // Sedan & Hatchback
    { label: "Aeolus Shine", value: "aeolus_shine" },
    { label: "Aeolus Yixuan", value: "aeolus_yixuan" },
    { label: "Box (Nammi 01)", value: "box" },
    { label: "eπ 007", value: "epi_007" },
    { label: "S50", value: "s50" },
    // MPV & Bán tải
    { label: "Forthing M7", value: "forthing_m7" },
    { label: "Forthing U-Tour", value: "forthing_u_tour" },
    { label: "Rich 6", value: "rich_6" },
    { label: "Voyah Dream", value: "voyah_dream" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  ferrari: [
    // SUV
    { label: "Purosangue", value: "purosangue" },
    // Sports Car & GT
    { label: "12Cilindri", value: "12cilindri" },
    { label: "296 GTB / GTS", value: "296_gtb" },
    { label: "360 Modena", value: "360_modena" },
    { label: "458 Italia / Spider", value: "458_italia" },
    { label: "488 GTB / Pista", value: "488_gtb" },
    { label: "812 Superfast / GTS", value: "812_superfast" },
    { label: "California", value: "california" },
    { label: "F8 Tributo / Spider", value: "f8_tributo" },
    { label: "F12berlinetta", value: "f12berlinetta" },
    { label: "F430", value: "f430" },
    { label: "FF", value: "ff" },
    { label: "GTC4Lusso", value: "gtc4lusso" },
    { label: "Portofino", value: "portofino" },
    { label: "Roma", value: "roma" },
    // Supercar & Hypercar
    { label: "Daytona SP3", value: "daytona_sp3" },
    { label: "Enzo", value: "enzo" },
    { label: "F40", value: "f40" },
    { label: "F50", value: "f50" },
    { label: "F80", value: "f80" },
    { label: "LaFerrari", value: "laferrari" },
    { label: "Monza SP1 / SP2", value: "monza_sp" },
    { label: "SF90 Stradale / Spider", value: "sf90_stradale" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  fiat: [
    // SUV / Crossover
    { label: "500X", value: "500x" },
    { label: "600", value: "600" },
    { label: "Fastback", value: "fastback" },
    { label: "Pulse", value: "pulse" },
    // Sedan & Hatchback
    { label: "500", value: "500" },
    { label: "500e", value: "500e" },
    { label: "500L", value: "500l" },
    { label: "Albea", value: "albea" },
    { label: "Argo", value: "argo" },
    { label: "Bravo", value: "bravo" },
    { label: "Cronos", value: "cronos" },
    { label: "Grande Punto", value: "grande_punto" },
    { label: "Linea", value: "linea" },
    { label: "Panda", value: "panda" },
    { label: "Punto", value: "punto" },
    { label: "Siena", value: "siena" },
    { label: "Tempra", value: "tempra" },
    { label: "Tipo", value: "tipo" },
    { label: "Uno", value: "uno" },
    // Roadster & Commercial
    { label: "124 Spider", value: "124_spider" },
    { label: "Doblo", value: "doblo" },
    { label: "Ducato", value: "ducato" },
    { label: "Strada", value: "strada" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  ford: [
    // SUV / Crossover
    { label: "Bronco", value: "bronco" },
    { label: "Bronco Sport", value: "bronco_sport" },
    { label: "EcoSport", value: "ecosport" },
    { label: "Edge", value: "edge" },
    { label: "Escape", value: "escape" },
    { label: "Everest", value: "everest" },
    { label: "Expedition", value: "expedition" },
    { label: "Explorer", value: "explorer" },
    { label: "Kuga", value: "kuga" },
    { label: "Mustang Mach-E", value: "mustang_mach_e" },
    { label: "Puma", value: "puma" },
    { label: "Territory", value: "territory" },
    // Sedan & Hatchback
    { label: "Fiesta", value: "fiesta" },
    { label: "Focus", value: "focus" },
    { label: "Fusion", value: "fusion" },
    { label: "Laser", value: "laser" },
    { label: "Mondeo", value: "mondeo" },
    { label: "Taurus", value: "taurus" },
    // Bán tải & Van
    { label: "F-150", value: "f_150" },
    { label: "F-150 Lightning", value: "f_150_lightning" },
    { label: "Maverick", value: "maverick" },
    { label: "Ranger", value: "ranger" },
    { label: "Ranger Raptor", value: "ranger_raptor" },
    { label: "Tourneo", value: "tourneo" },
    { label: "Transit", value: "transit" },
    // Sports Car
    { label: "GT", value: "gt" },
    { label: "Mustang", value: "mustang" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  gac: [
    // SUV / Crossover
    { label: "Emkoo", value: "emkoo" },
    { label: "GS3", value: "gs3" },
    { label: "GS3 Emzoom", value: "gs3_emzoom" },
    { label: "GS4", value: "gs4" },
    { label: "GS5", value: "gs5" },
    { label: "GS8", value: "gs8" },
    // Sedan
    { label: "Empow", value: "empow" },
    { label: "GA4", value: "ga4" },
    { label: "GA6", value: "ga6" },
    { label: "GA8", value: "ga8" },
    // MPV
    { label: "E8", value: "e8" },
    { label: "E9", value: "e9" },
    { label: "M6 Pro", value: "m6_pro" },
    { label: "M8", value: "m8" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  geely: [
    // SUV / Crossover
    { label: "Azkarra (Boyue)", value: "azkarra" },
    { label: "Cityray", value: "cityray" },
    { label: "Coolray", value: "coolray" },
    { label: "EX5 (Galaxy E5)", value: "ex5" },
    { label: "Geometry C", value: "geometry_c" },
    { label: "Monjaro (Xingyue L)", value: "monjaro" },
    { label: "Okavango (Haoyue)", value: "okavango" },
    { label: "Starray (Boyue L)", value: "starray" },
    { label: "Tugella (Xingyue)", value: "tugella" },
    // Sedan & Hatchback
    { label: "Binrui", value: "binrui" },
    { label: "Emgrand", value: "emgrand" },
    { label: "Galaxy E8", value: "galaxy_e8" },
    { label: "Geometry A", value: "geometry_a" },
    { label: "Panda Mini", value: "panda_mini" },
    { label: "Preface (Xingrui)", value: "preface" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  genesis: [
    // SUV / Crossover
    { label: "GV60", value: "gv60" },
    { label: "GV70", value: "gv70" },
    { label: "GV80", value: "gv80" },
    { label: "GV80 Coupe", value: "gv80_coupe" },
    // Sedan
    { label: "G70", value: "g70" },
    { label: "G80", value: "g80" },
    { label: "G90", value: "g90" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  gmc: [
    // SUV / Crossover
    { label: "Acadia", value: "acadia" },
    { label: "Hummer EV SUV", value: "hummer_ev_suv" },
    { label: "Terrain", value: "terrain" },
    { label: "Yukon", value: "yukon" },
    { label: "Yukon XL", value: "yukon_xl" },
    // Bán tải (Pickup) & Van
    { label: "Canyon", value: "canyon" },
    { label: "Hummer EV Pickup", value: "hummer_ev_pickup" },
    { label: "Savana", value: "savana" },
    { label: "Sierra 1500", value: "sierra_1500" },
    { label: "Sierra HD", value: "sierra_hd" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  haima: [
    // SUV / Crossover
    { label: "8S", value: "8s" },
    { label: "S5", value: "s5" },
    { label: "S7", value: "s7" },
    // Sedan & MPV
    { label: "2", value: "2" },
    { label: "3", value: "3" },
    { label: "7X", value: "7x" },
    { label: "7X-E", value: "7x_e" },
    { label: "M3", value: "m3" },
    { label: "M6", value: "m6" },
    { label: "V70", value: "v70" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  haval: [
    // SUV / Crossover
    { label: "Big Dog (Dargo)", value: "dargo" },
    { label: "F7", value: "f7" },
    { label: "F7x", value: "f7x" },
    { label: "H2", value: "h2" },
    { label: "H6", value: "h6" },
    { label: "H6 GT", value: "h6_gt" },
    { label: "H9", value: "h9" },
    { label: "Jolion", value: "jolion" },
    { label: "M6", value: "m6" },
    { label: "Raptor", value: "raptor" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  honda: [
    // SUV / Crossover
    { label: "BR-V", value: "br_v" },
    { label: "CR-V", value: "cr_v" },
    { label: "e:Ny1", value: "eny1" },
    { label: "Elevate", value: "elevate" },
    { label: "HR-V", value: "hr_v" },
    { label: "Passport", value: "passport" },
    { label: "Pilot", value: "pilot" },
    { label: "Prologue", value: "prologue" },
    { label: "WR-V", value: "wr_v" },
    { label: "ZR-V", value: "zr_v" },
    // Sedan & Hatchback
    { label: "Accord", value: "accord" },
    { label: "Brio", value: "brio" },
    { label: "City", value: "city" },
    { label: "Civic", value: "civic" },
    { label: "Civic Type R", value: "civic_type_r" },
    { label: "e", value: "e" },
    { label: "Fit / Jazz", value: "jazz" },
    { label: "Insight", value: "insight" },
    // MPV & Bán tải
    { label: "Freed", value: "freed" },
    { label: "Mobilio", value: "mobilio" },
    { label: "Odyssey", value: "odyssey" },
    { label: "Ridgeline", value: "ridgeline" },
    { label: "Stepwgn", value: "stepwgn" },
    // Sports Car
    { label: "CR-Z", value: "cr_z" },
    { label: "NSX", value: "nsx" },
    { label: "S2000", value: "s2000" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  hongqi: [
    // SUV / Crossover
    { label: "E-HS3", value: "e_hs3" },
    { label: "E-HS9", value: "e_hs9" },
    { label: "HS3", value: "hs3" },
    { label: "HS5", value: "hs5" },
    { label: "HS7", value: "hs7" },
    { label: "LS7", value: "ls7" },
    // Sedan & Limousine
    { label: "E-QM5", value: "e_qm5" },
    { label: "EH7", value: "eh7" },
    { label: "H5", value: "h5" },
    { label: "H6", value: "h6" },
    { label: "H7", value: "h7" },
    { label: "H9", value: "h9" },
    { label: "L5", value: "l5" },
    // MPV
    { label: "HQ9", value: "hq9" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  hyundai: [
    // SUV / Crossover
    { label: "Bayon", value: "bayon" },
    { label: "Casper", value: "casper" },
    { label: "Creta", value: "creta" },
    { label: "Galloper", value: "galloper" },
    { label: "Ioniq 5", value: "ioniq_5" },
    { label: "Ioniq 9", value: "ioniq_9" },
    { label: "Kona", value: "kona" },
    { label: "Nexo", value: "nexo" },
    { label: "Palisade", value: "palisade" },
    { label: "Santa Fe", value: "santa_fe" },
    { label: "Terracan", value: "terracan" },
    { label: "Tucson", value: "tucson" },
    { label: "Venue", value: "venue" },
    // Sedan & Hatchback
    { label: "Accent", value: "accent" },
    { label: "Avante", value: "avante" },
    { label: "Azera / Grandeur", value: "grandeur" },
    { label: "Elantra", value: "elantra" },
    { label: "Getz", value: "getz" },
    { label: "Grand i10", value: "grand_i10" },
    { label: "i20", value: "i20" },
    { label: "i30", value: "i30" },
    { label: "Ioniq", value: "ioniq" },
    { label: "Ioniq 6", value: "ioniq_6" },
    { label: "Sonata", value: "sonata" },
    { label: "Verna", value: "verna" },
    // MPV & Thương mại
    { label: "Custin", value: "custin" },
    { label: "Mighty", value: "mighty" },
    { label: "Porter", value: "porter" },
    { label: "Solati", value: "solati" },
    { label: "Starex", value: "starex" },
    { label: "Stargazer", value: "stargazer" },
    { label: "Staria", value: "staria" },
    // Bán tải & Thể thao
    { label: "Genesis Coupe", value: "genesis_coupe" },
    { label: "Santa Cruz", value: "santa_cruz" },
    { label: "Veloster", value: "veloster" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  infiniti: [
    // SUV / Crossover
    { label: "EX", value: "ex" },
    { label: "FX", value: "fx" },
    { label: "JX", value: "jx" },
    { label: "QX30", value: "qx30" },
    { label: "QX50", value: "qx50" },
    { label: "QX55", value: "qx55" },
    { label: "QX60", value: "qx60" },
    { label: "QX70", value: "qx70" },
    { label: "QX80", value: "qx80" },
    // Sedan & Coupe
    { label: "G25 / G35 / G37", value: "g_series" },
    { label: "M35 / M37 / M56", value: "m_series" },
    { label: "Q30", value: "q30" },
    { label: "Q40", value: "q40" },
    { label: "Q50", value: "q50" },
    { label: "Q60", value: "q60" },
    { label: "Q70", value: "q70" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  isuzu: [
    // SUV
    { label: "Hi-Lander", value: "hi_lander" },
    { label: "mu-X", value: "mu_x" },
    { label: "Trooper", value: "trooper" },
    // Bán tải & Thương mại
    { label: "D-Max", value: "d_max" },
    { label: "N-Series (QKR / NMR / NPR)", value: "n_series" },
    { label: "Panther", value: "panther" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  jaecoo: [
    // SUV / Crossover
    { label: "J5", value: "j5" },
    { label: "J6 (iCar 03)", value: "j6" },
    { label: "J7", value: "j7" },
    { label: "J7 PHEV", value: "j7_phev" },
    { label: "J8", value: "j8" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  jaguar: [
    // SUV / Crossover
    { label: "E-Pace", value: "e_pace" },
    { label: "F-Pace", value: "f_pace" },
    { label: "I-Pace", value: "i_pace" },
    // Sedan
    { label: "S-Type", value: "s_type" },
    { label: "X-Type", value: "x_type" },
    { label: "XE", value: "xe" },
    { label: "XF", value: "xf" },
    { label: "XJ", value: "xj" },
    { label: "XJL", value: "xjl" },
    // Sports Car
    { label: "F-Type", value: "f_type" },
    { label: "XK", value: "xk" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  jeep: [
    // SUV / Off-road
    { label: "Avenger", value: "avenger" },
    { label: "Cherokee", value: "cherokee" },
    { label: "Commander", value: "commander" },
    { label: "Compass", value: "compass" },
    { label: "Grand Cherokee", value: "grand_cherokee" },
    { label: "Grand Wagoneer", value: "grand_wagoneer" },
    { label: "Patriot", value: "patriot" },
    { label: "Recon", value: "recon" },
    { label: "Renegade", value: "renegade" },
    { label: "Wagoneer", value: "wagoneer" },
    { label: "Wagoneer S", value: "wagoneer_s" },
    { label: "Wrangler", value: "wrangler" },
    // Bán tải
    { label: "Gladiator", value: "gladiator" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  kia: [
    // SUV / Crossover
    { label: "EV3", value: "ev3" },
    { label: "EV5", value: "ev5" },
    { label: "EV6", value: "ev6" },
    { label: "EV9", value: "ev9" },
    { label: "Mohave", value: "mohave" },
    { label: "Niro", value: "niro" },
    { label: "Seltos", value: "seltos" },
    { label: "Sonet", value: "sonet" },
    { label: "Sorento", value: "sorento" },
    { label: "Soul", value: "soul" },
    { label: "Sportage", value: "sportage" },
    { label: "Stonic", value: "stonic" },
    { label: "Syros", value: "syros" },
    { label: "Telluride", value: "telluride" },
    // Sedan & Hatchback
    { label: "Ceed", value: "ceed" },
    { label: "Cerato", value: "cerato" },
    { label: "Forte", value: "forte" },
    { label: "K3", value: "k3" },
    { label: "K4", value: "k4" },
    { label: "K5", value: "k5" },
    { label: "K7 / Cadenza", value: "k7" },
    { label: "K8", value: "k8" },
    { label: "K9 / Quoris", value: "k9" },
    { label: "Morning / Picanto", value: "morning" },
    { label: "Optima", value: "optima" },
    { label: "Pride / CD5", value: "pride" },
    { label: "Rio", value: "rio" },
    { label: "Soluto", value: "soluto" },
    { label: "Stinger", value: "stinger" },
    // MPV & Bán tải
    { label: "Carens", value: "carens" },
    { label: "Carnival", value: "carnival" },
    { label: "Rondo", value: "rondo" },
    { label: "Sedona", value: "sedona" },
    { label: "Tasman", value: "tasman" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  lamborghini: [
    // SUV
    { label: "Urus", value: "urus" },
    { label: "Urus SE", value: "urus_se" },
    // Supercar & Hypercar
    { label: "Aventador", value: "aventador" },
    { label: "Centenario", value: "centenario" },
    { label: "Countach", value: "countach" },
    { label: "Diablo", value: "diablo" },
    { label: "Gallardo", value: "gallardo" },
    { label: "Huracan", value: "huracan" },
    { label: "Murcielago", value: "murcielago" },
    { label: "Revuelto", value: "revuelto" },
    { label: "Sian", value: "sian" },
    { label: "Temerario", value: "temerario" },
    { label: "Veneno", value: "veneno" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  land_rover: [
    // Defender & Discovery
    { label: "Defender 90", value: "defender_90" },
    { label: "Defender 110", value: "defender_110" },
    { label: "Defender 130", value: "defender_130" },
    { label: "Discovery", value: "discovery" },
    { label: "Discovery Sport", value: "discovery_sport" },
    { label: "Freelander", value: "freelander" },
    // Range Rover Family
    { label: "Range Rover", value: "range_rover" },
    { label: "Range Rover Evoque", value: "range_rover_evoque" },
    { label: "Range Rover Sport", value: "range_rover_sport" },
    { label: "Range Rover Velar", value: "range_rover_velar" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  lexus: [
    // SUV / Crossover
    { label: "GX", value: "gx" },
    { label: "LBX", value: "lbx" },
    { label: "LX", value: "lx" },
    { label: "NX", value: "nx" },
    { label: "RX", value: "rx" },
    { label: "RZ", value: "rz" },
    { label: "TX", value: "tx" },
    { label: "UX", value: "ux" },
    // Sedan & Hatchback
    { label: "CT", value: "ct" },
    { label: "ES", value: "es" },
    { label: "GS", value: "gs" },
    { label: "HS", value: "hs" },
    { label: "IS", value: "is" },
    { label: "LS", value: "ls" },
    // MPV
    { label: "LM", value: "lm" },
    // Coupe & Supercar
    { label: "LC", value: "lc" },
    { label: "LFA", value: "lfa" },
    { label: "RC", value: "rc" },
    { label: "SC", value: "sc" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  lincoln: [
    // SUV / Crossover
    { label: "Aviator", value: "aviator" },
    { label: "Corsair", value: "corsair" },
    { label: "MKC", value: "mkc" },
    { label: "MKT", value: "mkt" },
    { label: "MKX", value: "mkx" },
    { label: "Nautilus", value: "nautilus" },
    { label: "Navigator", value: "navigator" },
    // Sedan
    { label: "Continental", value: "continental" },
    { label: "MKS", value: "mks" },
    { label: "MKZ", value: "mkz" },
    { label: "Town Car", value: "town_car" },
    { label: "Zephyr", value: "zephyr" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  lotus: [
    // SUV & Sedan điện
    { label: "Eletre", value: "eletre" },
    { label: "Emeya", value: "emeya" },
    // Sports Car & Hypercar
    { label: "Elise", value: "elise" },
    { label: "Emira", value: "emira" },
    { label: "Evija", value: "evija" },
    { label: "Evora", value: "evora" },
    { label: "Exige", value: "exige" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  lynk_and_co: [
    // SUV / Crossover
    { label: "01", value: "01" },
    { label: "02", value: "02" },
    { label: "05", value: "05" },
    { label: "06", value: "06" },
    { label: "08", value: "08" },
    { label: "09", value: "09" },
    { label: "900", value: "900" },
    // Sedan
    { label: "03", value: "03" },
    { label: "03+", value: "03_plus" },
    { label: "07", value: "07" },
    { label: "Z10", value: "z10" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  mahindra: [
    // SUV / Off-road
    { label: "Alturas G4", value: "alturas_g4" },
    { label: "BE 6", value: "be_6" },
    { label: "Bolero", value: "bolero" },
    { label: "Scorpio", value: "scorpio" },
    { label: "Scorpio-N", value: "scorpio_n" },
    { label: "Thar", value: "thar" },
    { label: "Thar Roxx", value: "thar_roxx" },
    { label: "XEV 9e", value: "xev_9e" },
    { label: "XUV 3XO", value: "xuv_3xo" },
    { label: "XUV300", value: "xuv300" },
    { label: "XUV400", value: "xuv400" },
    { label: "XUV500", value: "xuv500" },
    { label: "XUV700", value: "xuv700" },
    // MPV & Bán tải
    { label: "Marazzo", value: "marazzo" },
    { label: "Pik-Up", value: "pik_up" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  maserati: [
    // SUV
    { label: "Grecale", value: "grecale" },
    { label: "Levante", value: "levante" },
    // Sedan
    { label: "Ghibli", value: "ghibli" },
    { label: "Quattroporte", value: "quattroporte" },
    // Coupe, Convertible & Supercar
    { label: "GranCabrio", value: "grancabrio" },
    { label: "GranTurismo", value: "granturismo" },
    { label: "MC12", value: "mc12" },
    { label: "MC20", value: "mc20" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  maybach: [
    // Sedan & Limousine
    { label: "57", value: "57" },
    { label: "62", value: "62" },
    { label: "Pullman", value: "pullman" },
    { label: "S 450", value: "s_450" },
    { label: "S 480", value: "s_480" },
    { label: "S 500 / S 560 / S 580", value: "s_580" },
    { label: "S 600 / S 650 / S 680", value: "s_680" },
    // SUV & Roadster
    { label: "EQS 680 SUV", value: "eqs_680_suv" },
    { label: "GLS 600", value: "gls_600" },
    { label: "SL 680 Monogram", value: "sl_680" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  mazda: [
    // SUV / Crossover
    { label: "CX-3", value: "cx_3" },
    { label: "CX-30", value: "cx_30" },
    { label: "CX-4", value: "cx_4" },
    { label: "CX-5", value: "cx_5" },
    { label: "CX-50", value: "cx_50" },
    { label: "CX-60", value: "cx_60" },
    { label: "CX-7", value: "cx_7" },
    { label: "CX-70", value: "cx_70" },
    { label: "CX-8", value: "cx_8" },
    { label: "CX-80", value: "cx_80" },
    { label: "CX-9", value: "cx_9" },
    { label: "CX-90", value: "cx_90" },
    { label: "MX-30", value: "mx_30" },
    // Sedan & Hatchback
    { label: "323", value: "323" },
    { label: "626", value: "626" },
    { label: "EZ-6", value: "ez_6" },
    { label: "Mazda2", value: "mazda2" },
    { label: "Mazda3", value: "mazda3" },
    { label: "Mazda6", value: "mazda6" },
    // MPV & Bán tải
    { label: "BT-50", value: "bt_50" },
    { label: "Mazda5", value: "mazda5" },
    { label: "Premacy", value: "premacy" },
    // Sports Car
    { label: "MX-5 Miata", value: "mx_5" },
    { label: "RX-7", value: "rx_7" },
    { label: "RX-8", value: "rx_8" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  mclaren: [
    // Supercar & GT
    { label: "12C", value: "12c" },
    { label: "540C", value: "540c" },
    { label: "570S / 570GT", value: "570s" },
    { label: "600LT", value: "600lt" },
    { label: "650S", value: "650s" },
    { label: "675LT", value: "675lt" },
    { label: "720S", value: "720s" },
    { label: "750S", value: "750s" },
    { label: "765LT", value: "765lt" },
    { label: "Artura", value: "artura" },
    { label: "GT / GTS", value: "gt" },
    // Hypercar (Ultimate Series)
    { label: "Elva", value: "elva" },
    { label: "F1", value: "f1" },
    { label: "P1", value: "p1" },
    { label: "Senna", value: "senna" },
    { label: "Speedtail", value: "speedtail" },
    { label: "W1", value: "w1" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  mercedes_benz: [
    // SUV / Crossover
    { label: "EQA", value: "eqa" },
    { label: "EQB", value: "eqb" },
    { label: "EQC", value: "eqc" },
    { label: "EQE SUV", value: "eqe_suv" },
    { label: "EQS SUV", value: "eqs_suv" },
    { label: "G-Class (G 63 / G 500 / G 580)", value: "g_class" },
    { label: "GLA", value: "gla" },
    { label: "GLB", value: "glb" },
    { label: "GLC", value: "glc" },
    { label: "GLC Coupe", value: "glc_coupe" },
    { label: "GLE", value: "gle" },
    { label: "GLE Coupe", value: "gle_coupe" },
    { label: "GLK", value: "glk" },
    { label: "GLS", value: "gls" },
    { label: "ML-Class", value: "ml_class" },
    // Sedan & Hatchback
    { label: "A-Class", value: "a_class" },
    { label: "B-Class", value: "b_class" },
    { label: "C-Class", value: "c_class" },
    { label: "CLA", value: "cla" },
    { label: "CLS", value: "cls" },
    { label: "E-Class", value: "e_class" },
    { label: "EQE", value: "eqe" },
    { label: "EQS", value: "eqs" },
    { label: "S-Class", value: "s_class" },
    // Coupe, Roadster & AMG
    { label: "AMG GT", value: "amg_gt" },
    { label: "AMG ONE", value: "amg_one" },
    { label: "CLE", value: "cle" },
    { label: "SL-Class", value: "sl_class" },
    { label: "SLC / SLK", value: "slk" },
    { label: "SLS AMG", value: "sls_amg" },
    // MPV & Van
    { label: "EQV", value: "eqv" },
    { label: "R-Class", value: "r_class" },
    { label: "Sprinter", value: "sprinter" },
    { label: "V-Class / Vito", value: "v_class" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  mg: [
    // SUV / Crossover
    { label: "GS", value: "gs" },
    { label: "HS", value: "hs" },
    { label: "Marvel R", value: "marvel_r" },
    { label: "One", value: "one" },
    { label: "RX5", value: "rx5" },
    { label: "S5 EV", value: "s5_ev" },
    { label: "ZS", value: "zs" },
    // Sedan & Hatchback
    { label: "MG3", value: "mg3" },
    { label: "MG4 EV", value: "mg4_ev" },
    { label: "MG5", value: "mg5" },
    { label: "MG6", value: "mg6" },
    { label: "MG7", value: "mg7" },
    // MPV & Sports Car
    { label: "Cyberster", value: "cyberster" },
    { label: "G50", value: "g50" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  mini: [
    // SUV / Crossover
    { label: "Aceman", value: "aceman" },
    { label: "Countryman", value: "countryman" },
    { label: "Paceman", value: "paceman" },
    // Hatchback, Coupe & Convertible
    { label: "Clubman", value: "clubman" },
    { label: "Convertible", value: "convertible" },
    { label: "Cooper 3-Door", value: "cooper_3_door" },
    { label: "Cooper 5-Door", value: "cooper_5_door" },
    { label: "Cooper Electric", value: "cooper_electric" },
    { label: "John Cooper Works (JCW)", value: "jcw" },
    { label: "Roadster", value: "roadster" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  mitsubishi: [
    // SUV / Crossover
    { label: "ASX", value: "asx" },
    { label: "Eclipse Cross", value: "eclipse_cross" },
    { label: "Outlander", value: "outlander" },
    { label: "Outlander Sport", value: "outlander_sport" },
    { label: "Pajero", value: "pajero" },
    { label: "Pajero Sport", value: "pajero_sport" },
    { label: "Xforce", value: "xforce" },
    // Sedan & Hatchback
    { label: "Attrage", value: "attrage" },
    { label: "Galant", value: "galant" },
    { label: "Lancer", value: "lancer" },
    { label: "Lancer Evolution", value: "lancer_evo" },
    { label: "Mirage", value: "mirage" },
    // MPV & Bán tải
    { label: "Destinator", value: "destinator" },
    { label: "Grandis", value: "grandis" },
    { label: "Jolie", value: "jolie" },
    { label: "Triton", value: "triton" },
    { label: "Xpander", value: "xpander" },
    { label: "Xpander Cross", value: "xpander_cross" },
    { label: "Zinger", value: "zinger" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  nissan: [
    // SUV / Crossover
    { label: "Ariya", value: "ariya" },
    { label: "Armada", value: "armada" },
    { label: "Juke", value: "juke" },
    { label: "Kicks", value: "kicks" },
    { label: "Magnite", value: "magnite" },
    { label: "Murano", value: "murano" },
    { label: "Pathfinder", value: "pathfinder" },
    { label: "Patrol", value: "patrol" },
    { label: "Qashqai", value: "qashqai" },
    { label: "Rogue", value: "rogue" },
    { label: "Terra", value: "terra" },
    { label: "X-Trail", value: "x_trail" },
    // Sedan & Hatchback
    { label: "Almera", value: "almera" },
    { label: "Altima", value: "altima" },
    { label: "Bluebird", value: "bluebird" },
    { label: "Leaf", value: "leaf" },
    { label: "Maxima", value: "maxima" },
    { label: "Micra / March", value: "march" },
    { label: "Note", value: "note" },
    { label: "Sentra", value: "sentra" },
    { label: "Sunny", value: "sunny" },
    { label: "Sylphy", value: "sylphy" },
    { label: "Teana", value: "teana" },
    { label: "Tiida", value: "tiida" },
    { label: "Versa", value: "versa" },
    // MPV & Bán tải
    { label: "Elgrand", value: "elgrand" },
    { label: "Frontier", value: "frontier" },
    { label: "Grand Livina", value: "grand_livina" },
    { label: "Navara", value: "navara" },
    { label: "Serena", value: "serena" },
    { label: "Urvan / NV350", value: "urvan" },
    // Sports Car
    { label: "350Z", value: "350z" },
    { label: "370Z", value: "370z" },
    { label: "GT-R", value: "gt_r" },
    { label: "Z", value: "z" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  omoda: [
    // SUV / Crossover
    { label: "C5 (Omoda 5)", value: "c5" },
    { label: "C7", value: "c7" },
    { label: "C9", value: "c9" },
    { label: "E5", value: "e5" },
    // Sedan
    { label: "S5", value: "s5" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  opel: [
    // SUV / Crossover
    { label: "Crossland", value: "crossland" },
    { label: "Frontera", value: "frontera" },
    { label: "Grandland", value: "grandland" },
    { label: "Mokka", value: "mokka" },
    // Sedan & Hatchback
    { label: "Adam", value: "adam" },
    { label: "Astra", value: "astra" },
    { label: "Corsa", value: "corsa" },
    { label: "Insignia", value: "insignia" },
    // MPV & Van
    { label: "Combo", value: "combo" },
    { label: "Meriva", value: "meriva" },
    { label: "Vivaro", value: "vivaro" },
    { label: "Zafira", value: "zafira" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  pagani: [
    // Hypercar
    { label: "Huayra", value: "huayra" },
    { label: "Huayra BC", value: "huayra_bc" },
    { label: "Huayra R", value: "huayra_r" },
    { label: "Imola", value: "imola" },
    { label: "Utopia", value: "utopia" },
    { label: "Zonda", value: "zonda" },
    { label: "Zonda Cinque", value: "zonda_cinque" },
    { label: "Zonda F", value: "zonda_f" },
    { label: "Zonda R", value: "zonda_r" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  perodua: [
    // SUV / Crossover
    { label: "Aruz", value: "aruz" },
    { label: "Ativa", value: "ativa" },
    { label: "Kembara", value: "kembara" },
    // Sedan & Hatchback
    { label: "Axia", value: "axia" },
    { label: "Bezza", value: "bezza" },
    { label: "Kancil", value: "kancil" },
    { label: "Kelisa", value: "kelisa" },
    { label: "Myvi", value: "myvi" },
    { label: "Viva", value: "viva" },
    // MPV
    { label: "Alza", value: "alza" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  peugeot: [
    // SUV / Crossover
    { label: "2008", value: "2008" },
    { label: "3008", value: "3008" },
    { label: "4008", value: "4008" },
    { label: "408", value: "408" },
    { label: "5008", value: "5008" },
    // Sedan & Hatchback
    { label: "108", value: "108" },
    { label: "206", value: "206" },
    { label: "207", value: "207" },
    { label: "208", value: "208" },
    { label: "301", value: "301" },
    { label: "308", value: "308" },
    { label: "508", value: "508" },
    // MPV, Bán tải & Coupe
    { label: "Landtrek", value: "landtrek" },
    { label: "RCZ", value: "rcz" },
    { label: "Rifter", value: "rifter" },
    { label: "Traveller", value: "traveller" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  polestar: [
    // SUV / Crossover
    { label: "Polestar 3", value: "polestar_3" },
    { label: "Polestar 4", value: "polestar_4" },
    // Sedan & Coupe
    { label: "Polestar 1", value: "polestar_1" },
    { label: "Polestar 2", value: "polestar_2" },
    { label: "Polestar 5", value: "polestar_5" },
    { label: "Polestar 6", value: "polestar_6" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  porsche: [
    // SUV
    { label: "Cayenne", value: "cayenne" },
    { label: "Cayenne Coupe", value: "cayenne_coupe" },
    { label: "Macan", value: "macan" },
    { label: "Macan Electric", value: "macan_electric" },
    // Sedan & Wagon
    { label: "Panamera", value: "panamera" },
    { label: "Taycan", value: "taycan" },
    { label: "Taycan Cross Turismo", value: "taycan_cross_turismo" },
    // Sports Car & Supercar
    { label: "718 Boxster", value: "718_boxster" },
    { label: "718 Cayman", value: "718_cayman" },
    { label: "911 Carrera", value: "911_carrera" },
    { label: "911 GT3 / GT3 RS", value: "911_gt3" },
    { label: "911 Targa", value: "911_targa" },
    { label: "911 Turbo / Turbo S", value: "911_turbo" },
    { label: "918 Spyder", value: "918_spyder" },
    { label: "Carrera GT", value: "carrera_gt" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  proton: [
    // SUV / Crossover
    { label: "X50", value: "x50" },
    { label: "X70", value: "x70" },
    { label: "X90", value: "x90" },
    // Sedan & Hatchback
    { label: "e.MAS 7", value: "emas_7" },
    { label: "Iriz", value: "iriz" },
    { label: "Perdana", value: "perdana" },
    { label: "Persona", value: "persona" },
    { label: "Preve", value: "preve" },
    { label: "S70", value: "s70" },
    { label: "Saga", value: "saga" },
    { label: "Wira", value: "wira" },
    // MPV
    { label: "Exora", value: "exora" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  ram: [
    // Bán tải (Pickup)
    { label: "1500", value: "1500" },
    { label: "1500 REV", value: "1500_rev" },
    { label: "1500 TRX", value: "1500_trx" },
    { label: "2500", value: "2500" },
    { label: "3500", value: "3500" },
    { label: "700", value: "700" },
    { label: "Rampage", value: "rampage" },
    // Van
    { label: "ProMaster", value: "promaster" },
    { label: "ProMaster City", value: "promaster_city" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  renault: [
    // SUV / Crossover
    { label: "Arkana", value: "arkana" },
    { label: "Austral", value: "austral" },
    { label: "Captur", value: "captur" },
    { label: "Duster", value: "duster" },
    { label: "Espace", value: "espace" },
    { label: "Kadjar", value: "kadjar" },
    { label: "Kiger", value: "kiger" },
    { label: "Koleos", value: "koleos" },
    { label: "Rafale", value: "rafale" },
    { label: "Scenic E-Tech", value: "scenic_e_tech" },
    { label: "Symbioz", value: "symbioz" },
    // Sedan & Hatchback
    { label: "Clio", value: "clio" },
    { label: "Fluence", value: "fluence" },
    { label: "Kwid", value: "kwid" },
    { label: "Latitude", value: "latitude" },
    { label: "Logan", value: "logan" },
    { label: "Megane", value: "megane" },
    { label: "Renault 5 E-Tech", value: "renault_5" },
    { label: "Sandero", value: "sandero" },
    { label: "Talisman", value: "talisman" },
    { label: "Twingo", value: "twingo" },
    { label: "Zoe", value: "zoe" },
    // MPV & Thương mại
    { label: "Kangoo", value: "kangoo" },
    { label: "Master", value: "master" },
    { label: "Trafic", value: "trafic" },
    { label: "Triber", value: "triber" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  rolls_royce: [
    // SUV
    { label: "Cullinan", value: "cullinan" },
    // Sedan & Limousine
    { label: "Ghost", value: "ghost" },
    { label: "Phantom", value: "phantom" },
    { label: "Silver Seraph", value: "silver_seraph" },
    // Coupe & Convertible
    { label: "Boat Tail", value: "boat_tail" },
    { label: "Dawn", value: "dawn" },
    { label: "Droptail", value: "droptail" },
    { label: "Phantom Drophead Coupe", value: "phantom_drophead" },
    { label: "Spectre", value: "spectre" },
    { label: "Wraith", value: "wraith" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  skoda: [
    // SUV / Crossover
    { label: "Elroq", value: "elroq" },
    { label: "Enyaq", value: "enyaq" },
    { label: "Kamiq", value: "kamiq" },
    { label: "Karoq", value: "karoq" },
    { label: "Kodiaq", value: "kodiaq" },
    { label: "Kushaq", value: "kushaq" },
    { label: "Kylaq", value: "kylaq" },
    { label: "Yeti", value: "yeti" },
    // Sedan, Hatchback & Wagon
    { label: "Fabia", value: "fabia" },
    { label: "Octavia", value: "octavia" },
    { label: "Rapid", value: "rapid" },
    { label: "Scala", value: "scala" },
    { label: "Slavia", value: "slavia" },
    { label: "Superb", value: "superb" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  smart: [
    // SUV / Crossover
    { label: "#1", value: "smart_1" },
    { label: "#3", value: "smart_3" },
    { label: "#5", value: "smart_5" },
    // Hatchback & Roadster
    { label: "Forfour", value: "forfour" },
    { label: "Fortwo", value: "fortwo" },
    { label: "Roadster", value: "roadster" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  ssangyong: [
    // SUV / Crossover
    { label: "Actyon", value: "actyon" },
    { label: "Korando", value: "korando" },
    { label: "Kyron", value: "kyron" },
    { label: "Rexton", value: "rexton" },
    { label: "Tivoli", value: "tivoli" },
    { label: "Torres", value: "torres" },
    { label: "Torres EVX", value: "torres_evx" },
    // Sedan, MPV & Bán tải
    { label: "Chairman", value: "chairman" },
    { label: "Musso", value: "musso" },
    { label: "Rodius / Stavic", value: "stavic" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  subaru: [
    // SUV / Crossover
    { label: "Ascent", value: "ascent" },
    { label: "Crosstrek", value: "crosstrek" },
    { label: "Forester", value: "forester" },
    { label: "Outback", value: "outback" },
    { label: "Solterra", value: "solterra" },
    { label: "Tribeca", value: "tribeca" },
    { label: "XV", value: "xv" },
    // Sedan & Hatchback
    { label: "Impreza", value: "impreza" },
    { label: "Legacy", value: "legacy" },
    { label: "Levorg", value: "levorg" },
    // Sports Car
    { label: "BRZ", value: "brz" },
    { label: "WRX", value: "wrx" },
    { label: "WRX STI", value: "wrx_sti" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  suzuki: [
    // SUV / Crossover
    { label: "e Vitara", value: "e_vitara" },
    { label: "Fronx", value: "fronx" },
    { label: "Grand Vitara", value: "grand_vitara" },
    { label: "Jimny", value: "jimny" },
    { label: "S-Cross", value: "s_cross" },
    { label: "SX4", value: "sx4" },
    { label: "Vitara", value: "vitara" },
    { label: "XL7", value: "xl7" },
    // Sedan & Hatchback
    { label: "Alto", value: "alto" },
    { label: "Baleno", value: "baleno" },
    { label: "Celerio", value: "celerio" },
    { label: "Ciaz", value: "ciaz" },
    { label: "Dzire", value: "dzire" },
    { label: "Ignis", value: "ignis" },
    { label: "Swift", value: "swift" },
    { label: "Wagon R", value: "wagon_r" },
    // MPV & Thương mại
    { label: "APV", value: "apv" },
    { label: "Blind Van", value: "blind_van" },
    { label: "Carry / Super Carry", value: "super_carry" },
    { label: "Ertiga", value: "ertiga" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  tank: [
    // SUV Off-road
    { label: "Tank 300", value: "tank_300" },
    { label: "Tank 400", value: "tank_400" },
    { label: "Tank 500", value: "tank_500" },
    { label: "Tank 700", value: "tank_700" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  tata: [
    // SUV / Crossover
    { label: "Curvv", value: "curvv" },
    { label: "Harrier", value: "harrier" },
    { label: "Nexon", value: "nexon" },
    { label: "Nexon.ev", value: "nexon_ev" },
    { label: "Punch", value: "punch" },
    { label: "Safari", value: "safari" },
    { label: "Sierra", value: "sierra" },
    // Sedan & Hatchback
    { label: "Altroz", value: "altroz" },
    { label: "Indica", value: "indica" },
    { label: "Indigo", value: "indigo" },
    { label: "Nano", value: "nano" },
    { label: "Tiago", value: "tiago" },
    { label: "Tigor", value: "tigor" },
    // Bán tải & Thương mại
    { label: "Ace", value: "ace" },
    { label: "Super Ace", value: "super_ace" },
    { label: "Xenon", value: "xenon" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  tesla: [
    // SUV / Crossover
    { label: "Model X", value: "model_x" },
    { label: "Model Y", value: "model_y" },
    // Sedan
    { label: "Model 3", value: "model_3" },
    { label: "Model S", value: "model_s" },
    // Bán tải & Sports Car
    { label: "Cybertruck", value: "cybertruck" },
    { label: "Roadster", value: "roadster" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  toyota: [
    // SUV / Crossover
    { label: "4Runner", value: "4runner" },
    { label: "bZ3X", value: "bz3x" },
    { label: "bZ4X", value: "bz4x" },
    { label: "C-HR", value: "c_hr" },
    { label: "Corolla Cross", value: "corolla_cross" },
    { label: "Crown Signia", value: "crown_signia" },
    { label: "FJ Cruiser", value: "fj_cruiser" },
    { label: "Fortuner", value: "fortuner" },
    { label: "Grand Highlander", value: "grand_highlander" },
    { label: "Harrier", value: "harrier" },
    { label: "Highlander", value: "highlander" },
    { label: "Land Cruiser", value: "land_cruiser" },
    { label: "Land Cruiser Prado", value: "land_cruiser_prado" },
    { label: "Raize", value: "raize" },
    { label: "RAV4", value: "rav4" },
    { label: "Rush", value: "rush" },
    { label: "Sequoia", value: "sequoia" },
    { label: "Urban Cruiser", value: "urban_cruiser" },
    { label: "Venza", value: "venza" },
    { label: "Yaris Cross", value: "yaris_cross" },
    // Sedan & Hatchback
    { label: "Avalon", value: "avalon" },
    { label: "Camry", value: "camry" },
    { label: "Corolla", value: "corolla" },
    { label: "Corolla Altis", value: "corolla_altis" },
    { label: "Crown", value: "crown" },
    { label: "Mirai", value: "mirai" },
    { label: "Prius", value: "prius" },
    { label: "Vios", value: "vios" },
    { label: "Wigo", value: "wigo" },
    { label: "Yaris", value: "yaris" },
    // MPV & Van
    { label: "Alphard", value: "alphard" },
    { label: "Avanza Premio", value: "avanza" },
    { label: "Hiace", value: "hiace" },
    { label: "Innova", value: "innova" },
    { label: "Innova Cross", value: "innova_cross" },
    { label: "Previa", value: "previa" },
    { label: "Sienna", value: "sienna" },
    { label: "Veloz Cross", value: "veloz_cross" },
    { label: "Vellfire", value: "vellfire" },
    { label: "Zace", value: "zace" },
    // Bán tải (Pickup)
    { label: "Hilux", value: "hilux" },
    { label: "Tacoma", value: "tacoma" },
    { label: "Tundra", value: "tundra" },
    // Sports Car
    { label: "86 / GR86", value: "gr86" },
    { label: "GR Corolla", value: "gr_corolla" },
    { label: "GR Yaris", value: "gr_yaris" },
    { label: "Supra", value: "supra" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  vinfast: [
    // SUV / Crossover
    { label: "President", value: "president" },
    { label: "VF 3", value: "vf_3" },
    { label: "VF 5", value: "vf_5" },
    { label: "VF 6", value: "vf_6" },
    { label: "VF 7", value: "vf_7" },
    { label: "VF 8", value: "vf_8" },
    { label: "VF 9", value: "vf_9" },
    { label: "VF e34", value: "vf_e34" },
    { label: "LUX SA2.0", value: "lux_sa20" },
    // Sedan & Hatchback
    { label: "Fadil", value: "fadil" },
    { label: "LUX A2.0", value: "lux_a20" },
    // MPV & Dịch vụ (Green)
    { label: "Herio Green", value: "herio_green" },
    { label: "Limo Green", value: "limo_green" },
    { label: "Minio Green", value: "minio_green" },
    { label: "Nerio Green", value: "nerio_green" },
    // Bán tải
    { label: "VF Wild", value: "vf_wild" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  volkswagen: [
    // SUV / Crossover
    { label: "Atlas", value: "atlas" },
    { label: "ID.4", value: "id_4" },
    { label: "ID.5", value: "id_5" },
    { label: "ID.6", value: "id_6" },
    { label: "T-Cross", value: "t_cross" },
    { label: "T-Roc", value: "t_roc" },
    { label: "Taigo", value: "taigo" },
    { label: "Taos", value: "taos" },
    { label: "Teramont", value: "teramont" },
    { label: "Teramont X", value: "teramont_x" },
    { label: "Tiguan", value: "tiguan" },
    { label: "Tiguan Allspace", value: "tiguan_allspace" },
    { label: "Touareg", value: "touareg" },
    // Sedan & Hatchback
    { label: "Arteon", value: "arteon" },
    { label: "Beetle", value: "beetle" },
    { label: "Golf", value: "golf" },
    { label: "ID.3", value: "id_3" },
    { label: "ID.7", value: "id_7" },
    { label: "Jetta", value: "jetta" },
    { label: "Passat", value: "passat" },
    { label: "Phaeton", value: "phaeton" },
    { label: "Polo", value: "polo" },
    { label: "Scirocco", value: "scirocco" },
    { label: "Virtus", value: "virtus" },
    // MPV & Bán tải
    { label: "Amarok", value: "amarok" },
    { label: "Caravelle", value: "caravelle" },
    { label: "ID. Buzz", value: "id_buzz" },
    { label: "Multivan", value: "multivan" },
    { label: "Sharan", value: "sharan" },
    { label: "Viloran", value: "viloran" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  volvo: [
    // SUV / Crossover
    { label: "C40 Recharge", value: "c40_recharge" },
    { label: "EC40", value: "ec40" },
    { label: "EX30", value: "ex30" },
    { label: "EX40", value: "ex40" },
    { label: "EX90", value: "ex90" },
    { label: "XC40", value: "xc40" },
    { label: "XC60", value: "xc60" },
    { label: "XC70", value: "xc70" },
    { label: "XC90", value: "xc90" },
    // Sedan & Wagon
    { label: "ES90", value: "es90" },
    { label: "S40", value: "s40" },
    { label: "S60", value: "s60" },
    { label: "S80", value: "s80" },
    { label: "S90", value: "s90" },
    { label: "V40", value: "v40" },
    { label: "V60", value: "v60" },
    { label: "V90", value: "v90" },
    // MPV
    { label: "EM90", value: "em90" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  wuling: [
    // Mini EV & Hatchback
    { label: "Air EV", value: "air_ev" },
    { label: "Bingo (Binguo EV)", value: "bingo" },
    { label: "Hongguang Mini EV", value: "hongguang_mini_ev" },
    // SUV & Sedan
    { label: "Almaz", value: "almaz" },
    { label: "Alvez", value: "alvez" },
    { label: "Starlight (Xingguang)", value: "starlight" },
    // MPV & Thương mại
    { label: "Confero", value: "confero" },
    { label: "Cortez", value: "cortez" },
    { label: "Formo", value: "formo" },
    { label: "Hongguang", value: "hongguang" },
    { label: "Sunshine", value: "sunshine" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  zeekr: [
    // SUV / Crossover
    { label: "001", value: "001" },
    { label: "7X", value: "7x" },
    { label: "X", value: "x" },
    // Sedan
    { label: "007", value: "007" },
    // MPV
    { label: "009", value: "009" },
    { label: "Mix", value: "mix" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  zotye: [
    // SUV / Crossover
    { label: "Damai X5", value: "damai_x5" },
    { label: "Damai X7", value: "damai_x7" },
    { label: "SR7", value: "sr7" },
    { label: "SR9", value: "sr9" },
    { label: "T300", value: "t300" },
    { label: "T500", value: "t500" },
    { label: "T600", value: "t600" },
    { label: "T700", value: "t700" },
    { label: "T800", value: "t800" },
    // Sedan & Mini EV
    { label: "E200", value: "e200" },
    { label: "Z100", value: "z100" },
    { label: "Z300", value: "z300" },
    { label: "Z500", value: "z500" },
    { label: "Z700", value: "z700" },
    { label: "Z8", value: "z8" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  other: [{ label: "Dòng khác", value: "other" }],
};