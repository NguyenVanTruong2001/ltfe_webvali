export type OrderStatus = 'pending' | 'shipping' | 'delivered' | 'cancelled'
export type ShippingMethod = 'standard' | 'express'
export type PaymentMethod = 'cod' | 'bank' | 'card' | 'wallet'

export interface OrderItem {
    productId: number
    quantity: number
    color?: string
    size?: string
    name?: string
    price?: number
    img?: string
    colorHex?: string
}

export interface OrderCustomer {
    fullName: string
    phone: string
    email: string
    province: string
    district: string
    ward: string
    address: string
    note?: string
}

export interface OrderInterface {
    code: string
    userId?: number | string
    placedAt: string
    status: OrderStatus
    deliveredAt?: string
    items: OrderItem[]
    customer?: OrderCustomer
    shippingMethod?: ShippingMethod
    paymentMethod?: PaymentMethod
    subtotal?: number
    discount?: number
    shippingFee?: number
    total?: number
    voucherCode?: string | null
}

export const OrdersData: OrderInterface[] = [
    {
        code: 'ORD-20261101',
        placedAt: '2026-11-18T09:15:00',
        status: 'delivered',
        deliveredAt: '2026-11-21T14:30:00',
        items: [
            {
                productId: 1,
                quantity: 1,
                color: 'Cam san hô',
                size: 'S',
                name: 'Vali cabin vỏ cứng gân chéo',
                price: 1490000,
                img: 'https://cdn.hstatic.net/products/200000117085/cam_cabin5321_1_f358656052cc482fa4bb43e8236f106d.jpg',
                colorHex: '#F28B66',
            },
            {
                productId: 7,
                quantity: 1,
                color: 'Hồng',
                size: 'S',
                name: 'Vali kéo Skyon',
                price: 1690000,
                img: 'https://product.hstatic.net/200000117085/product/hong_cabin54cm_1_00c20499b1fb4e01b5c1c31195c738af.jpg',
                colorHex: '#EE8FAE',
            },
        ],
        customer: {
            fullName: 'Trần Minh Thư',
            phone: '0912345678',
            email: 'minhthu@gmail.com',
            province: 'TP. Hồ Chí Minh',
            district: 'Quận 1',
            ward: 'Phường Bến Nghé',
            address: '120 Đường Nguyễn Huệ',
            note: 'Giao giờ hành chính, gọi trước 15 phút',
        },
        shippingMethod: 'express',
        paymentMethod: 'wallet',
        subtotal: 3180000,
        discount: 200000,
        shippingFee: 0,
        total: 2980000,
        voucherCode: 'VALI200K',
    },
    {
        code: 'ORD-20261102',
        placedAt: '2026-11-25T16:40:00',
        status: 'shipping',
        items: [
            {
                productId: 6,
                quantity: 1,
                color: 'Xanh cổ vịt',
                size: 'S',
                name: 'Vali cabin vỏ cứng gân ngang (mẫu 2)',
                price: 1390000,
                img: 'https://cdn.hstatic.net/products/200000117085/xanhcovit_cabin5520_1_68ca9a6533bc4f04b594a4f18107dc30.jpg',
                colorHex: '#1F7A7A',
            },
        ],
        customer: {
            fullName: 'Lê Quốc Bảo',
            phone: '0987654321',
            email: 'quocbao@gmail.com',
            province: 'TP. Đà Nẵng',
            district: 'Quận Hải Châu',
            ward: 'Phường Thạch Thang',
            address: '45 Đường Lê Lợi',
        },
        shippingMethod: 'standard',
        paymentMethod: 'cod',
        subtotal: 1390000,
        discount: 0,
        shippingFee: 0,
        total: 1390000,
        voucherCode: null,
    },
    {
        code: 'ORD-20261103',
        placedAt: '2026-11-29T10:05:00',
        status: 'pending',
        items: [
            {
                productId: 2,
                quantity: 2,
                color: 'Đen',
                size: 'S',
                name: 'Vali cabin vỏ cứng gân ngang',
                price: 1790000,
                img: 'https://product.hstatic.net/200000117085/product/den_cabin5520_1_bdd72b50221a4999a80419acd2526f99_38cf3f65e292415795f2d82df31c85c8.jpg',
                colorHex: '#1A1A1A',
            },
        ],
        customer: {
            fullName: 'Phạm Ngọc Ánh',
            phone: '0933445566',
            email: 'ngocanh@gmail.com',
            province: 'TP. Hà Nội',
            district: 'Quận Hai Bà Trưng',
            ward: 'Phường Phố Huế',
            address: '88 Phố Huế',
            note: 'Kiểm tra kỹ khóa số TSA trước khi đóng gói',
        },
        shippingMethod: 'express',
        paymentMethod: 'bank',
        subtotal: 3580000,
        discount: 150000,
        shippingFee: 35000,
        total: 3465000,
        voucherCode: 'NEWMEMBER150',
    },
    {
        code: 'ORD-20261104',
        placedAt: '2026-11-12T20:20:00',
        status: 'cancelled',
        items: [
            {
                productId: 5,
                quantity: 1,
                color: 'Hồng phấn',
                size: 'S',
                name: 'Vali cabin vỏ cứng họa tiết quả trám',
                price: 1890000,
                img: 'https://product.hstatic.net/200000117085/product/hong_cabin5520_1_40abc6f04aed485ca541580c93919b9d_922fe60d3b554613a1c563c7268b3321.jpg',
                colorHex: '#F4B6C2',
            },
        ],
        customer: {
            fullName: 'Võ Tấn Phát',
            phone: '0977889900',
            email: 'tanphat@gmail.com',
            province: 'TP. Cần Thơ',
            district: 'Quận Ninh Kiều',
            ward: 'Phường Xuân Khánh',
            address: '12 Đường 3 Tháng 2',
            note: 'Đổi ý sang mẫu size lớn hơn',
        },
        shippingMethod: 'standard',
        paymentMethod: 'cod',
        subtotal: 1890000,
        discount: 0,
        shippingFee: 30000,
        total: 1920000,
        voucherCode: null,
    },
    {
        code: 'ORD-20261105',
        placedAt: '2026-11-30T14:50:00',
        status: 'pending',
        items: [
            {
                productId: 3,
                quantity: 1,
                color: 'Đen',
                size: 'S',
                name: 'Vali cabin vỏ cứng gân ngang bo viền',
                price: 1290000,
                img: 'https://cdn.hstatic.net/products/200000117085/den_cabin5520_1_6103ebbe114740eca6a7f3f5b4742ec1.jpg',
                colorHex: '#1A1A1A',
            },
            {
                productId: 4,
                quantity: 1,
                color: 'Be nhạt',
                size: 'S',
                name: 'Vali cabin vỏ cứng gân ngang phối góc bảo vệ',
                price: 1590000,
                img: 'https://product.hstatic.net/200000117085/product/be_cabin5520_1_12d0334646be4acd9d45489d5d5384d1_91b1a028dbc44afc85ca9c0e109f4d54.jpg',
                colorHex: '#EADFC8',
            },
        ],
        customer: {
            fullName: 'Trần Minh Thư',
            phone: '0912345678',
            email: 'minhthu@gmail.com',
            province: 'TP. Hồ Chí Minh',
            district: 'Quận 3',
            ward: 'Phường Võ Thị Sáu',
            address: '215 Đường Pasteur',
        },
        shippingMethod: 'express',
        paymentMethod: 'card',
        subtotal: 2880000,
        discount: 100000,
        shippingFee: 0,
        total: 2780000,
        voucherCode: 'VIP100K',
    },
    {
        code: 'ORD-20261106',
        placedAt: '2026-11-10T08:30:00',
        status: 'delivered',
        deliveredAt: '2026-11-13T11:15:00',
        items: [
            {
                productId: 9,
                quantity: 1,
                color: 'Xanh lá',
                size: 'S',
                name: 'Vali kéo Mountain High',
                price: 1490000,
                img: 'https://cdn.hstatic.net/products/200000117085/xanhla_cabin55cm_1_bb74c3b114a948ada4a4db1367a85a6b.jpg',
                colorHex: '#4C9A55',
            },
        ],
        customer: {
            fullName: 'Lê Quốc Bảo',
            phone: '0987654321',
            email: 'quocbao@gmail.com',
            province: 'TP. Đà Nẵng',
            district: 'Quận Sơn Trà',
            ward: 'Phường An Hải Bắc',
            address: '18 Đường Trần Hưng Đạo',
        },
        shippingMethod: 'standard',
        paymentMethod: 'bank',
        subtotal: 1490000,
        discount: 0,
        shippingFee: 0,
        total: 1490000,
        voucherCode: null,
    },
]