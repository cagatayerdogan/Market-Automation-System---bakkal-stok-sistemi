import Link from "next/link"
import { getDashboardStats } from "./actions/dashboard"
import { TrendingUp, Package, AlertTriangle, ShoppingCart, Activity, RefreshCw, ArrowRight } from "lucide-react"

export default async function HomePage() {
    const stats = await getDashboardStats()

    const statCards = [
        {
            label: "Bugünkü Satışlar",
            value: `₺${stats.dailyRevenue.toFixed(2)}`,
            sub: "Günlük hasılat",
            icon: TrendingUp,
            color: "emerald",
            bg: "from-emerald-500 to-teal-600",
        },
        {
            label: "Toplam Stok",
            value: stats.totalStock.toLocaleString("tr-TR"),
            sub: "Adet ürün rafta",
            icon: Package,
            color: "blue",
            bg: "from-blue-500 to-indigo-600",
        },
        {
            label: "Kritik Stok",
            value: stats.lowStockCount.toString(),
            sub: "10 adetten az kalan",
            icon: AlertTriangle,
            color: "rose",
            bg: "from-rose-500 to-pink-600",
        },
        {
            label: "Yeni Eklenenler",
            value: stats.newProductsCount.toString(),
            sub: "Son 7 gün içinde",
            icon: Activity,
            color: "violet",
            bg: "from-violet-500 to-purple-600",
        },
    ]

    const quickActions = [
        {
            href: "/pos",
            icon: ShoppingCart,
            label: "Hızlı Satış (POS)",
            desc: "Satış işlemi başlat",
            gradient: "from-blue-500 to-indigo-600",
            primary: true,
        },
        {
            href: "/products/add",
            icon: Package,
            label: "Yeni Ürün Ekle",
            desc: "Kataloğa ürün ekle",
            gradient: "from-slate-700 to-slate-800",
            primary: false,
        },
        {
            href: "/products",
            icon: RefreshCw,
            label: "Stok Güncelle",
            desc: "Ürün bilgilerini düzenle",
            gradient: "from-slate-700 to-slate-800",
            primary: false,
        },
        {
            href: "/reports",
            icon: TrendingUp,
            label: "Raporları Gör",
            desc: "Satış istatistikleri",
            gradient: "from-slate-700 to-slate-800",
            primary: false,
        },
    ]

    return (
        <div className="space-y-10 animate-fade-up">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold text-blue-500 uppercase tracking-widest mb-1">Kontrol Paneli</p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Genel Bakış
                    </h1>
                    <p className="text-slate-500 mt-1.5 text-base">
                        İşletmenizin anlık durumu ve hızlı erişim noktaları
                    </p>
                </div>
                <Link href="/pos">
                    <button className="flex items-center gap-2 h-12 px-7 rounded-2xl font-semibold text-white text-sm shadow-lg shadow-blue-500/30 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition-all active:scale-95">
                        <ShoppingCart className="h-5 w-5" />
                        Satış Ekranını Aç
                        <ArrowRight className="h-4 w-4 ml-1" />
                    </button>
                </Link>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {statCards.map((card) => {
                    const Icon = card.icon
                    return (
                        <div
                            key={card.label}
                            className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-shadow group"
                        >
                            {/* Icon */}
                            <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${card.bg} shadow-lg mb-4`}>
                                <Icon className="h-5 w-5 text-white" />
                            </div>

                            {/* Value */}
                            <p className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                                {card.value}
                            </p>
                            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
                                {card.label}
                            </p>
                            <p className="text-xs text-slate-400 dark:text-slate-600 mt-0.5">
                                {card.sub}
                            </p>

                            {/* Decorative glow */}
                            <div className={`absolute -right-4 -top-4 h-20 w-20 rounded-full bg-gradient-to-br ${card.bg} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
                        </div>
                    )
                })}
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Hızlı Aksiyonlar</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {quickActions.map((action) => {
                        const Icon = action.icon
                        return (
                            <Link key={action.href} href={action.href} className="block group">
                                <div className={`flex flex-col justify-between h-32 rounded-2xl p-5 bg-gradient-to-br ${action.gradient} shadow-sm hover:shadow-lg hover:scale-[1.01] transition-all duration-200 cursor-pointer`}>
                                    <Icon className="h-7 w-7 text-white/80 group-hover:text-white transition-colors" />
                                    <div>
                                        <p className="font-bold text-white text-sm">{action.label}</p>
                                        <p className="text-white/60 text-xs mt-0.5">{action.desc}</p>
                                    </div>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
