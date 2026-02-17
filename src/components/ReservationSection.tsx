"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import { SuccessModal } from "./SuccessModal";
import { cn } from "@/lib/utils";

const petTypes = [
    { value: "kopek", label: "Köpek" },
    { value: "kedi", label: "Kedi" },
    { value: "diger", label: "Diğer" },
];

const services = [
    { value: "makine-trasi", label: "Irka Özel Makina Traşı" },
    { value: "makas-trasi", label: "Irka Özel Makas Traşı" },
    { value: "hijyen-bakimi", label: "Hijyen Bakımı" },
    { value: "kedi-trasi", label: "Kedi Traşı" },
    { value: "banyo", label: "Banyo" },
    { value: "ilacli-banyo", label: "İlaçlı Banyo" },
    { value: "kopek-oteli", label: "Köpek Oteli" },
    { value: "tirnak-pati", label: "Tırnak & Pati Bakımı" },
];

const hours = Array.from({ length: 10 }, (_, i) => {
    const hour = i + 9; // 9'dan başlar 09:00 - 18:00
    // Pad with leading zero
    const hStr = hour < 10 ? `0${hour}` : `${hour}`;
    return { value: `${hStr}:00`, label: `${hStr}:00` };
});

export function ReservationSection() {
    const [date, setDate] = useState<Date>();
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        petType: "",
        service: "",
        time: ""
    });
    const [busySlots, setBusySlots] = useState<string[]>([]);

    useEffect(() => {
        if (date) {
            fetchAvailability(date);
        }
    }, [date]);

    const fetchAvailability = async (selectedDate: Date) => {
        try {
            const formattedDate = format(selectedDate, "yyyy-MM-dd");
            const res = await fetch(`/api/appointment/availability?date=${formattedDate}`);
            if (res.ok) {
                const data = await res.json();
                setBusySlots(data.busySlots || []);
            }
        } catch (error) {
            console.error("Availability fetch error", error);
        }
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        if (!date) {
            alert("Lütfen bir tarih seçiniz.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch("/api/appointment/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    date: format(date, "yyyy-MM-dd"), // Send consistent date format
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Randevu oluşturulamadı");
            }

            setShowSuccess(true);
            // Reset form
            setFormData({
                name: "",
                phone: "",
                email: "",
                petType: "",
                service: "",
                time: ""
            });
            setDate(undefined);

        } catch (error: any) {
            console.error(error);
            alert("Hata: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="iletisim" className="relative overflow-hidden bg-white py-24">
            <SuccessModal isOpen={showSuccess} onClose={() => setShowSuccess(false)} />

            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2">

                    <div className="relative h-full flex flex-col">
                        <div className="relative flex-1 min-h-[500px] overflow-hidden rounded-[2.5rem] shadow-xl">
                            <Image
                                src="/cat.png"
                                alt="Kedi - KEOPS Pet Kuaför"
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-8 flex flex-col justify-end">
                                <h3 className="text-3xl font-bold text-white md:text-4xl leading-tight">
                                    Dostunuz en iyi bakımı hak ediyor.
                                </h3>
                                <p className="mt-3 max-w-xs text-white/90 text-sm">
                                    Profesyonellik ve tutkuyu her aşamada birleştiriyoruz. Hemen randevunuzu oluşturun.
                                </p>
                            </div>
                        </div>
                        {/* Dekoratif Arka Plan */}
                        <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-[3rem] bg-[#076166]/10" />
                    </div>

                    <div className="rounded-[2.5rem] border border-border/40 bg-white p-8 py-12 lg:py-[5.5rem] lg:px-10 shadow-2xl">
                        <h3 className="mb-8 text-2xl font-bold text-foreground text-[#076166]">
                            Rezervasyon Formu
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Ad Soyad</Label>
                                    <Input
                                        id="name"
                                        placeholder="Ad Soyad"
                                        required
                                        value={formData.name}
                                        onChange={(e) => handleInputChange("name", e.target.value)}
                                        className="h-12 focus-visible:ring-[#076166] rounded-xl"
                                        disabled
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Telefon</Label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        placeholder="5xx xxx xx xx"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => handleInputChange("phone", e.target.value)}
                                        className="h-12 focus-visible:ring-[#076166] rounded-xl"
                                        disabled
                                    />
                                </div>
                            </div>

                            {/* Email Alanı - YENİ */}
                            <div className="space-y-1.5">
                                <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">E-posta Adresi</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="ornek@email.com"
                                    required
                                    value={formData.email}
                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                    className="h-12 focus-visible:ring-[#076166] rounded-xl"
                                    disabled
                                />
                            </div>

                            {/* Satır 2: Pet Türü ve Hizmet Seçimi (w-full Eklendi) */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Pet Türü</Label>
                                    <Select
                                        value={formData.petType}
                                        onValueChange={(val) => handleInputChange("petType", val)}
                                        required
                                        disabled
                                    >
                                        <SelectTrigger className="h-12 w-full rounded-xl border-gray-200 focus:ring-[#076166]">
                                            <SelectValue placeholder="Seçiniz" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {petTypes.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Hizmet Seçimi</Label>
                                    <Select
                                        value={formData.service}
                                        onValueChange={(val) => handleInputChange("service", val)}
                                        required
                                        disabled
                                    >
                                        <SelectTrigger className="h-12 w-full rounded-xl border-gray-200 focus:ring-[#076166]">
                                            <SelectValue placeholder="Seçiniz" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {services.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Randevu Tarihi */}
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Randevu Tarihi</Label>
                                <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn(
                                                "h-12 w-full justify-start text-left font-normal focus:ring-[#076166] rounded-xl",
                                                !date && "text-muted-foreground"
                                            )}
                                            disabled
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4 text-[#076166]" />
                                            {date ? (
                                                format(date, "dd/MM/yyyy", { locale: tr })
                                            ) : (
                                                <span>GG/AA/YYYY</span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={(newDate) => {
                                                setDate(newDate);
                                                setIsCalendarOpen(false);
                                                // Reset time on date change to ensure availability check
                                                handleInputChange("time", "");
                                            }}
                                            // disabled={(date) => date < new Date()}
                                            disabled
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            {/* Randevu Saati */}
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Randevu Saati</Label>
                                <Select
                                    value={formData.time}
                                    onValueChange={(val) => handleInputChange("time", val)}
                                    disabled={!date}
                                >
                                    <SelectTrigger className="h-12 w-full rounded-xl border-gray-200 focus:ring-[#076166]">
                                        <SelectValue placeholder={date ? "Saat Seçiniz" : "Önce Tarih Seçiniz"} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {hours.map((h) => (
                                            <SelectItem
                                                key={h.value}
                                                value={h.value}
                                                disabled={busySlots.includes(h.value)}
                                                className={busySlots.includes(h.value) ? "bg-red-50 text-red-300 line-through" : ""}
                                            >
                                                {h.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                disabled={loading}
                                className="mt-4 h-14 w-full bg-[#076166] text-white text-lg font-bold rounded-xl transition-all hover:bg-[#076166]/90 active:scale-[0.98] shadow-lg shadow-[#076166]/10"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        İşleniyor...
                                    </>
                                ) : (
                                    "Rezervasyon Talebi Gönder"
                                )}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
