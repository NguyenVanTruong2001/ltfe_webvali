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
                color: 'Bạc Titan',
                size: 'M',
                name: 'Vali Khung Nhôm Cao Cấp Horizon Titan',
                price: 2450000,
                img: 'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                colorHex: '#C0C0C0',
            },
            {
                productId: 7,
                quantity: 1,
                color: 'Đen Trơn',
                size: 'M',
                name: 'Vali Khung Nhôm Cao Cấp Horizon Titan',
                price: 190000,
                img: 'https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                colorHex: '#000000',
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
        subtotal: 2640000,
        discount: 200000,
        shippingFee: 0,
        total: 2440000,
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
                color: 'Xám Titan',
                size: 'L',
                name: 'Vali Khóa Khung Chống Trộm AeroShield Pro',
                price: 3190000,
                img: 'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                colorHex: '#5A5A5A',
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
        subtotal: 3190000,
        discount: 0,
        shippingFee: 0,
        total: 3190000,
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
                color: 'Xanh Pastel',
                size: 'S',
                name: 'Vali Nhựa Dẻo Chống Đập EcoFlow Ultralight',
                price: 1290000,
                img: 'https://images.unsplash.com/photo-1568571959361-3bffbad07499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                colorHex: '#AEC6CF',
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
        subtotal: 2580000,
        discount: 150000,
        shippingFee: 35000,
        total: 2465000,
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
                color: 'Vàng Khủng Long',
                size: 'S',
                name: 'Vali Trẻ Em Hình Thú Cute Zoo Express',
                price: 790000,
                img: 'https://plus.unsplash.com/premium_photo-1679423808722-5eb50d6b7de7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                colorHex: '#FFD700',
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
        subtotal: 790000,
        discount: 0,
        shippingFee: 30000,
        total: 820000,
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
                color: 'Đen Doanh Nhân',
                size: 'M',
                name: 'Vali Vải Dù Cao Cấp Executive Business',
                price: 1850000,
                img: 'https://images.unsplash.com/photo-1564209906116-fb6887675069?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                colorHex: '#0F0F0F',
            },
            {
                productId: 4,
                quantity: 1,
                color: 'Nâu Bò',
                size: 'S',
                name: 'Vali Vải Dù Cao Cấp Executive Business',
                price: 650000,
                img: 'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                colorHex: '#8B4513',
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
        subtotal: 2500000,
        discount: 100000,
        shippingFee: 0,
        total: 2400000,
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
                color: 'Đen Thạch Anh',
                size: 'L',
                name: 'Vali Khung Nhôm Cao Cấp Horizon Titan',
                price: 2450000,
                img: 'https://images.unsplash.com/photo-1673505705680-36437a06ee27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                colorHex: '#1A1A1A',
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
        subtotal: 2450000,
        discount: 0,
        shippingFee: 0,
        total: 2450000,
        voucherCode: null,
    },
]