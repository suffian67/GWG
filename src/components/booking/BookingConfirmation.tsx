
import { CalendarDays, Clock3, Mail, Phone, UserRound, Sparkles } from "lucide-react";
import {
    getPriceLabel,
    type BookingService,
} from "@/data/booking-service";

type CustomerDetails = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
};

type BookingConfirmationProps = {
    customer: CustomerDetails;
    selectedServices: BookingService[];
    preferredDate: string;
    preferredTime: string;
    total: number;
    hasVariablePricing: boolean;
};

export default function BookingConfirmation({
    customer,
    selectedServices,
    preferredDate,
    preferredTime,
    total,
    hasVariablePricing,
}: BookingConfirmationProps) {
    const formattedDate = preferredDate
        ? new Date(`${preferredDate}T12:00:00`).toLocaleDateString(
            "en-CA",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
            }
        )
        : "Not selected";

    const formattedTime = preferredTime
        ? new Date(`2000-01-01T${preferredTime}`).toLocaleTimeString(
            "en-CA",
            { hour: "numeric", minute: "2-digit" }
        )
        : "Not selected";

    return (
        <section className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f5e9e5]">
                    <Sparkles size={27} className="text-[#a35d58]" />
                </div>

                <span className="mt-5 block text-xs font-semibold uppercase tracking-[0.2em] text-[#a35d58]">
                    Step 04
                </span>

                <h3 className="mt-2 font-serif text-3xl text-[#302124] sm:text-4xl">
                    Review your request
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#806d6d]">
                    Please check your details and treatment selections before
                    proceeding.
                </p>
            </div>

            <div className="space-y-5">
                <div className="rounded-xl border border-[#eadbd5] bg-white p-5">
                    <h4 className="mb-4 text-sm font-semibold text-[#493437]">
                        Your details
                    </h4>

                    <div className="space-y-3 text-sm text-[#806d6d]">
                        <p className="flex items-center gap-3">
                            <UserRound size={17} className="text-[#a35d58]" />
                            {customer.firstName} {customer.lastName}
                        </p>
                        <p className="flex items-center gap-3 break-all">
                            <Mail size={17} className="shrink-0 text-[#a35d58]" />
                            {customer.email}
                        </p>
                        <p className="flex items-center gap-3">
                            <Phone size={17} className="text-[#a35d58]" />
                            {customer.phone}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-[#eadbd5] bg-white p-5">
                    <h4 className="mb-4 text-sm font-semibold text-[#493437]">
                        Selected treatments
                    </h4>

                    <div className="space-y-4">
                        {selectedServices.map((service) => (
                            <div
                                key={service.id}
                                className="flex items-start justify-between gap-4"
                            >
                                <div>
                                    <p className="text-sm font-medium text-[#493437]">
                                        {service.name}
                                    </p>
                                    {service.duration && (
                                        <p className="mt-1 text-xs text-[#998684]">
                                            {service.duration}
                                        </p>
                                    )}
                                </div>

                                <span className="shrink-0 text-sm font-medium text-[#a35d58]">
                                    {getPriceLabel(service.pricing)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 border-t border-[#eadbd5] pt-4">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold text-[#493437]">
                                Estimated total
                            </span>
                            <span className="text-lg font-semibold text-[#a35d58]">
                                {hasVariablePricing
                                    ? `From $${total.toFixed(2)}`
                                    : `$${total.toFixed(2)}`}
                            </span>
                        </div>
                        <p className="mt-2 text-xs text-[#998684]">
                            Final pricing may vary depending on treatment
                            requirements.
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-[#eadbd5] bg-white p-5">
                    <h4 className="mb-4 text-sm font-semibold text-[#493437]">
                        Preferred appointment
                    </h4>

                    <div className="space-y-3 text-sm text-[#806d6d]">
                        <p className="flex items-center gap-3">
                            <CalendarDays size={17} className="text-[#a35d58]" />
                            {formattedDate}
                        </p>
                        <p className="flex items-center gap-3">
                            <Clock3 size={17} className="text-[#a35d58]" />
                            {formattedTime}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-[#eadbd5] bg-[#fdf4f0] p-4">
                    <p className="text-sm font-semibold text-[#604044]">
                        Appointment confirmation
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#806d6d]">
                        Your selected date and time are preferences, not a
                        confirmed appointment. The spa will need to verify
                        availability and confirm your booking.
                    </p>
                </div>
            </div>
        </section>
    );
}
