"use server"

import { prisma } from "@/lib/prisma"
import { Product } from "@/types"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function getProducts(): Promise<Product[]> {
    const products = await prisma.product.findMany({
        orderBy: {
            createdAt: "desc",
        },
    })
    return products
}

export async function getProductById(id: string): Promise<Product | null> {
    const product = await prisma.product.findUnique({
        where: { id },
    })
    return product
}

export async function getProductByBarcode(barcode: string): Promise<Product | null> {
    const product = await prisma.product.findUnique({
        where: { barcode },
    })
    return product
}

export async function createProduct(formData: FormData) {
    const name = formData.get("name") as string
    const barcode = formData.get("barcode") as string
    const buyingPrice = parseFloat(formData.get("buyingPrice") as string)
    const sellingPrice = parseFloat(formData.get("sellingPrice") as string)
    const stock = parseInt(formData.get("stock") as string)
    const category = formData.get("category") as string
    const imageUrl = formData.get("imageUrl") as string

    try {
        await prisma.product.create({
            data: {
                name,
                barcode,
                buyingPrice,
                sellingPrice,
                stock,
                category,
                imageUrl: imageUrl || null,
            },
        })
    } catch (error) {
        console.error("Error creating product:", error)
        throw new Error("Ürün eklenirken hata oluştu. Barkod zaten mevcut olabilir.")
    }

    revalidatePath("/products")
    redirect("/products")
}

export async function updateProduct(id: string, formData: FormData) {
    const name = formData.get("name") as string
    const barcode = formData.get("barcode") as string
    const buyingPrice = parseFloat(formData.get("buyingPrice") as string)
    const sellingPrice = parseFloat(formData.get("sellingPrice") as string)
    const stock = parseInt(formData.get("stock") as string)
    const category = formData.get("category") as string
    const imageUrl = formData.get("imageUrl") as string

    try {
        // Check if barcode exists for another product (excluding current product)
        const existingProduct = await prisma.product.findFirst({
            where: {
                barcode: barcode,
                id: { not: id }
            }
        })

        if (existingProduct) {
            throw new Error("Bu barkod başka bir ürün tarafından kullanılıyor.")
        }

        await prisma.product.update({
            where: { id },
            data: {
                name,
                barcode,
                buyingPrice,
                sellingPrice,
                stock,
                category,
                imageUrl: imageUrl || null,
            },
        })
    } catch (error) {
        console.error("Error updating product:", error)
        if (error instanceof Error) {
            throw error
        }
        throw new Error("Ürün güncellenirken hata oluştu.")
    }

    revalidatePath("/products")
    redirect("/products")
}

export async function deleteProduct(id: string) {
    try {
        await prisma.product.delete({
            where: { id },
        })
        revalidatePath("/products")
    } catch (error: any) {
        console.error("Error deleting product:", error)

        // Check if it's a Prisma Foreign Key Constraint error (P2003)
        if (error.code === "P2003") {
            throw new Error("Bu ürünün geçmiş satış kayıtları olduğu için silinemez. Sadece düzenleyebilirsiniz.")
        }

        throw new Error("Ürün silinirken hata oluştu.")
    }
}
