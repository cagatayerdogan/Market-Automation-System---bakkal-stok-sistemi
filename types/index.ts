export interface Product {
    id: string
    name: string
    barcode: string
    buyingPrice: number
    sellingPrice: number
    stock: number
    category: string
    imageUrl: string | null
    createdAt: Date
    updatedAt: Date
}

export interface Sale {
    id: string
    totalAmount: number
    paymentMethod: string
    createdAt: Date
}

export interface SaleItem {
    id: string
    saleId: string
    productId: string
    quantity: number
    priceAtSale: number
}

export interface CartItem {
    product: Product
    quantity: number
}

export interface DashboardStats {
    dailyRevenue: number
    totalStock: number
    lowStockCount: number
    newProductsCount: number
}
