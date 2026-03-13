"use server"

import { prisma } from "@/lib/prisma"
import { Prisma } from "@prisma/client"
import { Sale, SaleItem } from "@/types"
import { revalidatePath } from "next/cache"

interface CreateSaleData {
    items: {
        productId: string
        quantity: number
        priceAtSale: number
    }[]
    totalAmount: number
    paymentMethod?: string
}

export async function createSale(data: CreateSaleData): Promise<Sale> {
    // Use a transaction to ensure atomicity
    const sale = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        // Create the sale
        const newSale = await tx.sale.create({
            data: {
                totalAmount: data.totalAmount,
                paymentMethod: data.paymentMethod || "NAKIT",
                items: {
                    create: data.items.map((item) => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        priceAtSale: item.priceAtSale,
                    })),
                },
            },
            include: {
                items: true,
            },
        })

        // Decrement stock for each product
        for (const item of data.items) {
            await tx.product.update({
                where: { id: item.productId },
                data: {
                    stock: {
                        decrement: item.quantity,
                    },
                },
            })
        }

        return newSale
    })

    revalidatePath("/")
    revalidatePath("/products")
    revalidatePath("/reports")

    return sale
}

export async function getSales(): Promise<Sale[]> {
    const sales = await prisma.sale.findMany({
        orderBy: {
            createdAt: "desc",
        },
        take: 100, // Limit to last 100 sales
    })
    return sales
}

export async function getDailySales(): Promise<Sale[]> {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const sales = await prisma.sale.findMany({
        where: {
            createdAt: {
                gte: today,
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    })
    return sales
}

export async function getSaleWithItems(id: string) {
    const sale = await prisma.sale.findUnique({
        where: { id },
        include: {
            items: {
                include: {
                    product: true,
                },
            },
        },
    })
    return sale
}
