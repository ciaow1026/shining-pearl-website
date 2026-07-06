import fs from "fs";
import path from "path";

const DATA_DIR = "C:\\ProgramData\\nodejs\\company-data";

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON(filename: string): any[] {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeJSON(filename: string, data: any[]) {
  ensureDir();
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export interface InquiryData {
  id: number;
  name: string;
  phone: string;
  email?: string;
  product?: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ProductData {
  id: number;
  nameEn: string;
  nameZh?: string;
  nameAr?: string;
  category: string;
  description?: string;
  features?: string;
  specs?: string;
  images?: string;
  price?: string;
  featured: boolean;
  createdAt: string;
}

export interface VideoData {
  id: number;
  titleEn: string;
  titleZh?: string;
  titleAr?: string;
  url: string;
  description?: string;
  thumbnail?: string;
  sortOrder: number;
  createdAt: string;
}

// Inquiries
export function getInquiries(): InquiryData[] {
  return readJSON("inquiries.json");
}

export function addInquiry(data: Omit<InquiryData, "id" | "read" | "createdAt">): InquiryData {
  const inquiries = getInquiries();
  const id = inquiries.length > 0 ? Math.max(...inquiries.map((i) => i.id)) + 1 : 1;
  const newInquiry: InquiryData = { ...data, id, read: false, createdAt: new Date().toISOString() };
  inquiries.push(newInquiry);
  writeJSON("inquiries.json", inquiries);
  return newInquiry;
}

export function markInquiryRead(id: number): boolean {
  const inquiries = getInquiries();
  const idx = inquiries.findIndex((i) => i.id === id);
  if (idx === -1) return false;
  inquiries[idx].read = true;
  writeJSON("inquiries.json", inquiries);
  return true;
}

// Products
export function getProducts(): ProductData[] {
  return readJSON("products.json");
}

export function addProduct(data: Omit<ProductData, "id" | "createdAt">): ProductData {
  const products = getProducts();
  const id = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
  const newProduct: ProductData = { ...data, id, createdAt: new Date().toISOString() };
  products.push(newProduct);
  writeJSON("products.json", products);
  return newProduct;
}

export function updateProduct(id: number, data: Partial<ProductData>): boolean {
  const products = getProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  products[idx] = { ...products[idx], ...data };
  writeJSON("products.json", products);
  return true;
}

// Videos
export function getVideos(): VideoData[] {
  return readJSON("videos.json");
}

export function addVideo(data: Omit<VideoData, "id" | "createdAt">): VideoData {
  const videos = getVideos();
  const id = videos.length > 0 ? Math.max(...videos.map((v) => v.id)) + 1 : 1;
  const newVideo: VideoData = { ...data, id, createdAt: new Date().toISOString() };
  videos.push(newVideo);
  writeJSON("videos.json", videos);
  return newVideo;
}

export function updateVideo(id: number, data: Partial<VideoData>): boolean {
  const videos = getVideos();
  const idx = videos.findIndex((v) => v.id === id);
  if (idx === -1) return false;
  videos[idx] = { ...videos[idx], ...data };
  writeJSON("videos.json", videos);
  return true;
}

export function getDefaultConfig() {
  return {
    heroTitleEn: "Shining Pearl | Premium Building Materials",
    heroTitleZh: "Shining Pearl | 高端建筑装饰材料",
    heroTitleAr: "Shining Pearl | مواد البناء الفاخرة",
    contactAddressEn: "Riyadh, Saudi Arabia",
    contactAddressZh: "沙特阿拉伯，利雅得",
    contactAddressAr: "الرياض، المملكة العربية السعودية",
    contactPhone: "+966 XX XXX XXXX",
    contactEmail: "info@shiningpearl.com",
    contactHoursEn: "Sunday - Thursday: 8:00 AM - 6:00 PM",
    contactHoursZh: "周日至周四：上午8:00 - 下午6:00",
    contactHoursAr: "الأحد - الخميس: 8:00 صباحاً - 6:00 مساءً",
    mapUrl: "",
    aboutBriefEn: "Shining Pearl Industrial Co., Ltd. is a leading supplier of premium building materials in Saudi Arabia. Specializing in WPC doors, aluminum windows, and office partitions.",
    aboutBriefZh: "Shining Pearl Industrial Co., Ltd. 是沙特阿拉伯领先的高端建筑材料供应商，专注于WPC门、铝合金门窗和办公隔断。",
    aboutBriefAr: "شركة Shining Pearl Industrial Co., Ltd. هي المورد الرائد لمواد البناء الفاخرة في المملكة العربية السعودية، متخصصة في أبواب WPC والنوافذ الألومنيوم وفواصل المكاتب.",
    aboutIntroEn: "Shining Pearl Industrial Co., Ltd. has been serving the Saudi Arabian construction industry with premium building materials. Our commitment to quality, innovation, and customer satisfaction has made us a trusted partner for contractors, architects, and developers across the Kingdom. We maintain direct partnerships with leading manufacturers worldwide, ensuring that every product we supply meets rigorous international standards for durability, safety, and performance. Our team of experienced professionals provides end-to-end support, from initial consultation and material selection to delivery and after-sales service.",
    aboutIntroZh: "Shining Pearl Industrial Co., Ltd. 长期为沙特阿拉伯建筑行业提供高端建筑材料。我们对质量、创新和客户满意度的承诺使我们成为沙特各地承包商、建筑师和开发商的信赖合作伙伴。我们与全球领先制造商保持直接合作，确保供应的每一件产品都符合严格的国际耐用性、安全性和性能标准。我们的专业团队提供从初始咨询、材料选型到交付和售后服务的全流程支持。",
    aboutIntroAr: "تخدم شركة Shining Pearl Industrial Co., Ltd. صناعة البناء السعودية بمواد بناء فاخرة. إن التزامنا بالجودة والابتكار ورضا العملاء جعلنا شريكاً موثوقاً للمقاولين والمهندسين المعماريين والمطورين في جميع أنحاء المملكة. نحن نحافظ على شراكات مباشرة مع كبار المصنعين worldwide، مما يضمن أن كل منتج نقدمه يلبي المعايير الدولية الصارمة للمتانة والسلامة والأداء. يقدم فريقنا من المحترفين ذوي الخبرة دعماً شاملاً، من الاستشارة الأولية واختيار المواد إلى التسليم وخدمة ما بعد البيع.",
  };
}

export function getConfig() {
  const filePath = path.join(DATA_DIR, "config.json");
  if (fs.existsSync(filePath)) {
    try {
      const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      return { ...getDefaultConfig(), ...data };
    } catch {}
  }
  return getDefaultConfig();
}

export function updateConfig(data: any): any {
  ensureDir();
  const config = { ...getConfig(), ...data };
  fs.writeFileSync(path.join(DATA_DIR, "config.json"), JSON.stringify(config, null, 2), "utf-8");
  return config;
}


export interface CategoryData {
  id: number;
  nameEn: string;
  nameZh: string;
  nameAr: string;
  parentId?: number | null;
  image?: string;
  descriptionEn?: string;
  descriptionZh?: string;
  descriptionAr?: string;
  specs?: string;
  order: number;
}

// Default categories
function getDefaultCategories(): CategoryData[] {
  return [
    { id: 1, nameEn: "WPC Doors", nameZh: "WPC门", nameAr: "أبواب WPC", parentId: null, descriptionEn: "Premium wood-plastic composite doors with superior durability, fire resistance, and thermal insulation.", descriptionZh: "优质木塑复合门，具有卓越的耐久性、防火性和隔热性能。", descriptionAr: "أبواب مركبة من الخشب والبلاستيك عالية الجودة مع متانة فائقة ومقاومة للحريق وعزل حراري.", order: 1 },
    { id: 2, nameEn: "Aluminum Windows & Doors", nameZh: "铝合金门窗", nameAr: "نوافذ وأبواب ألومنيوم", parentId: null, descriptionEn: "High-performance aluminum window systems with thermal break technology for maximum energy efficiency.", descriptionZh: "高性能铝合金门窗系统，采用断桥技术，实现最大能效。", descriptionAr: "أنظمة نوافذ ألومنيوم عالية الأداء مع تقنية الفاصل الحراري لأقصى كفاءة في استهلاك الطاقة.", order: 2 },
    { id: 3, nameEn: "Office Partitions", nameZh: "办公隔断", nameAr: "فواصل المكاتب", parentId: null, descriptionEn: "Modern office partition solutions combining glass and aluminum for flexible, professional workspaces.", descriptionZh: "现代化办公隔断解决方案，结合玻璃和铝合金，打造灵活专业的办公空间。", descriptionAr: "حلول فواصل مكاتب حديثة تجمع بين الزجاج والألومنيوم لمساحات عمل مرنة ومهنية.", order: 3 },
  ];
}

export function getCategories(): CategoryData[] {
  return readJSON("categories.json").length > 0 ? readJSON("categories.json") : getDefaultCategories();
}

export function addCategory(data: Omit<CategoryData, "id">): CategoryData {
  const cats = getCategories();
  const id = cats.length > 0 ? Math.max(...cats.map((c) => c.id)) + 1 : 1;
  const newCat = { ...data, id };
  cats.push(newCat);
  writeJSON("categories.json", cats);
  return newCat;
}

export function updateCategory(id: number, data: Partial<CategoryData>): boolean {
  const cats = getCategories();
  const idx = cats.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  cats[idx] = { ...cats[idx], ...data };
  writeJSON("categories.json", cats);
  return true;
}

export function deleteCategory(id: number): boolean {
  const cats = getCategories();
  const filtered = cats.filter((c) => c.id !== id);
  if (filtered.length === cats.length) return false;
  writeJSON("categories.json", filtered);
  return true;
}

export function deleteVideo(id: number): boolean {
  const videos = getVideos();
  const filtered = videos.filter((v) => v.id !== id);
  if (filtered.length === videos.length) return false;
  writeJSON("videos.json", filtered);
  return true;
}

export function deleteProduct(id: number): boolean {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;
  writeJSON("products.json", filtered);
  return true;
}