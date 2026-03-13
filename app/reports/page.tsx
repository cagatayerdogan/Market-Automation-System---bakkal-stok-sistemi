import { getSales, getDailySales } from "../actions/sales"
import { TrendingUp, FileText, ShoppingBag, Calendar } from "lucide-react"

export default async function ReportsPage() {
    const allSales = await getSales()
    const dailySales = await getDailySales()

    const dailyTotal = dailySales.reduce((sum, sale) => sum + sale.totalAmount, 0)
    const totalRevenue = allSales.reduce((sum, sale) => sum + sale.totalAmount, 0)

    return (
        <div className="space-y-10 animate-fade-up">
            {/* Header */}
            <div>
                <p className="text-sm font-semibold text-blue-500 uppercase tracking-widest mb-1">Analiz</p>
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">Raporlar</h1>
                <p className="text-slate-500 mt-1.5">Satış geçmişi ve günlük istatistikler</p>
            </div>

            {/* Summary Cards */}
            <div className="grid gap-5 md:grid-cols-2">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-6 text-white shadow-lg shadow-blue-500/25">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-semibold text-blue-100">Günlük Toplam (Z Raporu)</p>
                            <p className="text-4xl font-black tracking-tight mt-2">₺{dailyTotal.toFixed(2)}</p>
                            <p className="text-sm text-blue-200 mt-1">{dailySales.length} satış işlemi</p>
                        </div>
                        <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-white/20">
                            <Calendar className="h-6 w-6" />
                        </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-lg shadow-emerald-500/25">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-semibold text-emerald-100">Toplam Ciro</p>
                            <p className="text-4xl font-black tracking-tight mt-2">₺{totalRevenue.toFixed(2)}</p>
                            <p className="text-sm text-emerald-200 mt-1">{allSales.length} satış işlemi (tüm zamanlar)</p>
                        </div>
                        <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-white/20">
                            <TrendingUp className="h-6 w-6" />
                        </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
                </div>
            </div>

            {/* Daily Sales Table */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
                    <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20">
                        <Calendar className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                        <p className="font-bold text-slate-900 dark:text-white text-sm">Bugünkü Satışlar</p>
                        <p className="text-xs text-slate-400">Anlık güncellenen satış listesi</p>
                    </div>
                </div>
                <SalesTable sales={dailySales} emptyMessage="Bugün henüz satış yapılmamış." />
            </div>

            {/* All-time Sales Table */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
                    <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
                        <FileText className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                        <p className="font-bold text-slate-900 dark:text-white text-sm">Satış Geçmişi</p>
                        <p className="text-xs text-slate-400">Son 100 satış işlemi</p>
                    </div>
                </div>
                <SalesTable sales={allSales} emptyMessage="Henüz satış yapılmamış." />
            </div>
        </div>
    )
}

function SalesTable({ sales, emptyMessage }: { sales: any[]; emptyMessage: string }) {
    return (
        <table className="w-full text-sm">
            <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                    <th className="text-left px-6 py-3.5 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">Tarih / Saat</th>
                    <th className="text-right px-6 py-3.5 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">Tutar</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {sales.length === 0 ? (
                    <tr>
                        <td colSpan={2} className="py-16 text-center">
                            <div className="flex flex-col items-center gap-2 text-slate-400">
                                <ShoppingBag className="h-10 w-10 opacity-20" />
                                <span className="text-sm">{emptyMessage}</span>
                            </div>
                        </td>
                    </tr>
                ) : (
                    sales.map((sale) => (
                        <tr key={sale.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                                        <ShoppingBag className="h-4 w-4 text-slate-400" />
                                    </div>
                                    <span className="text-slate-600 dark:text-slate-300">
                                        {new Date(sale.createdAt).toLocaleString("tr-TR")}
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                    ₺{sale.totalAmount.toFixed(2)}
                                </span>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )
}
