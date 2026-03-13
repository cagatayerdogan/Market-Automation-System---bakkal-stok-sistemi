"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { getProducts, deleteProduct } from "../actions/products"
import { Product } from "@/types"
import { Plus, Pencil, Trash2, Search, ArrowUpDown, Package, AlertTriangle, ChevronUp, ChevronDown } from "lucide-react"

type SortOption = "name-asc" | "name-desc" | "price-asc" | "price-desc" | "stock-asc"

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedCategory, setSelectedCategory] = useState<string>("Tümü")
    const [sortOption, setSortOption] = useState<SortOption>("name-asc")
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => { loadProducts() }, [])

    async function loadProducts() {
        setIsLoading(true)
        try {
            const data = await getProducts()
            setProducts(data)
        } catch (error) {
            console.error("Error loading products:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const categories = useMemo(() => {
        const unique = Array.from(new Set(products.map(p => p.category)))
        return ["Tümü", ...unique.sort()]
    }, [products])

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products]
        if (searchQuery) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.barcode.includes(searchQuery)
            )
        }
        if (selectedCategory && selectedCategory !== "Tümü") {
            result = result.filter(p => p.category === selectedCategory)
        }
        switch (sortOption) {
            case "name-asc":   result.sort((a, b) => a.name.localeCompare(b.name, 'tr')); break
            case "name-desc":  result.sort((a, b) => b.name.localeCompare(a.name, 'tr')); break
            case "price-asc":  result.sort((a, b) => a.sellingPrice - b.sellingPrice); break
            case "price-desc": result.sort((a, b) => b.sellingPrice - a.sellingPrice); break
            case "stock-asc":  result.sort((a, b) => a.stock - b.stock); break
        }
        return result
    }, [products, searchQuery, selectedCategory, sortOption])

    async function handleDelete(id: string) {
        if (confirm("Bu ürünü silmek istediğinizden emin misiniz?")) {
            try {
                await deleteProduct(id)
                await loadProducts()
            } catch (error: any) {
                alert(error.message || "Ürün silinirken hata oluştu.")
            }
        }
    }

    function toggleSort(field: "name" | "price" | "stock") {
        const map: Record<string, SortOption> = {
            "name-asc": "name-desc", "name-desc": "name-asc",
            "price-asc": "price-desc", "price-desc": "price-asc",
            "stock-asc": "name-asc",
        }
        if (sortOption.startsWith(field)) {
            setSortOption(map[sortOption] || `${field}-asc` as SortOption)
        } else {
            setSortOption(`${field}-asc` as SortOption)
        }
    }

    function SortIcon({ field }: { field: string }) {
        if (!sortOption.startsWith(field)) return <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />
        return sortOption.endsWith("-asc")
            ? <ChevronUp className="h-3.5 w-3.5 text-blue-500" />
            : <ChevronDown className="h-3.5 w-3.5 text-blue-500" />
    }

    return (
        <div className="space-y-8 animate-fade-up">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold text-blue-500 uppercase tracking-widest mb-1">Katalog</p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Ürün Yönetimi
                    </h1>
                    <p className="text-slate-500 mt-1.5">
                        Ürünleri görüntüle, ekle, düzenle ve stok takibi yap
                    </p>
                </div>
                <Link href="/products/add">
                    <button className="flex items-center gap-2 h-12 px-6 rounded-2xl font-semibold text-white text-sm shadow-lg shadow-blue-500/25 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition-all active:scale-95">
                        <Plus className="h-5 w-5" />
                        Yeni Ürün Ekle
                    </button>
                </Link>
            </div>

            {/* Toolbar */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm p-4 space-y-4">
                <div className="flex flex-col md:flex-row gap-3">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Ürün adı veya barkod ile arayın..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition"
                        />
                    </div>

                    {/* Sort */}
                    <div className="relative md:w-52">
                        <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value as SortOption)}
                            className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 appearance-none cursor-pointer transition"
                        >
                            <option value="name-asc">İsim: A → Z</option>
                            <option value="name-desc">İsim: Z → A</option>
                            <option value="price-asc">Fiyat: Artan</option>
                            <option value="price-desc">Fiyat: Azalan</option>
                            <option value="stock-asc">Stok: Azdan Çoğa</option>
                        </select>
                    </div>
                </div>

                {/* Category pills */}
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`h-8 px-4 rounded-full text-xs font-semibold transition-all ${
                                selectedCategory === cat
                                    ? "bg-blue-500 text-white shadow-sm shadow-blue-500/30"
                                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <p className="text-xs text-slate-400">
                    <span className="font-bold text-blue-500">{filteredAndSortedProducts.length}</span> ürün gösteriliyor
                    {filteredAndSortedProducts.length !== products.length && ` (${products.length} toplam)`}
                </p>
            </div>

            {/* Table */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-800">
                            <th className="text-left px-5 py-4 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider w-[35%]">
                                <button className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition" onClick={() => toggleSort("name")}>
                                    Ürün Bilgisi <SortIcon field="name" />
                                </button>
                            </th>
                            <th className="text-left px-5 py-4 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">Barkod</th>
                            <th className="text-left px-5 py-4 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">Kategori</th>
                            <th className="text-right px-5 py-4 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                                <button className="flex items-center gap-1.5 ml-auto hover:text-slate-900 dark:hover:text-white transition" onClick={() => toggleSort("price")}>
                                    Satış Fiyatı <SortIcon field="price" />
                                </button>
                            </th>
                            <th className="text-center px-5 py-4 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                                <button className="flex items-center gap-1.5 mx-auto hover:text-slate-900 dark:hover:text-white transition" onClick={() => toggleSort("stock")}>
                                    <SortIcon field="stock" /> Stok
                                </button>
                            </th>
                            <th className="px-5 py-4 w-24"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                        {isLoading ? (
                            <tr>
                                <td colSpan={6} className="py-24 text-center">
                                    <div className="flex flex-col items-center gap-3 text-slate-400">
                                        <div className="h-8 w-8 rounded-full border-[3px] border-blue-200 border-t-blue-500 animate-spin" />
                                        <span className="text-sm">Ürünler yükleniyor...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : filteredAndSortedProducts.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="py-24 text-center">
                                    <div className="flex flex-col items-center gap-3 text-slate-400">
                                        <Search className="h-12 w-12 opacity-20" />
                                        <span className="font-semibold text-slate-500">
                                            {products.length === 0 ? "Henüz ürün eklenmemiş." : "Sonuç bulunamadı."}
                                        </span>
                                        {products.length === 0 && (
                                            <Link href="/products/add" className="text-sm text-blue-500 hover:underline">
                                                İlk ürünü ekle →
                                            </Link>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredAndSortedProducts.map((product) => (
                                <tr key={product.id} className="group hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 flex-shrink-0 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                                                <Package className="h-4 w-4 text-blue-500" />
                                            </div>
                                            <span className="font-semibold text-slate-900 dark:text-white line-clamp-1">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 font-mono text-xs text-slate-400">{product.barcode}</td>
                                    <td className="px-5 py-4">
                                        <span className="inline-flex items-center h-6 px-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium">
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                            ₺{product.sellingPrice.toFixed(2)}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-center">
                                        {product.stock === 0 ? (
                                            <span className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 text-xs font-semibold">
                                                <AlertTriangle className="h-3 w-3" /> Tükendi
                                            </span>
                                        ) : product.stock < 10 ? (
                                            <span className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-semibold">
                                                <AlertTriangle className="h-3 w-3" /> {product.stock} Adet
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {product.stock} Adet
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Link href={`/products/edit/${product.id}`}>
                                                <button className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-400 hover:text-blue-500 transition">
                                                    <Pencil className="h-3.5 w-3.5" />
                                                </button>
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/20 text-slate-400 hover:text-rose-500 transition"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
