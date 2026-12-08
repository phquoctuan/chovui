import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";

export const WEARABLE_COMPANY_OPTIONS: SelectOption[] = [
  { label: "Amazfit", value: "amazfit" },
  { label: "Apple", value: "apple" },
  { label: "Fitbit", value: "fitbit" },
  { label: "Garmin", value: "garmin" },
  { label: "Google", value: "google" },
  { label: "Honor", value: "honor" },
  { label: "Huawei", value: "huawei" },
  { label: "Misfit", value: "misfit" },
  { label: "OnePlus", value: "oneplus" },
  { label: "Oppo", value: "oppo" },
  { label: "Realme", value: "realme" },
  { label: "Samsung", value: "samsung" },
  { label: "Sony", value: "sony" },
  { label: "Vivo", value: "vivo" },
  { label: "Xiaomi", value: "xiaomi" },
  { label: "ZTE", value: "zte" },
  { label: "Khác", value: "other" },
];

export const WEARABLE_CLASSIFY_OPTIONS: SelectOption[] = [
  { label: "Đồng hồ thông minh", value: "smartwatch" },
  { label: "Vòng tay thông minh", value: "smart_band" },
  { label: "Khác", value: "other" },
];

export const electronicsWearableAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết",
  fields: [
    {
      name: "condition",
      label: "Tình trạng",
      type: "select",
      required: true,
      options: ELECTRONICS_CONDITION_OPTIONS,
    },
    {
      name: "wearable_classify",
      label: "Thiết bị",
      required: true,
      type: "select",
      options: WEARABLE_CLASSIFY_OPTIONS,
    },
    {
      name: "wearable_company",
      label: "Hãng",
      type: "selectLookup",
      required: true,
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      allowCustomInput: true,
      options: WEARABLE_COMPANY_OPTIONS,
    },
    {
      name: "origin",
      label: "Xuất xứ",
      type: "selectLookup",
      required: false,
      allowCustomInput: true,
      options: ELECTRONICS_ORIGIN_OPTIONS,
    },
    {
      name: "warranty_policy",
      label: "Chính sách bảo hành",
      type: "select",
      required: false,
      options: ELECTRONICS_WARRANTY_OPTIONS,
    },
  ],
};

export function createElectronicsWearableSerieSchema(
  serieOptions: SelectOption[],
  options?: {
    ensureOtherOption?: boolean;
  },
): CategoryTemplateConfig {
  const ensureOtherOption = options?.ensureOtherOption ?? true;

  const hasOther = serieOptions.some((opt) => opt.value === "other");
  const normalizedSeries =
    ensureOtherOption && !hasOther ? [...serieOptions, { label: "Dòng khác", value: "other" }] : serieOptions;

  return {
    title: "Thông tin chi tiết",
    fields: [
      {
        name: "condition",
        label: "Tình trạng",
        type: "select",
        required: true,
        options: ELECTRONICS_CONDITION_OPTIONS,
      },
      {
        name: "wearable_classify",
        label: "Thiết bị",
        required: true,
        type: "select",
        options: WEARABLE_CLASSIFY_OPTIONS,
      },
      {
        name: "wearable_company",
        label: "Hãng",
        type: "selectLookup",
        required: true,
        watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
        allowCustomInput: true,
        options: WEARABLE_COMPANY_OPTIONS,
      },
      {
        name: "series",
        label: "Dòng",
        type: "selectLookup",
        required: false,
        reset: true,
        allowCustomInput: true,
        options: normalizedSeries,
      },
      {
        name: "origin",
        label: "Xuất xứ",
        type: "selectLookup",
        required: false,
        allowCustomInput: true,
        options: ELECTRONICS_ORIGIN_OPTIONS,
      },
      {
        name: "warranty_policy",
        label: "Chính sách bảo hành",
        type: "select",
        required: false,
        options: ELECTRONICS_WARRANTY_OPTIONS,
      },
    ],
  };
}

export const WEARABLE_SERIES_BY_BRAND: Record<string, SelectOption[]> = {
  amazfit: [
    { label: "Active", value: "active" },
    { label: "Active 2", value: "active_2" },
    { label: "Active 2 Square", value: "active_2_square" },
    { label: "Active 3 Premium", value: "active_3_premium" },
    { label: "Active Edge", value: "active_edge" },
    { label: "Active Max", value: "active_max" },
    { label: "Balance", value: "balance" },
    { label: "Balance 2", value: "balance_2" },
    { label: "Bip 3 Pro", value: "bip_3_pro" },
    { label: "Bip 5", value: "bip_5" },
    { label: "Bip 6", value: "bip_6" },
    { label: "Cheetah Pro", value: "cheetah_pro" },
    { label: "Cheetah Round", value: "cheetah_round" },
    { label: "Cheetah Square", value: "cheetah_square" },
    { label: "GTR 4", value: "gtr_4" },
    { label: "GTS 2 Mini", value: "gts_2_mini" },
    { label: "GTS 4", value: "gts_4" },
    { label: "GTS 4 Mini", value: "gts_4_mini" },
    { label: "T-Rex", value: "t_rex" },
    { label: "T-Rex 2", value: "t_rex_2" },
    { label: "T-Rex 3", value: "t_rex_3" },
    { label: "T-Rex 3 Pro", value: "t_rex_3_pro" },
    { label: "Dòng khác", value: "other" },
  ],
  apple: [
    { label: "Watch Nike", value: "watch_nike" },
    { label: "Watch SE", value: "watch_se" },
    { label: "Watch SE 2", value: "watch_se_2" },
    { label: "Watch SE 2022", value: "watch_se_2022" },
    { label: "Watch SE 3", value: "watch_se_3" },
    { label: "Watch Series 1", value: "watch_series_1" },
    { label: "Watch Series 2", value: "watch_series_2" },
    { label: "Watch Series 3", value: "watch_series_3" },
    { label: "Watch Series 4", value: "watch_series_4" },
    { label: "Watch Series 5", value: "watch_series_5" },
    { label: "Watch Series 6", value: "watch_series_6" },
    { label: "Watch Series 7", value: "watch_series_7" },
    { label: "Watch Series 8", value: "watch_series_8" },
    { label: "Watch Series 9", value: "watch_series_9" },
    { label: "Watch Series 10", value: "watch_series_10" },
    { label: "Watch Series 11", value: "watch_series_11" },
    { label: "Watch Series 12", value: "watch_series_12" },
    { label: "Watch Ultra", value: "watch_ultra" },
    { label: "Watch Ultra 2", value: "watch_ultra_2" },
    { label: "Watch Ultra 3", value: "watch_ultra_3" },
    { label: "Watch Ultra 4", value: "watch_ultra_4" },
    { label: "Khác", value: "other" },
  ],
  fitbit: [
    { label: "Ace", value: "ace" },
    { label: "Alta", value: "alta" },
    { label: "Blaze", value: "blaze" },
    { label: "Charge", value: "charge" },
    { label: "Ionic", value: "ionic" },
    { label: "Sense", value: "sense" },
    { label: "Surge", value: "surge" },
    { label: "Versa", value: "versa" },
    { label: "Khác", value: "other" },
  ],
  garmin: [
    { label: "Approach", value: "approach" },
    { label: "Fenix", value: "fenix" },
    { label: "Forerunner", value: "forerunner" },
    { label: "Instinct", value: "instinct" },
    { label: "MARQ", value: "marq" },
    { label: "Venu", value: "venu" },
    { label: "Vivoactive", value: "vivoactive" },
    { label: "Vivofit", value: "vivofit" },
    { label: "Vivomove", value: "vivomove" },
    { label: "Vivosmart", value: "vivosmart" },
    { label: "Vivosport", value: "vivosport" },
    { label: "Khác", value: "other" },
  ],
  google: [
    { label: "Pixel Watch", value: "pixel_watch" },
    { label: "Pixel Watch 2", value: "pixel_watch_2" },
    { label: "Pixel Watch 3", value: "pixel_watch_3" },
    { label: "Pixel Watch 4", value: "pixel_watch_4" },
    { label: "Pixel Watch 5", value: "pixel_watch_5" },
    { label: "Dòng khác", value: "other" },
  ],
  honor: [
    // Đồng hồ thông minh Honor (Smartwatch)
    { label: "Watch 6", value: "watch_6" },
    { label: "Watch 5 Ultra", value: "watch_5_ultra" },
    { label: "Watch 5 Pro", value: "watch_5_pro" },
    { label: "Watch 5", value: "watch_5" },
    { label: "Watch GS 5", value: "watch_gs_5" },
    { label: "Watch GS 3", value: "watch_gs_3" },
    { label: "Watch GS Pro", value: "watch_gs_pro" },
    { label: "Watch 4 Pro", value: "watch_4_pro" },
    { label: "Watch 4", value: "watch_4" },
    { label: "Watch ES", value: "watch_es" },
    { label: "Watch Magic 2", value: "watch_magic_2" },
    { label: "Watch Magic", value: "watch_magic" },
    // Đồng hồ phổ thông & Honor Choice
    { label: "Watch X5", value: "watch_x5" },
    { label: "Watch X5i", value: "watch_x5i" },
    { label: "Choice Watch 2 Pro", value: "choice_watch_2_pro" },
    { label: "Choice Watch 2", value: "choice_watch_2" },
    { label: "Choice Watch", value: "choice_watch" },
    { label: "Choice Haylou Watch", value: "choice_haylou_watch" },
    // Vòng đeo tay thông minh (Smartband)
    { label: "Band 9", value: "band_9" },
    { label: "Band 7", value: "band_7" },
    { label: "Band 6", value: "band_6" },
    { label: "Band 5", value: "band_5" },
    { label: "Band 5 Sport", value: "band_5_sport" },
    { label: "Band 4", value: "band_4" },
    { label: "Choice Moecen Band", value: "choice_moecen_band" },
    { label: "Dòng khác", value: "other" },
  ],
  huawei: [
    // Huawei Watch Ultimate
    { label: "Watch Ultimate 2", value: "watch_ultimate_2" },
    { label: "Watch Ultimate Design", value: "watch_ultimate_design" },
    { label: "Watch Ultimate", value: "watch_ultimate" },
    // Huawei Watch (Flagship)
    { label: "Watch 6 Pro", value: "watch_6_pro" },
    { label: "Watch 6", value: "watch_6" },
    { label: "Watch 5", value: "watch_5" },
    { label: "Watch 4 Pro", value: "watch_4_pro" },
    { label: "Watch 4", value: "watch_4" },
    { label: "Watch 3 Pro", value: "watch_3_pro" },
    { label: "Watch 3", value: "watch_3" },
    { label: "Watch 2 Pro", value: "watch_2_pro" },
    { label: "Watch 2", value: "watch_2" },
    { label: "Watch (1st Gen)", value: "watch_1st_gen" },
    // Huawei Watch GT
    { label: "Watch GT 7 Pro", value: "watch_gt_7_pro" },
    { label: "Watch GT 7", value: "watch_gt_7" },
    { label: "Watch GT 6 Pro", value: "watch_gt_6_pro" },
    { label: "Watch GT 6", value: "watch_gt_6" },
    { label: "Watch GT 5 Pro", value: "watch_gt_5_pro" },
    { label: "Watch GT 5", value: "watch_gt_5" },
    { label: "Watch GT 4", value: "watch_gt_4" },
    { label: "Watch GT 3 Pro", value: "watch_gt_3_pro" },
    { label: "Watch GT 3 SE", value: "watch_gt_3_se" },
    { label: "Watch GT 3", value: "watch_gt_3" },
    { label: "Watch GT Runner 2", value: "watch_gt_runner_2" },
    { label: "Watch GT Runner", value: "watch_gt_runner" },
    { label: "Watch GT 2 Pro", value: "watch_gt_2_pro" },
    { label: "Watch GT 2e", value: "watch_gt_2e" },
    { label: "Watch GT 2", value: "watch_gt_2" },
    { label: "Watch GT", value: "watch_gt" },
    // Huawei Watch Fit
    { label: "Watch Fit 5 Pro", value: "watch_fit_5_pro" },
    { label: "Watch Fit 5", value: "watch_fit_5" },
    { label: "Watch Fit 4 Pro", value: "watch_fit_4_pro" },
    { label: "Watch Fit 4", value: "watch_fit_4" },
    { label: "Watch Fit 3", value: "watch_fit_3" },
    { label: "Watch Fit 2", value: "watch_fit_2" },
    { label: "Watch Fit SE", value: "watch_fit_se" },
    { label: "Watch Fit Mini", value: "watch_fit_mini" },
    { label: "Watch Fit", value: "watch_fit" },
    // Huawei Watch D (Đo huyết áp)
    { label: "Watch D3", value: "watch_d3" },
    { label: "Watch D2", value: "watch_d2" },
    { label: "Watch D", value: "watch_d" },
    // Huawei Band (Vòng đeo tay)
    { label: "Band 11 Pro", value: "band_11_pro" },
    { label: "Band 11", value: "band_11" },
    { label: "Band 10", value: "band_10" },
    { label: "Band 9", value: "band_9" },
    { label: "Band 8", value: "band_8" },
    { label: "Band 7", value: "band_7" },
    { label: "Band 6", value: "band_6" },
    { label: "Band 4 Pro", value: "band_4_pro" },
    { label: "Band 4", value: "band_4" },
    { label: "Band 3 Pro", value: "band_3_pro" },
    { label: "Band 3", value: "band_3" },
    // Đồng hồ trẻ em & Khác
    { label: "Watch Kids 5 Pro", value: "watch_kids_5_pro" },
    { label: "Watch Kids 4 Pro", value: "watch_kids_4_pro" },
    { label: "Watch Buds", value: "watch_buds" },
    { label: "TalkBand B7", value: "talkband_b7" },
    { label: "TalkBand B6", value: "talkband_b6" },

    { label: "Dòng khác", value: "other" },
  ],
  misfit: [
    // Đồng hồ thông minh cảm ứng (Wear OS Smartwatch)
    { label: "Vapor X", value: "vapor_x" },
    { label: "Vapor 2", value: "vapor_2" },
    { label: "Vapor", value: "vapor" },
    // Đồng hồ thông minh lai (Hybrid Smartwatch)
    { label: "Command", value: "command" },
    { label: "Path", value: "path" },
    { label: "Phase", value: "phase" },
    // Vòng đeo tay / Thiết bị theo dõi sức khỏe (Activity Tracker)
    { label: "Ray", value: "ray" },
    { label: "Flare", value: "flare" },
    { label: "Shine 2", value: "shine_2" },
    { label: "Shine (Swarovski)", value: "shine_swarovski" },
    { label: "Shine (Speedo)", value: "shine_speedo" },
    { label: "Shine", value: "shine" },
    { label: "Flash Link", value: "flash_link" },
    { label: "Flash", value: "flash" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  oneplus: [
    // Đồng hồ thông minh (Smartwatch)
    { label: "Watch 4", value: "watch_4" },
    { label: "Watch Lite", value: "watch_lite" },
    { label: "Watch 3 (43mm)", value: "watch_3_43mm" },
    { label: "Watch 3", value: "watch_3" },
    { label: "Watch 2R", value: "watch_2r" },
    { label: "Watch 2 (eSIM)", value: "watch_2_esim" },
    { label: "Watch 2 Nordic Blue Edition", value: "watch_2_nordic_blue" },
    { label: "Watch 2", value: "watch_2" },
    { label: "Nord Watch", value: "nord_watch" },
    { label: "Watch Cobalt Limited Edition", value: "watch_cobalt" },
    { label: "Watch Harry Potter Edition", value: "watch_harry_potter" },
    { label: "Watch (1st Gen)", value: "watch_1st_gen" },
    // Vòng đeo tay thông minh (Smartband)
    { label: "Band Steven Harrington Edition", value: "band_steven_harrington" },
    { label: "Band", value: "band" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  oppo: [
    // Đồng hồ thông minh (Smartwatch)
    { label: "Watch X3", value: "watch_x3" },
    { label: "Watch X2 Mini", value: "watch_x2_mini" },
    { label: "Watch X2", value: "watch_x2" },
    { label: "Watch X", value: "watch_x" },
    { label: "Watch S", value: "watch_s" },
    { label: "Watch 4 Pro", value: "watch_4_pro" },
    { label: "Watch SE", value: "watch_se" },
    { label: "Watch 3 Pro", value: "watch_3_pro" },
    { label: "Watch 3", value: "watch_3" },
    { label: "Watch 2", value: "watch_2" },
    { label: "Watch Free", value: "watch_free" },
    { label: "Watch RX", value: "watch_rx" },
    { label: "Watch (46mm / 41mm)", value: "watch_1st_gen" },
    // Vòng đeo tay thông minh (Smartband)
    { label: "Band 2", value: "band_2" },
    { label: "Band Style", value: "band_style" },
    { label: "Band Sport", value: "band_sport" },
    { label: "Band (1st Gen)", value: "band_1st_gen" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  realme: [
    // Đồng hồ thông minh (Smartwatch)
    { label: "Watch S5", value: "watch_s5" },
    { label: "Watch 5", value: "watch_5" },
    { label: "Watch S2", value: "watch_s2" },
    { label: "Watch 3 Pro", value: "watch_3_pro" },
    { label: "Watch 3", value: "watch_3" },
    { label: "Watch T1", value: "watch_t1" },
    { label: "Watch 2 Pro", value: "watch_2_pro" },
    { label: "Watch 2", value: "watch_2" },
    { label: "Watch S Pro", value: "watch_s_pro" },
    { label: "Watch S Master Edition", value: "watch_s_master_edition" },
    { label: "Watch S", value: "watch_s" },
    { label: "Watch (1st Gen)", value: "watch_1st_gen" },

    // Dòng Realme TechLife Watch
    { label: "TechLife Watch R100", value: "techlife_watch_r100" },
    { label: "TechLife Watch SZ100", value: "techlife_watch_sz100" },
    { label: "TechLife Watch S100", value: "techlife_watch_s100" },

    // Vòng đeo tay thông minh (Smartband)
    { label: "Band 2", value: "band_2" },
    { label: "Band", value: "band" },

    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  samsung: [
    // Galaxy Watch Ultra & Pro
    { label: "Galaxy Watch Ultra 2", value: "galaxy_watch_ultra_2" },
    { label: "Galaxy Watch Ultra", value: "galaxy_watch_ultra" },
    { label: "Galaxy Watch 5 Pro", value: "galaxy_watch_5_pro" },
    // Galaxy Watch Classic
    { label: "Galaxy Watch 8 Classic", value: "galaxy_watch_8_classic" },
    { label: "Galaxy Watch 6 Classic", value: "galaxy_watch_6_classic" },
    { label: "Galaxy Watch 4 Classic", value: "galaxy_watch_4_classic" },
    // Galaxy Watch (Tiêu chuẩn & FE)
    { label: "Galaxy Watch 9", value: "galaxy_watch_9" },
    { label: "Galaxy Watch 8", value: "galaxy_watch_8" },
    { label: "Galaxy Watch 7", value: "galaxy_watch_7" },
    { label: "Galaxy Watch FE", value: "galaxy_watch_fe" },
    { label: "Galaxy Watch 6", value: "galaxy_watch_6" },
    { label: "Galaxy Watch 5", value: "galaxy_watch_5" },
    { label: "Galaxy Watch 4", value: "galaxy_watch_4" },
    { label: "Galaxy Watch 3", value: "galaxy_watch_3" },
    { label: "Galaxy Watch (1st Gen)", value: "galaxy_watch_1st_gen" },
    // Galaxy Watch Active
    { label: "Galaxy Watch Active 2", value: "galaxy_watch_active_2" },
    { label: "Galaxy Watch Active", value: "galaxy_watch_active" },
    // Vòng đeo tay Galaxy Fit
    { label: "Galaxy Fit 3", value: "galaxy_fit_3" },
    { label: "Galaxy Fit 2", value: "galaxy_fit_2" },
    { label: "Galaxy Fit e", value: "galaxy_fit_e" },
    { label: "Galaxy Fit", value: "galaxy_fit" },
    // Nhẫn thông minh & Dòng Gear cũ
    { label: "Galaxy Ring", value: "galaxy_ring" },
    { label: "Gear Sport", value: "gear_sport" },
    { label: "Gear S3 Classic", value: "gear_s3_classic" },
    { label: "Gear S3 Frontier", value: "gear_s3_frontier" },
    { label: "Gear Fit 2 Pro", value: "gear_fit_2_pro" },
    { label: "Gear Fit 2", value: "gear_fit_2" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  sony: [
    // Đồng hồ thông minh (SmartWatch)
    { label: "SmartWatch 3 (SWR50)", value: "smartwatch_3" },
    { label: "SmartWatch 2 (SW2)", value: "smartwatch_2" },
    { label: "SmartWatch (MN2)", value: "smartwatch_mn2" },
    { label: "LiveView (MN800)", value: "liveview" },
    // Dây đeo thông minh (Wena Wrist)
    { label: "Wena 3", value: "wena_3" },
    { label: "Wena Wrist Pro", value: "wena_wrist_pro" },
    { label: "Wena Wrist Active", value: "wena_wrist_active" },
    { label: "Wena Wrist", value: "wena_wrist" },
    // Vòng đeo tay thông minh (SmartBand)
    { label: "SmartBand 2 (SWR12)", value: "smartband_2" },
    { label: "SmartBand Talk (SWR30)", value: "smartband_talk" },
    { label: "SmartBand (SWR10)", value: "smartband_10" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  vivo: [
    // Đồng hồ thông minh vivo (Smartwatch)
    { label: "Watch 6", value: "watch_6" },
    { label: "Watch GT 2", value: "watch_gt_2" },
    { label: "Watch 5", value: "watch_5" },
    { label: "Watch GT", value: "watch_gt" },
    { label: "Watch 4", value: "watch_4" },
    { label: "Watch 3", value: "watch_3" },
    { label: "Watch 2", value: "watch_2" },
    { label: "Watch (46mm / 42mm)", value: "watch_1st_gen" },
    // Đồng hồ thương hiệu con iQOO
    { label: "iQOO Watch GT", value: "iqoo_watch_gt" },
    { label: "iQOO Watch", value: "iqoo_watch" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  xiaomi: [
    // Xiaomi Watch (Cao cấp & Wear OS)
    { label: "Watch 5", value: "watch_5" },
    { label: "Watch 2 Pro", value: "watch_2_pro" },
    { label: "Watch 2", value: "watch_2" },

    // Xiaomi Watch S (Mặt tròn truyền thống)
    { label: "Watch S5", value: "watch_s5" },
    { label: "Watch S4", value: "watch_s4" },
    { label: "Watch S3", value: "watch_s3" },
    { label: "Watch S2", value: "watch_s2" },
    { label: "Watch S1 Pro", value: "watch_s1_pro" },
    { label: "Watch S1 Active", value: "watch_s1_active" },
    { label: "Watch S1", value: "watch_s1" },
    { label: "Mi Watch Color", value: "mi_watch_color" },
    { label: "Mi Watch Revolve Active", value: "mi_watch_revolve_active" },
    { label: "Mi Watch Revolve", value: "mi_watch_revolve" },
    { label: "Mi Watch Lite", value: "mi_watch_lite" },
    { label: "Mi Watch", value: "mi_watch" },
    // Redmi Watch (Phổ thông)
    { label: "Redmi Watch 6 Lite", value: "redmi_watch_6_lite" },
    { label: "Redmi Watch 6 Active", value: "redmi_watch_6_active" },
    { label: "Redmi Watch 6", value: "redmi_watch_6" },
    { label: "Redmi Watch 5 Lite", value: "redmi_watch_5_lite" },
    { label: "Redmi Watch 5 Active", value: "redmi_watch_5_active" },
    { label: "Redmi Watch 5", value: "redmi_watch_5" },
    { label: "Redmi Watch 4", value: "redmi_watch_4" },
    { label: "Redmi Watch 3 Active", value: "redmi_watch_3_active" },
    { label: "Redmi Watch 3", value: "redmi_watch_3" },
    { label: "Redmi Watch 2 Lite", value: "redmi_watch_2_lite" },
    { label: "Redmi Watch 2", value: "redmi_watch_2" },
    { label: "Redmi Watch", value: "redmi_watch" },
    // Xiaomi Smart Band / Mi Band
    { label: "Smart Band 11 Active", value: "smart_band_11_active" },
    { label: "Smart Band 11", value: "smart_band_11" },
    { label: "Smart Band 10 Pro", value: "smart_band_10_pro" },
    { label: "Smart Band 10", value: "smart_band_10" },
    { label: "Smart Band 9 Pro", value: "smart_band_9_pro" },
    { label: "Smart Band 9 Active", value: "smart_band_9_active" },
    { label: "Smart Band 9", value: "smart_band_9" },
    { label: "Smart Band 8 Pro", value: "smart_band_8_pro" },
    { label: "Smart Band 8 Active", value: "smart_band_8_active" },
    { label: "Smart Band 8", value: "smart_band_8" },
    { label: "Smart Band 7 Pro", value: "smart_band_7_pro" },
    { label: "Smart Band 7", value: "smart_band_7" },
    { label: "Mi Band 6", value: "mi_band_6" },
    { label: "Mi Band 5", value: "mi_band_5" },
    { label: "Mi Band 4", value: "mi_band_4" },
    { label: "Mi Band 3", value: "mi_band_3" },
    { label: "Mi Band 2", value: "mi_band_2" },
    { label: "Mi Band", value: "mi_band" },
    // Redmi Smart Band
    { label: "Redmi Smart Band 2", value: "redmi_smart_band_2" },
    { label: "Redmi Smart Band Pro", value: "redmi_smart_band_pro" },
    { label: "Redmi Band", value: "redmi_band" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  zte: [
    // Đồng hồ thông minh ZTE (Smartwatch)
    { label: "Watch Live 3", value: "watch_live_3" },
    { label: "Watch Live 2", value: "watch_live_2" },
    { label: "Watch Live", value: "watch_live" },
    { label: "Quartz", value: "quartz" },
    // Đồng hồ trẻ em ZTE
    { label: "Watch K1 Pro", value: "watch_k1_pro" },
    { label: "Watch K1", value: "watch_k1" },
    // Đồng hồ thương hiệu con Nubia
    { label: "Nubia Watch", value: "nubia_watch" },
    { label: "Nubia Alpha", value: "nubia_alpha" },
    // Khác
    { label: "Dòng khác", value: "other" },
  ],
  other: [{ label: "Dòng khác", value: "other" }],
};
