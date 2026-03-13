import Link from "next/link"
import { notFound } from "next/navigation"
import { getProductById, updateProduct } from "@/app/actions/products"
import { ArrowLeft, Package, Hash, Tag, Layers, DollarSign, TrendingUp, Image } from "lucide-react"

function FormField({
    id, name, label, icon: Icon, type = "text", placeholder, required = false,
    step, min, colSpan = 1, defaultValue,
}: {
    id: string; name: string; label: string; icon: any; type?: string;
    placeholder?: string; required?: boolean; step?: string; min?: string;
    colSpan?: number; defaultValue?: string | number;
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
                    defaultValue={defaultValue}
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition"
                />
            </div>
        </div>
    )
}

export default async function EditProductPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const product = await getProductById(id)

    if (!product) notFound()

    const updateProductWithId = updateProduct.bind(null, id)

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
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Ürün Düzenle</h1>
                    <p className="text-slate-400 text-sm mt-0.5">{product.name}</p>
                </div>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                {/* Card Header */}
                <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
                    <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-900/20">
                        <Package className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                        <p className="font-bold text-slate-900 dark:text-white text-sm">Ürün Bilgilerini Güncelle</p>
                        <p className="text-xs text-slate-400 mt-0.5">Değiştirmek istediğiniz alanları güncelleyin</p>
                    </div>
                </div>

                {/* Form */}
                <form action={updateProductWithId} className="p-6 space-y-6">
                    <div className="grid gap-5 md:grid-cols-2">
                        <FormField id="name" name="name" label="Ürün Adı" icon={Package} required defaultValue={product.name} />
                        <FormField id="barcode" name="barcode" label="Barkod" icon={Hash} required defaultValue={product.barcode} />
                        <FormField id="category" name="category" label="Kategori" icon={Tag} required defaultValue={product.category} />
                        <FormField id="stock" name="stock" label="Stok Miktarı" icon={Layers} type="number" required min="0" defaultValue={product.stock} />
                        <FormField id="buyingPrice" name="buyingPrice" label="Alış Fiyatı (₺)" icon={DollarSign} type="number" required step="0.01" min="0" defaultValue={product.buyingPrice} />
                        <FormField id="sellingPrice" name="sellingPrice" label="Satış Fiyatı (₺)" icon={TrendingUp} type="number" required step="0.01" min="0" defaultValue={product.sellingPrice} />
                        <FormField id="imageUrl" name="imageUrl" label="Resim URL" icon={Image} type="url" colSpan={2} defaultValue={product.imageUrl || ""} />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="submit"
                            className="flex-1 h-12 rounded-xl font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-sm shadow-amber-500/25 transition-all active:scale-[0.99]"
                        >
                            Değişiklikleri Kaydet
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
