import { CharcoalProduct, CoreValue, WhyChooseUsCard } from './types';

export const PRODUCTS: CharcoalProduct[] = [
  {
    id: 'binchotan',
    name: 'Binchotan Charcoal',
    vietnameseName: 'Than Trắng Binchotan',
    description: 'The ultimate king of charcoal. Crafted using ancient high-temperature activation techniques to achieve extreme carbon purity, burning completely smokeless and odorless with intense heat.',
    bestFor: 'Premium Japanese BBQ (Yakitori), high-end restaurants, indoor grilling.',
    popularIn: 'Japan, South Korea, US, Europe, Vietnam',
    origin: 'Vietnam selective hardwood',
    specs: {
      heat: '7,822 kcal/kg',
      carbon: '93.7%',
      moisture: '4.0%',
      ash: '2.5%',
      burningTime: 'More than 3 hours'
    }
  },
  {
    id: 'sawdust',
    name: 'Sawdust Charcoal',
    vietnameseName: 'Than Ép Mùn Cưa',
    description: 'Extremely popular compressed charcoal briquette, offering symmetrical shape, consistent burning profile, no sparks, and a reliable high temperature perfect for BBQ franchises.',
    bestFor: 'Commercial BBQ chains, Korean and Japanese grill houses, standard BBQ.',
    popularIn: 'Middle East, East Asia, Europe',
    origin: '100% natural wood sawdust',
    specs: {
      heat: '7,881 kcal/kg',
      carbon: '92.28%',
      moisture: '4.5%',
      ash: '3.81%',
      burningTime: 'More than 2 hours'
    }
  },
  {
    id: 'high-heat-coffee',
    name: 'High Heat Coffee Charcoal',
    vietnameseName: 'Than Cà Phê Nhiệt Cao',
    description: 'A premium variety of coffee tree charcoal specifically carbonized at higher temperatures to enhance durability, density, and sustained thermal output.',
    bestFor: 'Professional grills requiring long-lasting uniform energy without continuous refilling.',
    popularIn: 'Middle East, EU, Japan',
    origin: 'Selected mature coffee wood logs',
    specs: {
      heat: '7,450 kcal/kg',
      carbon: '85.0%',
      moisture: '4.8%',
      ash: '5.5%',
      burningTime: 'More than 2.5 hours'
    }
  },
  {
    id: 'high-heat-coffee-small',
    name: 'High Heat Coffee Charcoal Small Size',
    vietnameseName: 'Than Cà Phê Nhiệt Cao Cỡ Nhỏ',
    description: 'All the unmatched benefits of our High Heat Coffee Charcoal, customized in compact dimensions to suit smaller tabletop grills, shisha bowls, or specific industrial uses.',
    bestFor: 'Table-side BBQ (Shichirin), personal grills, premium hookah/shisha setups.',
    popularIn: 'Global premium Shisha & Table BBQ markets',
    origin: 'Vietnamese coffee tree pruned branches',
    specs: {
      heat: '7,663 kcal/kg',
      carbon: '90.1%',
      moisture: '4.8%',
      ash: '4.5%',
      burningTime: 'More than 3 hours'
    }
  },
  {
    id: 'mangrove',
    name: 'Mangrove Charcoal',
    vietnameseName: 'Than Đước (Mùn Rừng Ngập Mặn)',
    description: 'Traditional hardwood charcoal that starts quickly, provides an authentic woodsy smoke flavor, and maintains a solid, high-temperature heat ideal for standard BBQ skewers.',
    bestFor: 'Traditional BBQ cooking, camping firepits, industrial heating.',
    popularIn: 'South East Asia, China, Middle East',
    origin: 'Sustainable mangrove plantations',
    specs: {
      heat: '7,517 kcal/kg',
      carbon: '77.2%',
      moisture: '5.0%',
      ash: '2.5%',
      burningTime: 'More than 3 hours'
    }
  },
  {
    id: 'coffee',
    name: 'Coffee Charcoal',
    vietnameseName: 'Than Gỗ Cà Phê',
    description: 'Made from renewable wood branches of coffee plantations, this natural eco-charcoal burns warmly and imparts a sweet, rich aroma highly coveted in culinary circles.',
    bestFor: 'Residential BBQ, rotisseries, clay oven roasting.',
    popularIn: 'USA, EU, Middle East',
    origin: 'State-certified coffee farms pruning',
    specs: {
      heat: '7,000 kcal/kg',
      carbon: '77.0%',
      moisture: '4.8%',
      ash: '6.0%',
      burningTime: 'More than 2 hours'
    }
  },
  {
    id: 'khaya',
    name: 'Khaya Charcoal',
    vietnameseName: 'Than Gỗ Xà Cừ (Khaya)',
    description: 'Derived from Khaya senegalensis (African Mahogany) hardwood plantations in Vietnam, this dense charcoal offers stable combustibility, gorgeous embers, and clean burning properties.',
    bestFor: 'All-purpose restaurant grilling, bulk catering, pizza oven combustion.',
    popularIn: 'China, East Asia, Global markets',
    origin: 'Sustainably farmed Khaya hardwood',
    specs: {
      heat: '7,000 kcal/kg',
      carbon: '77.0%',
      moisture: '4.8%',
      ash: '6.0%',
      burningTime: 'More than 2 hours'
    }
  }
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'quality',
    title: 'Quality',
    titleVi: 'Chất Lượng',
    description: 'Deliver premium charcoal products with consistent international standards through precise carbonization control and raw material selection.',
    descriptionVi: 'Cung cấp sản phẩm than chất lượng cao ổn định thông qua quy trình carbon hóa nghiêm ngặt và tuyển chọn nguyên liệu chặt chẽ.',
    iconName: 'Award'
  },
  {
    id: 'integrity',
    title: 'Integrity',
    titleVi: 'Chính Trực',
    description: 'Operate with complete transparency, honesty, and professional punctuality on all export transactions and documentation.',
    descriptionVi: 'Hoạt động với sự minh bạch, trung thực và đúng hạn tuyệt đối trên mọi giao dịch xuất khẩu và thủ tục pháp lý.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'sustainability',
    title: 'Sustainability',
    titleVi: 'Phát Triển Bền Vững',
    description: 'Promote environmentally responsible charcoal production by using only plantation wood residue, prunings, and verified sustainable sources.',
    descriptionVi: 'Khuyến khích sản xuất than thân thiện với môi trường bằng cách chỉ sử dụng phế phẩm gỗ từ rừng trồng, nhánh cây tỉa cành và nguồn hợp pháp.',
    iconName: 'Leaf'
  },
  {
    id: 'partnership',
    title: 'Partnership',
    titleVi: 'Hợp Tác Toàn Diện',
    description: 'Build long-term, mutually beneficial relationships with customers and logistical partners to streamline supply chains globally.',
    descriptionVi: 'Xây dựng mối quan hệ hợp tác lâu dài cùng có lợi với khách hàng và các đối tác logistics để tối ưu hóa chuỗi cung ứng toàn cầu.',
    iconName: 'Users'
  }
];

export const WHY_CHOOSE_US: WhyChooseUsCard[] = [
  {
    id: 'cert',
    title: 'Sustainability Certified',
    titleVi: 'Chứng Nhận Bền Vững',
    description: 'Our sourcing complies with strict forestry regulations. We use renewable plantation woods and pruning waste, ensuring Zero Deforestation.',
    descriptionVi: 'Nguồn gỗ nguyên liệu tuân thủ nghiêm ngặt các quy định lâm nghiệp, sử dụng phế phẩm và gỗ rừng trồng, cam kết không phá rừng.',
    iconName: 'FileCheck'
  },
  {
    id: 'range',
    title: 'Diverse Premium Range',
    titleVi: 'Sản Phẩm Đa Dạng',
    description: 'Multiple specialized charcoal solutions designed specifically for BBQ, premium shisha, industrial furnaces, and luxury global restaurants.',
    descriptionVi: 'Nhiều phân khúc sản phẩm chuyên biệt từ Binchotan cao cấp, than ép mùn cưa cho nhà hàng BBQ, đến các loại than gỗ đa dụng.',
    iconName: 'Layers'
  },
  {
    id: 'control',
    title: 'Commitment to Quality',
    titleVi: 'Cam Kết Chất Lượng',
    description: 'Rigorous batch testing on heating value (kcal/kg), fixed carbon, ash percentage, and moisture content before container loading.',
    descriptionVi: 'Kiểm nghiệm nghiêm ngặt từng lô hàng về nhiệt lượng (kcal/kg), hàm lượng carbon, tỉ lệ tro và độ ẩm trước khi bốc dỡ lên container.',
    iconName: 'CheckCircle2'
  },
  {
    id: 'global',
    title: 'Reliable Global Delivery',
    titleVi: 'Vận Chuyển Quốc Tế Tin Cậy',
    description: 'Proven experience exporting to demanding global markets including China, Japan, Korea, and the Middle East, with full customs clearance support.',
    descriptionVi: 'Kinh nghiệm xuất khẩu thực tế sang các thị trường khó tính nhất như Trung Quốc, Nhật Bản, Hàn Quốc, và Trung Đông, hỗ trợ đầy đủ thủ tục hải quan.',
    iconName: 'Globe2'
  }
];
