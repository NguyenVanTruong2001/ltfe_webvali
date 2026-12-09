export interface StoreInterface {
    id: string
    name: string
    cityCode: string
    cityName: string
    address: string
    hours: string
    phone: string
    phoneRaw: string
}

export const StoresData: StoreInterface[] = [
    {
        id: 'nguyen-hue',
        name: 'Valigo Nguyễn Huệ',
        cityCode: 'hcm',
        cityName: 'TP. Hồ Chí Minh',
        address: '123 Nguyễn Huệ, Phường Bến Nghé, Quận 1',
        hours: '8:00 - 21:30 mỗi ngày',
        phone: '0900 000 001',
        phoneRaw: '0900000001',
    },
    {
        id: 'phu-my-hung',
        name: 'Valigo Phú Mỹ Hưng',
        cityCode: 'hcm',
        cityName: 'TP. Hồ Chí Minh',
        address: '45 Nguyễn Văn Linh, Phường Tân Phong, Quận 7',
        hours: '9:00 - 22:00 mỗi ngày',
        phone: '0900 000 002',
        phoneRaw: '0900000002',
    },
    {
        id: 'thu-duc',
        name: 'Valigo Thủ Đức',
        cityCode: 'hcm',
        cityName: 'TP. Hồ Chí Minh',
        address: '88 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức',
        hours: '8:30 - 21:30 mỗi ngày',
        phone: '0900 000 003',
        phoneRaw: '0900000003',
    },
    {
        id: 'hoan-kiem',
        name: 'Valigo Hoàn Kiếm',
        cityCode: 'hn',
        cityName: 'Hà Nội',
        address: '27 Hàng Bài, Phường Hàng Bài, Quận Hoàn Kiếm',
        hours: '8:30 - 21:30 mỗi ngày',
        phone: '0900 000 004',
        phoneRaw: '0900000004',
    },
    {
        id: 'cau-giay',
        name: 'Valigo Cầu Giấy',
        cityCode: 'hn',
        cityName: 'Hà Nội',
        address: '102 Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy',
        hours: '9:00 - 21:30 mỗi ngày',
        phone: '0900 000 005',
        phoneRaw: '0900000005',
    },
    {
        id: 'hai-chau',
        name: 'Valigo Hải Châu',
        cityCode: 'dn',
        cityName: 'Đà Nẵng',
        address: '56 Nguyễn Văn Linh, Phường Nam Dương, Quận Hải Châu',
        hours: '8:30 - 21:00 mỗi ngày',
        phone: '0900 000 006',
        phoneRaw: '0900000006',
    },
    {
        id: 'ninh-kieu',
        name: 'Valigo Ninh Kiều',
        cityCode: 'ct',
        cityName: 'Cần Thơ',
        address: '15 Hòa Bình, Phường Tân An, Quận Ninh Kiều',
        hours: '8:30 - 21:00 mỗi ngày',
        phone: '0900 000 007',
        phoneRaw: '0900000007',
    },
];