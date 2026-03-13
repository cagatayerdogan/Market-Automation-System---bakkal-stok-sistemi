"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Package, ShoppingCart, FileText, Store } from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
    { title: "Genel Bakış",   href: "/",        icon: LayoutDashboard },
    { title: "Ürün Yönetimi", href: "/products", icon: Package },
    { title: "Hızlı Satış",   href: "/pos",      icon: ShoppingCart },
    { title: "Raporlar",      href: "/reports",  icon: FileText },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <aside
            className="flex h-full w-64 flex-shrink-0 flex-col"
            style={{ background: "hsl(222, 47%, 9%)" }}
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 shadow-lg shadow-blue-500/30">
                    <Store className="h-5 w-5 text-white" />
                </div>
                <div>
                    <h1 className="text-[15px] font-bold text-white leading-tight">Bakkal Sistemi</h1>
                    <p className="text-[11px] text-white/40 font-medium tracking-wide uppercase">Stok Yönetimi</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-4">
                <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-white/30">
                    Menü
                </p>
                {menuItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-blue-500 text-white shadow-md shadow-blue-500/25"
                                    : "text-white/60 hover:bg-white/8 hover:text-white"
                            )}
                        >
                            <Icon className="h-[18px] w-[18px] flex-shrink-0" />
                            {item.title}
                        </Link>
                    )
                })}
            </nav>

            {/* Footer */}
            <div className="px-4 py-4 border-t border-white/10">
                <div className="rounded-xl bg-white/5 px-4 py-3">
                    <p className="text-xs font-semibold text-white/70">Bakkal Stok Sistemi</p>
                    <p className="text-[11px] text-white/30 mt-0.5">v1.0 • 2026</p>
                </div>
            </div>
        </aside>
    )
}
