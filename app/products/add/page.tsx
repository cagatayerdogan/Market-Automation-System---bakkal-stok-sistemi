import Link from "next/link"
import { createProduct } from "@/app/actions/products"
import { ArrowLeft, Package, Hash, Tag, Layers, DollarSign, TrendingUp, Image } from "lucide-react"

function FormField({
    id, name, label, icon: Icon, type = "text", placeholder, required = false, step, min, colSpan = 1,
}: {
    id: string; name: string; label: string; icon: any; type?: string;
    placeholder?: string; required?: boolean; step?: string; min?: string; colSpan?: number;
}) {
    return (
        <div className={`space-y-2 ${colSpan === 2 ? "md:col-span-2" : ""}`}>
            <label htmlFor={id} className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                {label} {required && <span className="text-blue-500">*</span>}
            </label>
            <div className="relative">
                <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                    id={id}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    required={required}
                    step={step}
                    min={min}
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition"
                />
            </div>
        </div>
    )
}

export default function AddProductPage() {
    return (
        <div className="space-y-8 animate-fade-up max-w-3xl">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/products">
                    <button className="h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:shadow-sm transition">
                        <ArrowLeft className="h-4 w-4" />
                    </button>
                </Link>
                <div>
                    <p className="text-sm font-semibold text-blue-500 uppercase tracking-widest mb-0.5">Katalog</p>
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Yeni Ürün Ekle</h1>
                </div>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                {/* Card Header */}
                <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
                    <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20">
                        <Package className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                        <p className="font-bold text-slate-900 dark:text-white text-sm">Ürün Bilgileri</p>
                        <p className="text-xs text-slate-400 mt-0.5">Tüm zorunlu alanları doldurun</p>
                    </div>
                </div>

                {/* Form */}
                <form action={createProduct} className="p-6 space-y-6">
                    <div className="grid gap-5 md:grid-cols-2">
                        <FormField id="name" name="name" label="Ürün Adı" icon={Package} placeholder="Örn: Süt 1L" required />
                        <FormField id="barcode" name="barcode" label="Barkod" icon={Hash} placeholder="Örn: 8690123456789" required />
                        <FormField id="category" name="category" label="Kategori" icon={Tag} placeholder="Örn: Süt Ürünleri" required />
                        <FormField id="stock" name="stock" label="Stok Miktarı" icon={Layers} type="number" placeholder="Örn: 50" required min="0" />
                        <FormField id="buyingPrice" name="buyingPrice" label="Alış Fiyatı (₺)" icon={DollarSign} type="number" placeholder="Örn: 10.50" required step="0.01" min="0" />
                        <FormField id="sellingPrice" name="sellingPrice" label="Satış Fiyatı (₺)" icon={TrendingUp} type="number" placeholder="Örn: 15.00" required step="0.01" min="0" />
                        <FormField id="imageUrl" name="imageUrl" label="Resim URL" icon={Image} type="url" placeholder="https://example.com/image.jpg" colSpan={2} />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="submit"
                            className="flex-1 h-12 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-sm shadow-blue-500/25 transition-all active:scale-[0.99]"
                        >
                            Ürünü Kaydet
                        </button>
                        <Link href="/products" className="flex-1">
                            <button
                                type="button"
                                className="w-full h-12 rounded-xl font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                            >
                                İptal
                            </button>
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
