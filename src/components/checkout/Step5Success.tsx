"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle, Search, Home, MessageCircle, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { formatRupiah, cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface Step5Props {
  order: {
    orderId: string;
    code: string;
    game?: string;
    itemName?: string;
    gameUserId?: string;
    gameZoneId?: string;
    robuxAmount?: number;
    totalPrice: number;
    robloxUsername?: string;
  };
  adminWhatsapp?: string;
}

export function Step5Success({ order, adminWhatsapp = "" }: Step5Props) {
  const [copied, setCopied] = useState(false);

  const accountText = order.gameZoneId
    ? `${order.gameUserId || order.robloxUsername} (Zone: ${order.gameZoneId})`
    : (order.gameUserId || order.robloxUsername || "-");

  const itemText = order.itemName || (order.robuxAmount ? `${order.robuxAmount.toLocaleString("id-ID")} Robux` : "-");
  const gameLabel = order.game ? order.game.toUpperCase() : "ROBLOX";

  const normalizedWa = adminWhatsapp.replace(/[^\d]/g, "").replace(/^0/, "62");
  const waMessage = [
    "Halo Admin My Velora, saya sudah bayar dan unggah bukti transfer:",
    "",
    `• Kode Cek Status: ${order.code}`,
    `• Game: ${gameLabel}`,
    `• ID Akun: ${accountText}`,
    `• Paket: ${itemText}`,
    `• Total Bayar: ${formatRupiah(order.totalPrice)}`,
    "",
    "Mohon dicek dan kirimkan Order ID pesanan saya untuk cek status. Terima kasih!",
  ].join("\n");

  const waHref = normalizedWa
    ? `https://wa.me/${normalizedWa}?text=${encodeURIComponent(waMessage)}`
    : "";

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(order.code);
      setCopied(true);
      toast.success("Kode Cek Status disalin!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Gagal menyalin kode.");
    }
  };

  const rows = [
    { label: "Game", value: gameLabel },
    { label: "Akun / Player ID", value: accountText },
    { label: "Paket Item", value: itemText },
    { label: "Total dibayar", value: formatRupiah(order.totalPrice) },
  ];

  return (
    <div className="py-4 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF0F5] border border-[#FA3890]/50 text-[#FA3890] shadow-xs">
        <CheckCircle className="h-8 w-8" aria-hidden="true" />
      </span>

      <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#47023B] font-heading">
        Pembayaran &amp; Bukti Transfer Diterima
      </h3>
      <p className="mt-1.5 text-sm text-[#6E3B65] max-w-md mx-auto leading-relaxed">
        Terima kasih sudah melakukan pembayaran! Kirimkan <strong className="text-[#47023B]">Kode Cek Status</strong> di bawah ini ke Admin WhatsApp untuk mendapatkan <strong className="text-[#47023B]">Order ID</strong> pelacakan pesanan Anda.
      </p>

      {/* Highlighted Kode Cek Status Box */}
      <div className="mx-auto mt-5 max-w-md rounded-xl border-2 border-[#FA3890]/45 bg-[#FAF0F5] p-4 shadow-xs">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6E3B65]">
          Kode Cek Status Anda
        </span>
        <div className="mt-2 flex items-center justify-center gap-2.5">
          <code className="rounded-lg border border-[#EAD6E0] bg-white px-4 py-2 font-mono text-xl font-extrabold tracking-widest text-[#47023B]">
            {order.code}
          </code>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#EAD6E0] bg-white px-3 text-xs font-bold text-[#47023B] hover:bg-[#F5D5E3]/50 transition-colors cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4 text-[#FA3890]" />}
            {copied ? "Tersalin" : "Salin"}
          </button>
        </div>
      </div>

      <dl className="mx-auto mt-4 max-w-md divide-y divide-[#EAD6E0] rounded-xl border border-[#EAD6E0] bg-[#FBF7F4] px-4 text-left shadow-xs">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4 py-2.5 text-sm">
            <dt className="text-[#6E3B65]">{r.label}</dt>
            <dd className="text-right font-medium text-[#47023B]">{r.value}</dd>
          </div>
        ))}
      </dl>

      {waHref && (
        <div className="mx-auto mt-5 max-w-md rounded-xl border border-[#EAD6E0] bg-[#FAF0F5] p-4 text-center shadow-xs">
          <p className="text-xs sm:text-sm text-[#47023B] leading-relaxed font-medium">
            Klik tombol di bawah untuk mengirimkan <strong>Kode Cek Status</strong> ke Admin WhatsApp. Admin akan memberikan <strong>Order ID</strong> Anda untuk dicek di halaman Lacak Order.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants(),
              "mt-3 w-full sm:w-auto bg-[#47023B] hover:bg-[#5E074F] text-white font-bold shadow-xs"
            )}
          >
            <MessageCircle className="h-4 w-4" /> Kirim Kode Cek ke Admin WA
          </a>
        </div>
      )}

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/cek-order"
          prefetch={false}
          className={cn(
            buttonVariants({ variant: waHref ? "outline" : "default" }),
            waHref
              ? "border-[#EAD6E0] bg-white text-[#47023B] hover:bg-[#FAF0F5]"
              : "bg-[#47023B] hover:bg-[#5E074F] text-white font-bold shadow-xs"
          )}
        >
          <Search className="h-4 w-4" /> Sudah dapat Order ID? Cek Status
        </Link>
        <Link
          href="/"
          prefetch={false}
          className={cn(buttonVariants({ variant: "outline" }), "border-[#EAD6E0] bg-white text-[#47023B] hover:bg-[#FAF0F5]")}
        >
          <Home className="h-4 w-4" /> Kembali ke beranda
        </Link>
      </div>
    </div>
  );
}
