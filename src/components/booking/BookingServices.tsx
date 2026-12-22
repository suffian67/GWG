
import {
    bookingCategories,
    getPriceLabel,
    type BookingService,
} from "@/data/booking-service";
import { Check, Plus } from "lucide-react";

type BookingServicesProps = {
    selectedServices: BookingService[];
    onToggleService: (service: BookingService) => void;
    activeCategory: string;
    onCategoryChange: (categoryId: string) => void;
};

export default function BookingServices({
    selectedServices,
    onToggleService,
    activeCategory,
    onCategoryChange,
}: BookingServicesProps) {
    const currentCategory = bookingCategories.find(
        (category) => category.id === activeCategory
    );

    return (
        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
            {/* Categories */}
            <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
                {bookingCategories.map((category) => (
                    <button
                        key={category.id}
                        type="button"
                        onClick={() => onCategoryChange(category.id)}
                        className={`shrink-0 rounded-lg px-4 py-3 text-left text-xs font-medium transition ${activeCategory === category.id
                            ? "bg-[#a35d58] text-white"
                            : "bg-white text-[#60494b] hover:bg-[#f5e9e5]"
                            }`}
                    >
                        {category.name}
                    </button>
                ))}
            </nav>

            {/* Treatments */}
            <div className="space-y-3">
                {currentCategory?.services.map((service) => {
                    const selected = selectedServices.some(
                        (item) => item.id === service.id
                    );

                    return (
                        <div
                            key={service.id}
                            className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition ${selected
                                ? "border-[#a35d58] bg-[#fcf1ed]"
                                : "border-[#eadbd5] bg-white"
                                }`}
                        >
                            <div className="min-w-0">
                                <h4 className="text-sm font-semibold text-[#493437]">
                                    {service.name}
                                </h4>

                                {service.duration && (
                                    <p className="mt-1 text-xs text-[#998684]">
                                        {service.duration}
                                    </p>
                                )}

                                <p className="mt-1 text-xs font-medium text-[#a35d58]">
                                    {getPriceLabel(service.pricing)}
                                </p>

                                {service.note && (
                                    <p className="mt-1 text-xs leading-5 text-[#998684]">
                                        {service.note}
                                    </p>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => onToggleService(service)}
                                aria-label={
                                    selected
                                        ? `Remove ${service.name}`
                                        : `Add ${service.name}`
                                }
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${selected
                                    ? "bg-[#a35d58] text-white"
                                    : "border border-[#e8d6cf] text-[#a35d58] hover:bg-[#f5e9e5]"
                                    }`}
                            >
                                {selected ? <Check size={17} /> : <Plus size={17} />}
                            </button>
                        </div>
                    );
                })}

                {!currentCategory?.services.length && (
                    <p className="rounded-xl border border-[#eadbd5] bg-white p-6 text-center text-sm text-[#806d6d]">
                        No treatments available in this category.
                    </p>
                )}
            </div>
        </div>
    );
}
