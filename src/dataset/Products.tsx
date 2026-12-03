export interface ProductColor {
    name: string
    hex: string
}

export interface ProductReview {
    id: string
    userName: string
    rating: number
    comment: string
    date: string
}

export interface ProductInterface {
    id: number
    name: string
    slug: string
    sku: string
    brand: string
    price: number
    originalPrice: number
    discountPercent: number
    images: string[]
    colors: ProductColor[]
    sizes: string[]
    inStock: boolean
    isBestSeller: boolean
    isNewArrival: boolean
    category: string
    rating: number
    reviewCount: number
    description: string
    specs: Record<string, string>
    reviews?: ProductReview[]
}

export const Products: ProductInterface[] = [
    {
        id: 1,
        name: 'Vali Khung Nhôm Cao Cấp Horizon Titan',
        slug: 'vali-khung-nhom-horizon-titan',
        sku: 'HT-2026-BLK',
        brand: 'Pisani',
        price: 2450000,
        originalPrice: 3200000,
        discountPercent: 23,
        images: [
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Thạch Anh', hex: '#1A1A1A' },
            { name: 'Bạc Titan', hex: '#C0C0C0' },
            { name: 'Xanh Rose Gold', hex: '#B76E79' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'suitchase-hard',
        rating: 4.9,
        reviewCount: 128,
        description: 'Vali Horizon Titan sở hữu thiết kế sang trọng với bộ khung hợp kim nhôm siêu bền, bề mặt vân nhám chống trầy xước hoàn hảo cùng bộ khóa đôi chuẩn an ninh quốc tế TSA.',
        specs: {
            material: '100% Nhựa Polycarbonate (PC) nguyên chất + Khung nhôm',
            weight: '3.8 kg (Size S) / 4.5 kg (Size M)',
            dimensions: '55 x 36 x 23 cm (Size S - Xách tay)',
            capacity: '42 Lít',
            wheels: '8 Bánh xe xoay 360 độ bọc cao su đệm hơi chống ồn',
            lock: 'Khóa chốt đôi mã số TSA âm sàn chuẩn Mỹ',
            warranty: '10 năm chính hãng toàn cầu'
        },
        reviews: [
            {
                id: 'rev-1',
                userName: 'Nguyễn Văn Minh',
                rating: 5,
                comment: 'Vali chắc chắn, đi công tác Châu Âu mang theo rất ổn. Khóa mở mượt mà.',
                date: '2026-02-15'
            },
            {
                id: 'rev-2',
                userName: 'Trần Thị Thu Thảo',
                rating: 5,
                comment: 'Màu Bạc bên ngoài nhìn sang lắm. Bánh xe kéo êm ru không nghe tiếng động.',
                date: '2026-03-01'
            }
        ]
    },
    {
        id: 2,
        name: 'Vali Nhựa PP Chống Đập EcoFlow Ultralight',
        slug: 'vali-nhua-pp-ecoflow-ultralight',
        sku: 'EF-UL-BLU',
        brand: 'Larita',
        price: 1290000,
        originalPrice: 1800000,
        discountPercent: 28,
        images: [
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xanh Pastel', hex: '#AEC6CF' },
            { name: 'Vàng Chanh', hex: '#FDFD96' },
            { name: 'Hồng Phấn', hex: '#FFB7B2' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: true,
        category: 'suitcase-soft',
        rating: 4.7,
        reviewCount: 45,
        description: 'Chất liệu Polypropylene (PP) siêu dẻo chịu lực va đập cực tốt, có thể đàn hồi trở lại hình dạng ban đầu ngay cả khi bị đè nén mạnh.',
        specs: {
            material: '100% Nhựa Polypropylene (PP) đàn hồi cao',
            weight: '2.4 kg',
            dimensions: '54 x 35 x 22 cm',
            capacity: '38 Lít',
            wheels: 'Bánh xe đôi Hinomoto Nhật Bản',
            lock: 'Khóa kéo chốt số TSA',
            warranty: '5 năm'
        }
    },
    {
        id: 3,
        name: 'Vali Vải Dù Cao Cấp Executive Business',
        slug: 'vali-vai-du-executive-business',
        sku: 'EX-BUS-03',
        brand: 'Pisani',
        price: 1850000,
        originalPrice: 2100000,
        discountPercent: 12,
        images: [
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Doanh Nhân', hex: '#0F0F0F' },
            { name: 'Xanh Navy', hex: '#000080' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: false,
        category: 'accessory',
        rating: 4.6,
        reviewCount: 32,
        description: 'Dành riêng cho doanh nhân bận rộn với ngăn đựng laptop 15.6 inch phía trước lấy nhanh tại an ninh sân bay, chất liệu vải Kodura chống thấm nước tuyệt đối.',
        specs: {
            material: 'Vải Polyester 1680D phủ chống thấm Water-Resistant',
            weight: '3.1 kg',
            dimensions: '56 x 38 x 24 cm (Có nới rộng +5cm)',
            capacity: '48 Lít (Tối đa 55 Lít)',
            wheels: '4 Bánh xe đơn chịu lực cao',
            lock: 'Khóa kéo gài TSA',
            warranty: '3 năm'
        }
    },
    {
        id: 4,
        name: 'Vali Nhựa PC Cổ Điển Bamozo Heritage',
        slug: 'vali-nhua-pc-co-dien-bamozo-heritage',
        sku: 'PC-BM-04',
        brand: 'Bamozo',
        price: 1450000,
        originalPrice: 1850000,
        discountPercent: 22,
        images: [
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://plus.unsplash.com/premium_photo-1679423808722-5eb50d6b7de7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Nâu Bò', hex: '#8B4513' },
            { name: 'Nâu Đậm', hex: '#3B2F2F' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'travel-bag',
        rating: 4.8,
        reviewCount: 89,
        description: 'Vali nhựa Polycarbonate phong cách cổ điển phối viền da sang trọng, thích hợp cho chuyến công tác hoặc du lịch ngắn ngày.',
        specs: {
            material: 'Nhựa Polycarbonate (PC) phối viền da PU cao cấp',
            weight: '2.8 kg',
            dimensions: '54 x 35 x 22 cm',
            capacity: '39 Lít',
            wheels: '8 Bánh xe xoay 360 độ chống ồn',
            lock: 'Khóa số âm TSA chuẩn quốc tế',
            warranty: '5 năm'
        }
    },
    {
        id: 5,
        name: 'Vali Nhựa PC Trẻ Em Cute Zoo Express',
        slug: 'vali-nhua-pc-tre-em-cute-zoo',
        sku: 'KID-ZOO-05',
        brand: 'Mr.Vui',
        price: 790000,
        originalPrice: 950000,
        discountPercent: 17,
        images: [
            'https://plus.unsplash.com/premium_photo-1679423808722-5eb50d6b7de7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Vàng Khủng Long', hex: '#FFD700' },
            { name: 'Hồng Thỏ Ngọc', hex: '#FFC0CB' },
            { name: 'Xanh Chú Voi', hex: '#87CEEB' }
        ],
        sizes: ['S'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'travel-bag',
        rating: 4.9,
        reviewCount: 64,
        description: 'Vali nhựa PC chuyên dụng cho bé với thiết kế bo tròn an toàn, nhẹ chịu lực tốt, bánh xe phát sáng khi di chuyển.',
        specs: {
            material: 'Nhựa Polycarbonate (PC) + ABS an toàn cho trẻ em',
            weight: '1.6 kg',
            dimensions: '45 x 30 x 20 cm (Size 18 inch)',
            capacity: '22 Lít',
            wheels: '4 Bánh xe xoay 360 độ tích hợp đèn LED phát sáng',
            lock: 'Khóa kéo tiêu chuẩn',
            warranty: '2 năm'
        }
    },
    {
        id: 6,
        name: 'Vali Khung Nhôm Chống Trộm AeroShield Pro',
        slug: 'vali-khung-nhom-aeroshield-pro',
        sku: 'AERO-PRO-06',
        brand: 'Pisani',
        price: 3190000,
        originalPrice: 4200000,
        discountPercent: 24,
        images: [
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xám Titan', hex: '#5A5A5A' },
            { name: 'Đen Mờ', hex: '#2B2B2B' }
        ],
        sizes: ['M', 'L'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: true,
        category: 'suitchase-hard',
        rating: 5.0,
        reviewCount: 19,
        description: 'Thiết kế khung nhôm nguyên khối không khóa kéo (Zipperless), bộ đôi khóa sập kép TSA viền cao su chống nước xâm nhập tuyệt đối.',
        specs: {
            material: '100% German Bayer Polycarbonate + Khung nhôm',
            weight: '4.2 kg (Size M) / 5.1 kg (Size L)',
            dimensions: '67 x 45 x 27 cm (Size M)',
            capacity: '68 Lít',
            wheels: '8 Bánh xe giảm chấn công nghệ Lisof Nhật',
            lock: 'Bộ kép 2 khóa sập TSA chuẩn Quốc tế',
            warranty: '10 năm 1 đổi 1'
        }
    },
    {
        id: 7,
        name: 'Vali Vải Dù Siêu Nhẹ Larita LiteFlex',
        slug: 'vali-vai-du-sieu-nhe-larita-liteflex',
        sku: 'FAB-LR-07',
        brand: 'Larita',
        price: 1190000,
        originalPrice: 1550000,
        discountPercent: 23,
        images: [
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1673505705700-e0afd7273fbd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Trơn', hex: '#000000' },
            { name: 'Xanh Dương', hex: '#4682B4' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'accessory',
        rating: 4.5,
        reviewCount: 210,
        description: 'Vali vải Polyester dày dặn chống bám bụi và trượt nước nhẹ, thiết kế nhiều ngăn ngoài tiện lợi cho chuyến đi gia đình.',
        specs: {
            material: 'Vải Polyester 1200D trượt nước',
            weight: '2.6 kg',
            dimensions: '54 x 35 x 22 cm',
            capacity: '40 Lít',
            wheels: '8 Bánh xe đôi xoay 360 độ',
            lock: 'Khóa số TSA tiêu chuẩn',
            warranty: '5 năm'
        }
    },
    {
        id: 8,
        name: 'Vali Vải Cao Cấp Bamozo SoftTouch',
        slug: 'vali-vai-cao-cap-bamozo-softtouch',
        sku: 'FAB-BM-08',
        brand: 'Bamozo',
        price: 1280000,
        originalPrice: 1650000,
        discountPercent: 22,
        images: [
            'https://images.unsplash.com/photo-1673505705700-e0afd7273fbd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Be Sáng', hex: '#F5F5DC' },
            { name: 'Xanh Lá Nhạt', hex: '#77BFA3' }
        ],
        sizes: ['S', 'M'],
        inStock: false,
        isBestSeller: false,
        isNewArrival: true,
        category: 'accessory',
        rating: 4.6,
        reviewCount: 38,
        description: 'Vali vải Nylon chống thấm nước 2 tầng ngăn chia thông minh, có khóa kéo mở rộng tăng sức chứa tối đa.',
        specs: {
            material: 'Vải Nylon chống thấm nước cao cấp',
            weight: '2.8 kg',
            dimensions: '55 x 36 x 23 cm',
            capacity: '43 Lít',
            wheels: '4 Bánh xe đôi xoay đa hướng',
            lock: 'Khóa kéo đôi TSA',
            warranty: '5 năm'
        }
    },
    {
        id: 9,
        name: 'Vali Khung Nhôm Mr.Vui Titan Guard',
        slug: 'vali-khung-nhom-mrvui-titan-guard',
        sku: 'HT-MV-09',
        brand: 'Mr.Vui',
        price: 2450000,
        originalPrice: 3200000,
        discountPercent: 23,
        images: [
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Thạch Anh', hex: '#1A1A1A' },
            { name: 'Bạc Titan', hex: '#C0C0C0' },
            { name: 'Hồng Titan', hex: '#B76E79' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'suitchase-hard',
        rating: 4.9,
        reviewCount: 128,
        description: 'Vali khung hợp kim nhôm siêu bền của Mr.Vui, bề mặt vân nhám chống trầy xước hoàn hảo cùng bộ khóa đôi chuẩn an ninh quốc tế TSA.',
        specs: {
            material: '100% Nhựa Polycarbonate (PC) nguyên chất + Khung nhôm',
            weight: '3.8 kg (Size S) / 4.5 kg (Size M)',
            dimensions: '55 x 36 x 23 cm (Size S - Xách tay)',
            capacity: '42 Lít',
            wheels: '8 Bánh xe xoay 360 độ bọc cao su đệm hơi chống ồn',
            lock: 'Khóa chốt đôi mã số TSA âm sàn chuẩn Mỹ',
            warranty: '10 năm chính hãng toàn cầu'
        }
    },
    {
        id: 10,
        name: 'Vali Nhựa PP Larita AirFlex',
        slug: 'vali-nhua-pp-larita-airflex',
        sku: 'PP-LR-10',
        brand: 'Larita',
        price: 1290000,
        originalPrice: 1800000,
        discountPercent: 28,
        images: [
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xanh Pastel', hex: '#AEC6CF' },
            { name: 'Vàng Chanh', hex: '#FDFD96' },
            { name: 'Hồng Phấn', hex: '#FFB7B2' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: true,
        category: 'suitcase-soft',
        rating: 4.7,
        reviewCount: 45,
        description: 'Chất liệu Polypropylene (PP) siêu dẻo chịu lực va đập cực tốt, đàn hồi trở lại hình dạng ban đầu ngay cả khi bị đè nén mạnh.',
        specs: {
            material: '100% Nhựa Polypropylene (PP) đàn hồi cao',
            weight: '2.4 kg',
            dimensions: '54 x 35 x 22 cm',
            capacity: '38 Lít',
            wheels: 'Bánh xe đôi Hinomoto Nhật Bản',
            lock: 'Khóa kéo chốt số TSA',
            warranty: '5 năm'
        }
    },
    {
        id: 11,
        name: 'Vali Nhựa PP Mr.Vui EcoShield',
        slug: 'vali-nhua-pp-mrvui-ecoshield',
        sku: 'PP-MV-11',
        brand: 'Mr.Vui',
        price: 1350000,
        originalPrice: 1750000,
        discountPercent: 23,
        images: [
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Doanh Nhân', hex: '#0F0F0F' },
            { name: 'Xanh Navy', hex: '#000080' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: false,
        category: 'suitcase-soft',
        rating: 4.6,
        reviewCount: 32,
        description: 'Vali nhựa PP dẻo chống bể vỡ kết hợp khóa nới rộng tăng sức chứa +5cm, phù hợp cho các chuyến đi dài ngày.',
        specs: {
            material: '100% Nhựa Polypropylene (PP) chống va đập',
            weight: '2.7 kg',
            dimensions: '56 x 38 x 24 cm (Có nới rộng +5cm)',
            capacity: '46 Lít',
            wheels: '8 Bánh xe đôi chịu lực cao',
            lock: 'Khóa số âm TSA',
            warranty: '5 năm'
        }
    },
    {
        id: 12,
        name: 'Vali Nhựa PC Bamozo TravelMate',
        slug: 'vali-nhua-pc-bamozo-travelmate',
        sku: 'PC-BM-12',
        brand: 'Bamozo',
        price: 1490000,
        originalPrice: 1950000,
        discountPercent: 24,
        images: [
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Nâu Bò', hex: '#8B4513' },
            { name: 'Nâu Đậm', hex: '#3B2F2F' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'travel-bag',
        rating: 4.8,
        reviewCount: 89,
        description: 'Vali nhựa PC nguyên sinh bền bỉ, thiết kế vân sọc chống xước sang trọng, thích hợp cho cả nam và nữ.',
        specs: {
            material: '100% Nhựa Polycarbonate (PC) nguyên chất',
            weight: '2.9 kg',
            dimensions: '55 x 36 x 23 cm',
            capacity: '40 Lít',
            wheels: '8 Bánh xe xoay 360 độ bọc cao su',
            lock: 'Khóa số âm chuẩn TSA',
            warranty: '5 năm'
        }
    },

    {
        id: 13,
        name: 'Vali Khung Nhôm Nguyên Khối Pisani TitanX',
        slug: 'vali-khung-nhom-nguyen-khoi-pisani-titanx',
        sku: 'ALU-PS-13',
        brand: 'Pisani',
        price: 3490000,
        originalPrice: 4390000,
        discountPercent: 21,
        images: [
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Bạc Ánh Kim', hex: '#C0C0C0' },
            { name: 'Đen Nhám', hex: '#1F242A' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'suitchase-hard',
        rating: 4.9,
        reviewCount: 74,
        description: 'Vali khung nhôm nguyên khối cao cấp với 4 góc bọc hợp kim chống móp méo, khóa sập kép TSA an toàn tuyệt đối cho các chuyến bay quốc tế.',
        specs: {
            material: 'Hợp kim nhôm Aluminum-Magnesium nguyên khối',
            weight: '4.1 kg (Size S) / 4.9 kg (Size M)',
            dimensions: '55 x 37 x 23 cm',
            capacity: '40 Lít',
            wheels: '8 Bánh xe đôi xoay 360 độ giảm chấn',
            lock: 'Khóa sập đôi TSA âm chuẩn Hoa Kỳ',
            warranty: '10 năm chính hãng'
        }
    },
    {
        id: 14,
        name: 'Vali Khung Nhôm Larita Armor Lock',
        slug: 'vali-khung-nhom-larita-armor-lock',
        sku: 'ALU-LR-14',
        brand: 'Larita',
        price: 2690000,
        originalPrice: 3300000,
        discountPercent: 18,
        images: [
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xám Chì', hex: '#5A626A' },
            { name: 'Vàng Champagne', hex: '#E6C87A' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: true,
        category: 'suitchase-hard',
        rating: 4.8,
        reviewCount: 41,
        description: 'Thiết kế vân sọc dọc thanh lịch kết hợp khung nhôm gia cường và gioăng cao su chống nước mưa xâm nhập.',
        specs: {
            material: 'Nhựa PC kết hợp khung nhôm định hình',
            weight: '3.7 kg',
            dimensions: '54 x 36 x 22 cm',
            capacity: '39 Lít',
            wheels: 'Bánh xe đôi bọc cao su non êm ái',
            lock: 'Khóa khung sập đôi TSA',
            warranty: '7 năm'
        }
    },
    {
        id: 15,
        name: 'Vali Khung Nhôm Bamozo Fortress Pro',
        slug: 'vali-khung-nhom-bamozo-fortress-pro',
        sku: 'ALU-BM-15',
        brand: 'Bamozo',
        price: 2290000,
        originalPrice: 2890000,
        discountPercent: 21,
        images: [
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Tuyền', hex: '#141414' },
            { name: 'Xanh Navy', hex: '#1F3A60' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'suitchase-hard',
        rating: 4.7,
        reviewCount: 92,
        description: 'Trang bị móc treo đồ tiện lợi phía trước và ngăn chia chống sốc thông minh, phù hợp cho cả du lịch và công tác dài ngày.',
        specs: {
            material: 'Khung hợp kim nhôm + Thân ABS/PC chống xước',
            weight: '3.9 kg',
            dimensions: '56 x 37 x 23 cm',
            capacity: '42 Lít',
            wheels: '8 Bánh xe xoay 360 độ chịu tải 40kg',
            lock: 'Khóa sập TSA không dây kéo',
            warranty: '5 năm'
        }
    },
    {
        id: 16,
        name: 'Vali Khung Nhôm Mr.Vui Sterling Business',
        slug: 'vali-khung-nhom-mrvui-sterling-business',
        sku: 'ALU-MV-16',
        brand: 'Mr.Vui',
        price: 2550000,
        originalPrice: 3100000,
        discountPercent: 18,
        images: [
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Bạc Xước', hex: '#B8C2CC' },
            { name: 'Nâu Đồng', hex: '#7A5230' }
        ],
        sizes: ['M', 'L'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: false,
        category: 'suitchase-hard',
        rating: 4.8,
        reviewCount: 53,
        description: 'Cần kéo hợp kim nhôm 3 nấc chắc chắn, kết cấu khung sập kín khít bảo vệ hành lý tối ưu trước mọi va đập.',
        specs: {
            material: 'Khung nhôm dày 2.5mm + Vỏ Polycarbonate',
            weight: '4.4 kg (Size M)',
            dimensions: '66 x 44 x 26 cm',
            capacity: '65 Lít',
            wheels: 'Bánh xe đôi xoay đa hướng êm nhẹ',
            lock: 'Khóa số TSA tiêu chuẩn quốc tế',
            warranty: '5 năm chính hãng'
        }
    },
    {
        id: 17,
        name: 'Vali Khung Nhôm Pisani Vault Edition',
        slug: 'vali-khung-nhom-pisani-vault-edition',
        sku: 'ALU-PS-17',
        brand: 'Pisani',
        price: 3890000,
        originalPrice: 4600000,
        discountPercent: 15,
        images: [
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Hồng Vàng', hex: '#E5A4B4' },
            { name: 'Bạc Titan', hex: '#C5CCD3' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'suitchase-hard',
        rating: 5.0,
        reviewCount: 36,
        description: 'Phiên bản giới hạn với tay cầm tự hồi giảm chấn và lớp lót lụa kháng khuẩn cao cấp bên trong.',
        specs: {
            material: '100% Hợp kim nhôm hàng không siêu bền',
            weight: '4.0 kg',
            dimensions: '55 x 36 x 23 cm',
            capacity: '41 Lít',
            wheels: 'Bánh xe Hinomoto Nhật Bản siêu êm',
            lock: 'Khóa chốt đôi TSA cao cấp',
            warranty: '10 năm 1 đổi 1'
        }
    },

    {
        id: 18,
        name: 'Vali Nhựa PP Chống Vỡ Larita FlexiLite',
        slug: 'vali-nhua-pp-chong-vo-larita-flexilite',
        sku: 'PP-LR-18',
        brand: 'Larita',
        price: 1190000,
        originalPrice: 1690000,
        discountPercent: 30,
        images: [
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xanh Bạc Hà', hex: '#77BFA3' },
            { name: 'Kem Be', hex: '#EAE0C8' },
            { name: 'Hồng Pastel', hex: '#F4A6B8' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'suitcase-soft',
        rating: 4.8,
        reviewCount: 115,
        description: 'Chất liệu 100% nhựa PP dẻo dai chống bể vỡ tuyệt đối khi quăng quật ký gửi, trọng lượng siêu nhẹ giúp tối ưu hành lý xách tay.',
        specs: {
            material: '100% Nhựa Polypropylene (PP) nguyên sinh chống vỡ',
            weight: '2.3 kg (Size S)',
            dimensions: '54 x 35 x 22 cm',
            capacity: '38 Lít',
            wheels: '8 Bánh xe đôi xoay 360 độ',
            lock: 'Khóa số âm TSA chuẩn quốc tế',
            warranty: '5 năm'
        }
    },
    {
        id: 19,
        name: 'Vali Nhựa PP Pisani AirShell Ultra',
        slug: 'vali-nhua-pp-pisani-airshell-ultra',
        sku: 'PP-PS-19',
        brand: 'Pisani',
        price: 1590000,
        originalPrice: 2100000,
        discountPercent: 24,
        images: [
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xanh Dương Đậm', hex: '#224470' },
            { name: 'Vàng Mù Tạt', hex: '#E5B822' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: true,
        category: 'suitcase-soft',
        rating: 4.7,
        reviewCount: 48,
        description: 'Tích hợp dây kéo đôi chống rạch trộm cùng ngăn mở rộng tăng thêm 25% sức chứa cho những chuyến đi mua sắm.',
        specs: {
            material: '100% Nhựa PP dẻo chịu lực đàn hồi cao',
            weight: '2.5 kg',
            dimensions: '55 x 36 x 23 cm (+4cm nới rộng)',
            capacity: '43 Lít',
            wheels: 'Bánh xe đôi bọc cao su giảm âm',
            lock: 'Khóa TSA âm + Dây kéo đôi chống rạch',
            warranty: '7 năm'
        }
    },
    {
        id: 20,
        name: 'Vali Nhựa PP Bamozo Bounce Max',
        slug: 'vali-nhua-pp-bamozo-bounce-max',
        sku: 'PP-BM-20',
        brand: 'Bamozo',
        price: 950000,
        originalPrice: 1350000,
        discountPercent: 30,
        images: [
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Carbon', hex: '#23272D' },
            { name: 'Xám Bạc', hex: '#AEB8C2' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'suitcase-soft',
        rating: 4.6,
        reviewCount: 162,
        description: 'Dòng vali nhựa PP quốc dân bền bỉ, bề mặt nhám tổ ong hạn chế tối đa vết trầy xước khi va chạm.',
        specs: {
            material: 'Nhựa Polypropylene (PP) nguyên chất',
            weight: '2.4 kg',
            dimensions: '54 x 35 x 21 cm',
            capacity: '37 Lít',
            wheels: '4 Bánh xe đôi xoay 360 độ',
            lock: 'Khóa mã số 3 chữ số bảo mật',
            warranty: '3 năm'
        }
    },
    {
        id: 21,
        name: 'Vali Nhựa PP Mr.Vui ToughGuard',
        slug: 'vali-nhua-pp-mrvui-toughguard',
        sku: 'PP-MV-21',
        brand: 'Mr.Vui',
        price: 1090000,
        originalPrice: 1450000,
        discountPercent: 25,
        images: [
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xanh Rêu', hex: '#5D6E47' },
            { name: 'Nâu Đất', hex: '#7D512D' }
        ],
        sizes: ['M', 'L'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: false,
        category: 'suitcase-soft',
        rating: 4.5,
        reviewCount: 67,
        description: 'Thiết kế khỏe khoắn với đai chữ X cố định hành lý bên trong và ngăn lưới chống rơi đồ khi mở vali.',
        specs: {
            material: '100% Nhựa PP chịu lực cao',
            weight: '3.2 kg (Size M)',
            dimensions: '65 x 43 x 26 cm',
            capacity: '64 Lít',
            wheels: 'Bánh xe đôi xoay đa hướng',
            lock: 'Khóa số âm TSA',
            warranty: '4 năm chính hãng'
        }
    },
    {
        id: 22,
        name: 'Vali Nhựa PP Larita Pastel Cloud',
        slug: 'vali-nhua-pp-larita-pastel-cloud',
        sku: 'PP-LR-22',
        brand: 'Larita',
        price: 1390000,
        originalPrice: 1850000,
        discountPercent: 25,
        images: [
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Kem Sữa', hex: '#EFE6D2' },
            { name: 'Hồng Đào', hex: '#F39EB2' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'suitcase-soft',
        rating: 4.9,
        reviewCount: 83,
        description: 'Bảng màu pastel thời thượng, tích hợp giá đỡ ly nước phía sau và cổng sạc USB tiện dụng cho giới trẻ.',
        specs: {
            material: '100% Nhựa Polypropylene (PP) siêu nhẹ',
            weight: '2.5 kg',
            dimensions: '55 x 35 x 22 cm',
            capacity: '39 Lít',
            wheels: '8 Bánh xe xoay 360 độ chống ồn',
            lock: 'Khóa số âm chuẩn TSA',
            warranty: '5 năm'
        }
    },

    {
        id: 23,
        name: 'Vali Nhựa PC Bóng Gương Pisani Lumina',
        slug: 'vali-nhua-pc-bong-guong-pisani-lumina',
        sku: 'PC-PS-23',
        brand: 'Pisani',
        price: 1990000,
        originalPrice: 2590000,
        discountPercent: 23,
        images: [
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xanh Dương Ánh Kim', hex: '#264973' },
            { name: 'Hồng Ánh Ngọc', hex: '#EEA4B5' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'travel-bag',
        rating: 4.9,
        reviewCount: 95,
        description: 'Chế tác từ 100% nhựa Polycarbonate (PC) nguyên chất phủ lớp chống tia UV giữ màu sắc luôn sáng bóng như mới.',
        specs: {
            material: '100% Nhựa Polycarbonate (PC) Bayer Đức',
            weight: '2.9 kg',
            dimensions: '55 x 36 x 23 cm',
            capacity: '40 Lít',
            wheels: 'Bánh xe đôi Hinomoto êm ái',
            lock: 'Khóa số âm chuẩn TSA',
            warranty: '10 năm'
        }
    },
    {
        id: 24,
        name: 'Vali Nhựa PC Larita CrystalWave',
        slug: 'vali-nhua-pc-larita-crystalwave',
        sku: 'PC-LR-24',
        brand: 'Larita',
        price: 1650000,
        originalPrice: 2150000,
        discountPercent: 23,
        images: [
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Bạc Ngọc Trai', hex: '#C2CBD4' },
            { name: 'Vàng Nắng', hex: '#F3C638' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: true,
        category: 'travel-bag',
        rating: 4.7,
        reviewCount: 54,
        description: 'Họa tiết sóng nước 3D độc đáo trên nền nhựa PC dẻo dai, chịu nhiệt và chịu lực ép cực tốt trong khoang hành lý.',
        specs: {
            material: '100% Nhựa Polycarbonate (PC) cao cấp',
            weight: '2.8 kg',
            dimensions: '54 x 35 x 22 cm',
            capacity: '38 Lít',
            wheels: '8 Bánh xe xoay 360 độ bọc cao su',
            lock: 'Khóa âm TSA chuẩn an ninh Mỹ',
            warranty: '7 năm'
        }
    },
    {
        id: 25,
        name: 'Vali Nhựa PC Bamozo UrbanGlide',
        slug: 'vali-nhua-pc-bamozo-urbanglide',
        sku: 'PC-BM-25',
        brand: 'Bamozo',
        price: 1390000,
        originalPrice: 1790000,
        discountPercent: 22,
        images: [
            'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Bóng', hex: '#1C2026' },
            { name: 'Xanh Lá Olive', hex: '#637345' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'travel-bag',
        rating: 4.8,
        reviewCount: 109,
        description: 'Tích hợp ngăn mở trước đựng laptop 15.6 inch tiện lợi cho dân công sở và người thường xuyên di chuyển bằng máy bay.',
        specs: {
            material: 'Nhựa Polycarbonate (PC) 3 lớp chống va đập',
            weight: '3.1 kg',
            dimensions: '55 x 37 x 24 cm',
            capacity: '42 Lít',
            wheels: 'Bánh xe đôi xoay 360 độ siêu mượt',
            lock: 'Khóa đôi TSA bảo vệ cả 2 ngăn',
            warranty: '5 năm'
        }
    },
    {
        id: 26,
        name: 'Vali Nhựa PC Mr.Vui Horizon Gloss',
        slug: 'vali-nhua-pc-mrvui-horizon-gloss',
        sku: 'PC-MV-26',
        brand: 'Mr.Vui',
        price: 1490000,
        originalPrice: 1890000,
        discountPercent: 21,
        images: [
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Nâu Cà Phê', hex: '#6F4828' },
            { name: 'Đỏ Đô', hex: '#8F2430' }
        ],
        sizes: ['M', 'L'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: false,
        category: 'travel-bag',
        rating: 4.6,
        reviewCount: 47,
        description: 'Vỏ nhựa PC nguyên sinh bền màu, nội thất chia 2 khoang lớn kèm túi chống thấm đựng đồ ướt riêng biệt.',
        specs: {
            material: '100% Nhựa Polycarbonate (PC)',
            weight: '3.5 kg (Size M)',
            dimensions: '66 x 44 x 27 cm',
            capacity: '67 Lít',
            wheels: '8 Bánh xe giảm âm chịu tải cao',
            lock: 'Khóa số âm TSA',
            warranty: '5 năm'
        }
    },
    {
        id: 27,
        name: 'Vali Nhựa PC Pisani AeroPrism',
        slug: 'vali-nhua-pc-pisani-aeroprism',
        sku: 'PC-PS-27',
        brand: 'Pisani',
        price: 2190000,
        originalPrice: 2750000,
        discountPercent: 20,
        images: [
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Be Kem', hex: '#E9DEC4' },
            { name: 'Xanh Dương', hex: '#284B78' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'travel-bag',
        rating: 4.9,
        reviewCount: 61,
        description: 'Bề mặt cắt vát kim cương sang trọng từ nhựa PC cao cấp, chống bám vân tay và chịu lực nén lên đến 100kg.',
        specs: {
            material: '100% Polycarbonate (PC) nguyên sinh',
            weight: '2.9 kg',
            dimensions: '55 x 36 x 23 cm',
            capacity: '41 Lít',
            wheels: 'Bánh xe đôi xoay 360 độ siêu êm',
            lock: 'Khóa âm TSA + Khóa kéo đôi chống trộm',
            warranty: '10 năm'
        }
    },

    {
        id: 28,
        name: 'Vali Vải Dù Siêu Nhẹ Pisani Voyager',
        slug: 'vali-vai-du-sieu-nhe-pisani-voyager',
        sku: 'FAB-PS-28',
        brand: 'Pisani',
        price: 1790000,
        originalPrice: 2290000,
        discountPercent: 22,
        images: [
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://plus.unsplash.com/premium_photo-1679423808722-5eb50d6b7de7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Than', hex: '#1E2228' },
            { name: 'Xanh Navy', hex: '#223B60' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'accessory',
        rating: 4.8,
        reviewCount: 78,
        description: 'Vali vải Polyester 1680D trượt nước tối ưu, có khóa kéo nới rộng tăng 25% thể tích và 2 ngăn phụ mặt trước tiện lợi.',
        specs: {
            material: 'Vải Polyester 1680D phủ chống thấm trượt nước',
            weight: '2.7 kg',
            dimensions: '55 x 37 x 24 cm (+5cm nới rộng)',
            capacity: '46 Lít',
            wheels: '8 Bánh xe đôi xoay 360 độ',
            lock: 'Khóa số TSA tiêu chuẩn quốc tế',
            warranty: '5 năm'
        }
    },
    {
        id: 29,
        name: 'Vali Vải Canvas Cao Cấp Larita Metro',
        slug: 'vali-vai-canvas-cao-cap-larita-metro',
        sku: 'FAB-LR-29',
        brand: 'Larita',
        price: 1450000,
        originalPrice: 1890000,
        discountPercent: 23,
        images: [
            'https://plus.unsplash.com/premium_photo-1679423808722-5eb50d6b7de7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Xám Ghi', hex: '#8A949E' },
            { name: 'Nâu Retro', hex: '#7B502B' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: true,
        category: 'accessory',
        rating: 4.7,
        reviewCount: 42,
        description: 'Phong cách tối giản châu Âu với chất liệu vải Canvas dệt mật độ cao chống bám bụi, không lo nứt vỡ khi ký gửi.',
        specs: {
            material: 'Vải Canvas Polyester dệt dày chống rách',
            weight: '2.6 kg',
            dimensions: '54 x 36 x 23 cm',
            capacity: '42 Lít',
            wheels: '4 Bánh xe đôi xoay đa hướng',
            lock: 'Khóa số âm TSA',
            warranty: '5 năm'
        }
    },
    {
        id: 30,
        name: 'Vali Vải Dù Mr.Vui Classic Tour',
        slug: 'vali-vai-du-mrvui-classic-tour',
        sku: 'FAB-MV-30',
        brand: 'Mr.Vui',
        price: 890000,
        originalPrice: 1190000,
        discountPercent: 25,
        images: [
            'https://images.unsplash.com/photo-1673505705700-e0afd7273fbd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen', hex: '#1B1B1B' },
            { name: 'Xanh Rêu', hex: '#5D6E48' }
        ],
        sizes: ['S', 'M', 'L'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: false,
        category: 'accessory',
        rating: 4.6,
        reviewCount: 134,
        description: 'Vali vải truyền thống bền bỉ với khung định hình EVA chắc chắn, nhiều ngăn phụ tiện sắp xếp giấy tờ và phụ kiện.',
        specs: {
            material: 'Vải bố Polyester 900D trượt nước',
            weight: '2.5 kg',
            dimensions: '54 x 35 x 22 cm',
            capacity: '40 Lít',
            wheels: '4 Bánh xe xoay 360 độ chịu lực',
            lock: 'Khóa mã số 3 số',
            warranty: '3 năm chính hãng'
        }
    },
    {
        id: 31,
        name: 'Vali Vải Chống Thấm Bamozo Nomad',
        slug: 'vali-vai-chong-tham-bamozo-nomad',
        sku: 'FAB-BM-31',
        brand: 'Bamozo',
        price: 1250000,
        originalPrice: 1650000,
        discountPercent: 24,
        images: [
            'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1673505705700-e0afd7273fbd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Be Sáng', hex: '#E6DBC2' },
            { name: 'Xanh Dương', hex: '#284A75' }
        ],
        sizes: ['M', 'L'],
        inStock: true,
        isBestSeller: false,
        isNewArrival: true,
        category: 'accessory',
        rating: 4.8,
        reviewCount: 51,
        description: 'Sức chứa vượt trội nhờ khả năng co giãn linh hoạt của chất liệu vải Nylon Ballistic siêu bền, kèm ngăn mở rộng 5cm.',
        specs: {
            material: 'Vải Nylon Ballistic chống thấm nước',
            weight: '3.3 kg (Size M)',
            dimensions: '66 x 43 x 27 cm (+5cm nới rộng)',
            capacity: '72 Lít',
            wheels: '8 Bánh xe đôi giảm chấn',
            lock: 'Khóa số âm TSA',
            warranty: '5 năm'
        }
    },
    {
        id: 32,
        name: 'Vali Vải Doanh Nhân Pisani Executive Pro',
        slug: 'vali-vai-doanh-nhan-pisani-executive-pro',
        sku: 'FAB-PS-32',
        brand: 'Pisani',
        price: 2390000,
        originalPrice: 2950000,
        discountPercent: 19,
        images: [
            'https://plus.unsplash.com/premium_photo-1679423808722-5eb50d6b7de7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
            'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
        ],
        colors: [
            { name: 'Đen Tuyền', hex: '#121518' },
            { name: 'Xám Đậm', hex: '#4B525A' }
        ],
        sizes: ['S', 'M'],
        inStock: true,
        isBestSeller: true,
        isNewArrival: true,
        category: 'accessory',
        rating: 4.9,
        reviewCount: 64,
        description: 'Tích hợp ngăn chống sốc chuyên biệt cho laptop 16 inch và iPad ở mặt trước, vải Cordura siêu bền chuyên dụng cho doanh nhân.',
        specs: {
            material: 'Vải Cordura 1680D chống mài mòn và trượt nước',
            weight: '3.0 kg',
            dimensions: '55 x 37 x 23 cm',
            capacity: '44 Lít',
            wheels: 'Bánh xe đôi Hinomoto Nhật Bản',
            lock: 'Khóa đôi TSA bảo vệ cả ngăn laptop',
            warranty: '7 năm chính hãng'
        }
    }
];