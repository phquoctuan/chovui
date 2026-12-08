import { RealEstateAttributesTemplate } from "./real-estate";
import { VehicleAttributesTemplate } from "./vehicle";
import { VehicleMotorcyclesAttributes } from "./vehicle_motorcycle";
import { VehicleOtherAttributes } from "./vehicle_other";
// Định nghĩa registry chứa các template component đã code sẵn
export const CUSTOM_ATT_TEMPLATES_COMPONENTS: Record<string, React.ComponentType<{ form: any; templateName?: string }>> = {
  // "real-estate": RealEstateAttributesTemplate,
  // "real-estate_buy-sell": RealEstateAttributesTemplate,
  // "vehicles_cars": VehicleAttributesTemplate,
  "vehicles_motorcycles": VehicleMotorcyclesAttributes,
  // Thêm các template custom khác ở đây nếu có
  "vehicles_other": VehicleOtherAttributes
};