export interface NewsCategoryInterface {
    id: number
    category: string
    topic: string
}

export interface NewsInterface {
    id: number
    category: string
    topic: string
    title: string
    excerpt: string
    releasedDate: string
    readTime: number
}

export const NewsCategory: NewsCategoryInterface[] = [
    {
        id: 1,
        category: "all",
        topic: "Tất cả"
    },
    {
        id: 2,
        category: "size",
        topic: "Chọn size vali"
    },
    {
        id: 3,
        category: "guide",
        topic: "Cẩm nang du lịch"
    },
    {
        id: 4,
        category: "review",
        topic: "Review sản phẩm"
    },
]
export const Newsletter: NewsInterface[] = [
    {
        id: 1,
        category: "size",
        topic: "Chọn size vali",
        title: "Vali size 20, 24 hay 28: chọn thế nào cho đúng chuyến đi",
        excerpt: "Cách tính dung tích theo số ngày đi, hãng bay cho phép xách tay bao nhiêu ký và khi nào nên ký gửi.",
        releasedDate: "01/11/2026",
        readTime: 6
    },
    {
        id: 2,
        category: "guide",
        topic: "Cẩm nang du lịch",
        title: "Checklist xếp vali cho chuyến đi 5 ngày 4 đêm",
        excerpt: "Danh sách đồ cần mang, cách xếp gọn để tiết kiệm chỗ và tránh quá cân khi làm thủ tục bay.",
        releasedDate: "28/10/2026",
        readTime: 5
    },
    {
        id: 3,
        category: "review",
        topic: "Review sản phẩm",
        title: "Đánh giá vali cabin vỏ cứng sau 3 tháng sử dụng",
        excerpt: "Độ bền vỏ, bánh xe và khóa số sau nhiều chuyến bay, kèm ưu nhược điểm thực tế.",
        releasedDate: "24/10/2026",
        readTime: 7
    },
    {
        id: 4,
        category: "size",
        topic: "Chọn size vali",
        title: "Vali nhựa PC và PP khác nhau thế nào",
        excerpt: "So sánh độ bền, trọng lượng và giá để bạn chọn chất liệu phù hợp nhu cầu.",
        releasedDate: "20/10/2026",
        readTime: 4
    },
    {
        id: 5,
        category: "guide",
        topic: "Cẩm nang du lịch",
        title: "Bảo quản vali đúng cách để dùng bền hơn",
        excerpt: "Vệ sinh, cất giữ và xử lý khi bánh xe kẹt hoặc khóa số bị lỗi.",
        releasedDate: "15/10/2026",
        readTime: 4
    },
    {
        id: 6,
        category: "review",
        topic: "Review sản phẩm",
        title: "Balo laptop Dune 14 inch có đáng mua cho dân văn phòng",
        excerpt: "Ngăn chống sốc, độ thoáng lưng và khả năng chống nước qua một tuần đi làm.",
        releasedDate: "09/10/2026",
        readTime: 5
    }
]