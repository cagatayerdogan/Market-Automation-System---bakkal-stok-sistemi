"use server"

import { prisma } from "@/lib/prisma"
import { DashboardStats } from "@/types"

export async function getDashboardStats() {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(today.getDate() - 7)

    // Get daily revenue
    const dailySales = await prisma.sale.aggregate({
        where: {
            createdAt: {
                gte: today,
            },
        },
        _sum: {
            totalAmount: true,
        },
    })

    // Get total stock instead of total products
    const totalStock = await prisma.product.aggregate({
        _sum: {
            stock: true,
        }
    })

    // Get low stock count (stock < 10)
    const lowStockCount = await prisma.product.count({
        where: {
            stock: {
                lt: 10,
            },
        },
    })

    // Get new products count
    const newProductsCount = await prisma.product.count({
        where: {
            createdAt: {
                gte: sevenDaysAgo,
            },
        },
    })

    return {
        dailyRevenue: dailySales._sum.totalAmount || 0,
        totalStock: totalStock._sum.stock || 0,
        lowStockCount,
        newProductsCount,
    }
}
