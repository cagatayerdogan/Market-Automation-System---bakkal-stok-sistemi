"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import { getProducts, getProductByBarcode } from "../actions/products"
import { createSale } from "../actions/sales"
import { Product, CartItem } from "@/types"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Search, ShoppingCart, Trash2, Plus, Minus, ArrowUpDown, CreditCard, Banknote, Clock, Package, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"

type SortOption = "name-asc" | "name-desc" | "price-asc" | "price-desc" | "stock-asc"

export default function POSPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [cart, setCart] = useState<CartItem[]>([])
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedCategory, setSelectedCategory] = useState<string>("Tümü")
    const [sortOption, setSortOption] = useState<SortOption>("name-asc")
    const [showReceipt, setShowReceipt] = useState(false)
    const [lastSale, setLastSale] = useState<any>(null)
    const [isProcessing, setIsProcessing] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState<string>("NAKIT")
    const searchInputRef = useRef<HTMLInputElement>(null)
    const router = useRouter()

    useEffect(() => {
        loadProducts()
        searchInputRef.current?.focus()
    }, [])

    async function loadProducts() {
        const data = await getProducts()
        setProducts(data)
    }

    async function handleSearch(query: string) {
        setSearchQuery(query)
        if (query && /^\d+$/.test(query)) {
            const product = await getProductByBarcode(query)
            if (product && product.stock > 0) {
                addToCart(product)
                setSearchQuery("")
            }
        }
    }

    function addToCart(product: Product) {
        const existingItem = cart.find((item) => item.product.id === product.id)
        if (existingItem) {
            if (existingItem.quantity < product.stock) {
                setCart(cart.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ))
            }
        } else {
            setCart([...cart, { product, quantity: 1 }])
        }
    }

    function removeFromCart(productId: string) {
        setCart(cart.filter((item) => item.product.id !== productId))
    }

    function updateQuantity(productId: string, delta: number) {
        setCart(
            cart.map((item) => {
                if (item.product.id === productId) {
                    const newQuantity = item.quantity + delta
                    if (newQuantity <= 0) return null as any
                    if (newQuantity > item.product.stock) return item
                    return { ...item, quantity: newQuantity }
                }
                return item
            }).filter((item): item is CartItem => item !== null)
        )
    }

    const totalAmount = cart.reduce((sum, item) => sum + item.product.sellingPrice * item.quantity, 0)
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

    async function handleCheckout() {
        if (cart.length === 0) return
        setIsProcessing(true)
        try {
            const saleData = {
                items: cart.map((item) => ({
                    productId: item.product.id,
                    quantity: item.quantity,
                    priceAtSale: item.product.sellingPrice,
                })),
                totalAmount,
                paymentMethod,
            }
            const sale = await createSale(saleData)
            setLastSale({ ...sale, items: cart, paymentMethod })
            setCart([])
            setPaymentMethod("NAKIT")
            setShowReceipt(true)
            await loadProducts()
        } catch (error) {
            alert("Satış işlemi sırasında hata oluştu!")
        } finally {
            setIsProcessing(false)
        }
    }

    const categories = useMemo(() => {
        const unique = Array.from(new Set(products.map((p) => p.category)))
        return ["Tümü", ...unique.sort()]
    }, [products])

    const filteredProducts = useMemo(() => {
        let result = [...products]
        if (searchQuery) {
            result = result.filter((p) =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.barcode.includes(searchQuery)
            )
        }
        if (selectedCategory && selectedCategory !== "Tümü") {
            result = result.filter((p) => p.category === selectedCategory)
        }
        switch (sortOption) {
            case "name-asc":   result.sort((a, b) => a.name.localeCompare(b.name, "tr")); break
            case "name-desc":  result.sort((a, b) => b.name.localeCompare(a.name, "tr")); break
            case "price-asc":  result.sort((a, b) => a.sellingPrice - b.sellingPrice); break
            case "price-desc": result.sort((a, b) => b.sellingPrice - a.sellingPrice); break
            case "stock-asc":  result.sort((a, b) => a.stock - b.stock); break
        }
        return result
    }, [products, searchQuery, selectedCategory, sortOption])

    const paymentOptions = [
        { value: "NAKIT",       label: "Nakit",       icon: Banknote,   color: "emerald" },
        { value: "KREDİ KARTI", label: "Kredi Kartı", icon: CreditCard, color: "blue"    },
        { value: "VERESİYE",    label: "Veresiye",    icon: Clock,      color: "amber"   },
    ]

    return (
        <div className="space-y-6 animate-fade-up">
            {/* Header */}
            <div>
                <p className="text-sm font-semibold text-blue-500 uppercase tracking-widest mb-1">Satış</p>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Hızlı Satış Ekranı</h1>
                <p className="text-slate-500 mt-0.5 text-sm">Barkod okutun veya ürün seçin</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                {/* Left — Products */}
                <div className="space-y-4">
                    {/* Search bar */}
                    <div className="flex gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Barkod okutun veya ürün adı yazın..."
                                value={searchQuery}
                                onChange={(e) => handleSearch(e.target.value)}
                                className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition shadow-sm"
                            />
                        </div>
                        <div className="relative w-48">
                            <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            <select
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value as SortOption)}
                                className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 appearance-none cursor-pointer shadow-sm transition"
                            >
                                <option value="name-asc">A → Z</option>
                                <option value="name-desc">Z → A</option>
                                <option value="price-asc">Fiyat ↑</option>
                                <option value="price-desc">Fiyat ↓</option>
                                <option value="stock-asc">Stok ↑</option>
                            </select>
                        </div>
                    </div>

                    {/* Category Tabs */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`h-8 px-4 rounded-full text-xs font-semibold transition-all ${
                                    selectedCategory === cat
                                        ? "bg-blue-500 text-white shadow-sm shadow-blue-500/30"
                                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 hover:border-blue-300 hover:text-blue-500"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Product Grid */}
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredProducts.map((product) => {
                            const outOfStock = product.stock === 0
                            const inCart = cart.find((i) => i.product.id === product.id)
                            return (
                                <button
                                    key={product.id}
                                    disabled={outOfStock}
                                    onClick={() => !outOfStock && addToCart(product)}
                                    className={`relative text-left rounded-2xl border p-4 transition-all duration-200 ${
                                        outOfStock
                                            ? "opacity-50 cursor-not-allowed bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800"
                                            : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-blue-400 hover:shadow-md hover:shadow-blue-500/10 active:scale-[0.98] shadow-sm"
                                    } ${inCart ? "ring-2 ring-blue-400 border-transparent" : ""}`}
                                >
                                    {product.imageUrl ? (
                                        <img src={product.imageUrl} alt={product.name} className="w-full h-24 object-cover rounded-xl mb-3" />
                                    ) : (
                                        <div className="w-full h-16 rounded-xl bg-blue-50 dark:bg-blue-900/10 flex items-center justify-center mb-3">
                                            <Package className="h-7 w-7 text-blue-400" />
                                        </div>
                                    )}
                                    <p className="font-semibold text-slate-900 dark:text-white text-sm leading-tight line-clamp-2">{product.name}</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{product.category}</p>
                                    <div className="flex items-center justify-between mt-3">
                                        <span className="font-black text-blue-600 dark:text-blue-400">₺{product.sellingPrice.toFixed(2)}</span>
                                        {outOfStock ? (
                                            <span className="text-xs font-semibold text-rose-500 bg-rose-50 dark:bg-rose-900/20 px-2 py-0.5 rounded-full">Tükendi</span>
                                        ) : (
                                            <span className="text-xs font-semibold text-slate-400">{product.stock} adet</span>
                                        )}
                                    </div>
                                    {inCart && (
                                        <div className="absolute top-3 right-3 h-5 w-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow">
                                            {inCart.quantity}
                                        </div>
                                    )}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Right — Cart */}
                <div className="lg:sticky lg:top-6 space-y-0">
                    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
                        {/* Cart Header */}
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-2">
                                <ShoppingCart className="h-5 w-5 text-slate-500" />
                                <span className="font-bold text-slate-900 dark:text-white text-sm">Sepet</span>
                            </div>
                            {cart.length > 0 && (
                                <span className="h-6 px-2.5 flex items-center rounded-full bg-blue-500 text-white text-xs font-bold">
                                    {totalItems} ürün
                                </span>
                            )}
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto max-h-[320px] px-3 py-3 space-y-2">
                            {cart.length === 0 ? (
                                <div className="py-14 text-center flex flex-col items-center gap-2 text-slate-300 dark:text-slate-600">
                                    <ShoppingCart className="h-10 w-10" />
                                    <p className="text-sm">Sepet boş</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.product.id} className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 px-3 py-2.5">
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-slate-900 dark:text-white text-xs leading-tight line-clamp-1">{item.product.name}</p>
                                            <p className="text-xs text-slate-400 mt-0.5">₺{(item.product.sellingPrice * item.quantity).toFixed(2)}</p>
                                        </div>
                                        <div className="flex items-center gap-1 flex-shrink-0">
                                            <button onClick={() => updateQuantity(item.product.id, -1)} className="h-6 w-6 flex items-center justify-center rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-500 hover:text-slate-900 dark:hover:text-white transition">
                                                <Minus className="h-3 w-3" />
                                            </button>
                                            <span className="w-7 text-center text-xs font-bold text-slate-900 dark:text-white">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.product.id, 1)} className="h-6 w-6 flex items-center justify-center rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-500 hover:text-slate-900 dark:hover:text-white transition">
                                                <Plus className="h-3 w-3" />
                                            </button>
                                            <button onClick={() => removeFromCart(item.product.id)} className="h-6 w-6 flex items-center justify-center rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition ml-1">
                                                <Trash2 className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Checkout Section */}
                        {cart.length > 0 && (
                            <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-4 space-y-4">
                                {/* Payment Method */}
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Ödeme Yöntemi</p>
                                    <div className="grid grid-cols-3 gap-2">
                                        {paymentOptions.map((opt) => {
                                            const Icon = opt.icon
                                            const isSelected = paymentMethod === opt.value
                                            return (
                                                <button
                                                    key={opt.value}
                                                    onClick={() => setPaymentMethod(opt.value)}
                                                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-xs font-semibold transition-all ${
                                                        isSelected
                                                            ? opt.color === "emerald"
                                                                ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400"
                                                                : opt.color === "blue"
                                                                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400"
                                                                : "border-amber-500 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400"
                                                            : "border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-300"
                                                    }`}
                                                >
                                                    <Icon className="h-4 w-4" />
                                                    {opt.label}
                                                </button>
                                            )
                                        })}
                                    </div>
                                </div>

                                {/* Total */}
                                <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-slate-800">
                                    <span className="font-semibold text-slate-500 text-sm">Toplam</span>
                                    <span className="text-2xl font-black text-slate-900 dark:text-white">₺{totalAmount.toFixed(2)}</span>
                                </div>

                                {/* Checkout Button */}
                                <button
                                    onClick={handleCheckout}
                                    disabled={isProcessing}
                                    className="w-full h-12 rounded-xl font-bold text-white text-sm bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-md shadow-emerald-500/25 transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {isProcessing ? (
                                        <>
                                            <div className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                                            İşleniyor...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle className="h-5 w-5" />
                                            Satışı Tamamla
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Receipt Dialog */}
            <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
                <DialogContent className="max-w-sm p-0 overflow-hidden rounded-2xl border-none shadow-2xl">
                    <DialogTitle className="sr-only">Satış Fişi</DialogTitle>
                    {lastSale && (
                        <div className="bg-white font-mono text-black p-6 space-y-4">
                            <div className="text-center space-y-1">
                                <div className="flex items-center justify-center mb-3">
                                    <div className="h-12 w-12 rounded-2xl bg-emerald-500 flex items-center justify-center">
                                        <CheckCircle className="h-7 w-7 text-white" />
                                    </div>
                                </div>
                                <h2 className="text-base font-bold tracking-wider">MAHALLE BAKKALI</h2>
                                <p className="text-xs text-slate-500">{new Date(lastSale.createdAt).toLocaleString("tr-TR")}</p>
                            </div>

                            <div className="border-t border-dashed border-slate-300 my-2" />

                            <div className="space-y-1.5 text-xs">
                                {lastSale.items.map((item: CartItem) => (
                                    <div key={item.product.id} className="flex justify-between">
                                        <span className="truncate mr-2">{item.product.name} x{item.quantity}</span>
                                        <span className="font-semibold flex-shrink-0">₺{(item.product.sellingPrice * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-dashed border-slate-300 my-2" />

                            <div className="space-y-1">
                                <div className="flex justify-between font-bold text-sm">
                                    <span>TOPLAM</span>
                                    <span>₺{lastSale.totalAmount.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-xs text-slate-500">
                                    <span>Ödeme</span>
                                    <span>{lastSale.paymentMethod}</span>
                                </div>
                            </div>

                            <div className="border-t border-dashed border-slate-300 my-2" />

                            <div className="text-center text-xs text-slate-400">
                                <p>Bizi tercih ettiğiniz için</p>
                                <p className="font-bold text-slate-700">TEŞEKKÜR EDERİZ!</p>
                                <p className="mt-2 text-[10px]">FİŞ NO: {lastSale.id.slice(-8).toUpperCase()}</p>
                            </div>

                            <button
                                className="w-full h-11 rounded-xl font-bold text-white bg-emerald-500 hover:bg-emerald-600 transition mt-2"
                                onClick={() => { setShowReceipt(false); searchInputRef.current?.focus() }}
                            >
                                Tamam
                            </button>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    )
}
