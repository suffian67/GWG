import { useEffect, useState } from "react";
import {
    X,
    UserRound,
    Sparkles,
    CalendarDays,
    Check,
    ChevronRight,
    ChevronLeft,
} from "lucide-react";

import BookingCalendar from "./BookingCalendar";
import BookingServices from "./BookingServices";

import {
    bookingCategories,
    type BookingService,
    getPriceLabel,
} from "@/data/booking-service";
import BookingConfirmation from "./BookingConfirmation";


type BookingModalProps = {
    isOpen: boolean;
    onClose: () => void;
    initialTreatment?: string;
};

type CustomerDetails = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
};

const steps = [
    { label: "Your Details", icon: UserRound },
    { label: "Treatments", icon: Sparkles },
    { label: "Date & Time", icon: CalendarDays },
    { label: "Confirmation", icon: Check },
];

export default function BookingModal({
    isOpen,
    onClose,
    initialTreatment,
}: BookingModalProps) {
    const [step, setStep] = useState(0);
    const [preferredDate, setPreferredDate] = useState("");
    const [preferredTime, setPreferredTime] = useState("");
    const [customer, setCustomer] = useState<CustomerDetails>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    });

    const [selectedServices, setSelectedServices] = useState<BookingService[]>(
        []
    );

    const [activeCategory, setActiveCategory] = useState(
        bookingCategories[0]?.id ?? ""
    );

    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) return;

        document.body.style.overflow = "hidden";

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, onClose]);

    useEffect(() => {
        if (!isOpen) return;

        setStep(0);
        setError("");
        setPreferredDate("");
        setPreferredTime("");

        if (initialTreatment) {
            const match = bookingCategories
                .flatMap((category) => category.services)
                .find((service) => service.id === initialTreatment);

            setSelectedServices(match ? [match] : []);

            if (match) {
                setActiveCategory(match.category);
            }
        } else {
            setSelectedServices([]);
            setActiveCategory(bookingCategories[0]?.id ?? "");
        }
    }, [isOpen, initialTreatment]);

    if (!isOpen) return null;

    const updateCustomer = (field: keyof CustomerDetails, value: string) => {
        setCustomer((previous) => ({ ...previous, [field]: value }));
        setError("");
    };

    const toggleService = (service: BookingService) => {
        setSelectedServices((previous) =>
            previous.some((item) => item.id === service.id)
                ? previous.filter((item) => item.id !== service.id)
                : [...previous, service]
        );
    };

    const fixedTotal = selectedServices.reduce((total, service) => {
        return service.pricing.type === "fixed"
            ? total + service.pricing.amount
            : total;
    }, 0);

    const hasVariablePricing = selectedServices.some(
        (service) => service.pricing.type !== "fixed"
    );

    const continueStep = () => {
        if (step === 0) {
            if (
                !customer.firstName.trim() ||
                !customer.lastName.trim() ||
                !customer.email.trim() ||
                !customer.phone.trim()
            ) {
                setError("Please complete all fields before continuing.");
                return;
            }

            if (!/^\S+@\S+\.\S+$/.test(customer.email)) {
                setError("Please enter a valid email address.");
                return;
            }
        }

        if (step === 1 && selectedServices.length === 0) {
            setError("Please select at least one treatment.");
            return;
        }

        if (step === 2 && (!preferredDate || !preferredTime)) {
            setError("Please select your preferred date and time.");
            return;
        }

        setError("");
        setStep((previous) => Math.min(previous + 1, 3));
    };


    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#211719]/65 p-0 backdrop-blur-sm sm:p-5"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="booking-title"
                className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden bg-[#fffaf8] shadow-2xl sm:h-[min(850px,94vh)] sm:rounded-2xl"
            >
                {/* Header */}
                <header className="relative flex items-center justify-between border-b border-[#eadbd5] px-5 py-4 sm:px-8">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
                            Go With The Glow
                        </p>
                        <h2
                            id="booking-title"
                            className="mt-1 font-serif text-2xl text-[#302124] sm:text-3xl"
                        >
                            Book Your Appointment
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close booking"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eadbd5] text-[#60494b] transition hover:bg-[#f5e9e5]"
                    >
                        <X size={19} />
                    </button>
                </header>

                {/* Progress */}
                <div className="border-b border-[#eadbd5] bg-white px-4 py-4 sm:px-8">
                    <div className="mx-auto flex max-w-3xl items-center justify-between">
                        {steps.map((item, index) => {
                            const Icon = item.icon;
                            const active = index === step;
                            const completed = index < step;

                            return (
                                <div
                                    key={item.label}
                                    className="flex flex-1 items-center last:flex-none"
                                >
                                    <div className="flex flex-col items-center gap-2">
                                        <div
                                            className={`flex h-9 w-9 items-center justify-center rounded-full transition ${completed
                                                ? "bg-[#a35d58] text-white"
                                                : active
                                                    ? "border border-[#a35d58] bg-[#f8e9e4] text-[#a35d58]"
                                                    : "border border-[#eadbd5] bg-white text-[#a99691]"
                                                }`}
                                        >
                                            {completed ? <Check size={16} /> : <Icon size={16} />}
                                        </div>

                                        <span
                                            className={`hidden text-[10px] font-medium sm:block ${active || completed
                                                ? "text-[#604044]"
                                                : "text-[#a99691]"
                                                }`}
                                        >
                                            {item.label}
                                        </span>
                                    </div>

                                    {index !== steps.length - 1 && (
                                        <div
                                            className={`mx-2 mb-5 h-px flex-1 sm:mx-4 ${completed ? "bg-[#a35d58]" : "bg-[#eadbd5]"
                                                }`}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Main content */}
                <main className="flex-1 overflow-y-auto px-5 py-6 sm:px-10 sm:py-8">
                    {step === 0 && (
                        <section className="mx-auto max-w-2xl">
                            <div className="mb-7">
                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a35d58]">
                                    Step 01
                                </span>
                                <h3 className="mt-2 font-serif text-3xl text-[#302124] sm:text-4xl">
                                    Let's get to know you
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-[#806d6d]">
                                    Enter your details so we can prepare for your appointment.
                                </p>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                {(
                                    [
                                        ["firstName", "First Name", "Enter your first name"],
                                        ["lastName", "Last Name", "Enter your last name"],
                                        ["email", "Email Address", "you@example.com"],
                                        ["phone", "Phone Number", "+1 (___) ___-____"],
                                    ] as const
                                ).map(([field, label, placeholder]) => (
                                    <label key={field} className="block">
                                        <span className="mb-2 block text-xs font-semibold text-[#513c3e]">
                                            {label}
                                        </span>
                                        <input
                                            type={
                                                field === "email"
                                                    ? "email"
                                                    : field === "phone"
                                                        ? "tel"
                                                        : "text"
                                            }
                                            value={customer[field]}
                                            onChange={(event) =>
                                                updateCustomer(field, event.target.value)
                                            }
                                            placeholder={placeholder}
                                            className="h-12 w-full rounded-lg border border-[#e8d6cf] bg-white px-4 text-sm text-[#302124] outline-none transition placeholder:text-[#b7a5a0] focus:border-[#a35d58] focus:ring-2 focus:ring-[#a35d58]/10"
                                        />
                                    </label>
                                ))}
                            </div>

                            <p className="mt-6 text-xs leading-5 text-[#998684]">
                                Your information will be used to assist with your appointment
                                request.
                            </p>
                        </section>
                    )}

                    {step === 1 && (
                        <section>
                            <div className="mb-7">
                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a35d58]">
                                    Step 02
                                </span>
                                <h3 className="mt-2 font-serif text-3xl text-[#302124] sm:text-4xl">
                                    Choose your treatments
                                </h3>
                                <p className="mt-2 text-sm text-[#806d6d]">
                                    Select the treatments you'd like to book.
                                </p>
                            </div>

                            <BookingServices
                                selectedServices={selectedServices}
                                onToggleService={toggleService}
                                activeCategory={activeCategory}
                                onCategoryChange={setActiveCategory}
                            />
                        </section>
                    )}

                    {step === 2 && (
                        <BookingCalendar
                            date={preferredDate}
                            time={preferredTime}
                            onDateChange={setPreferredDate}
                            onTimeChange={setPreferredTime}
                        />
                    )}

                    {step === 3 && (
                        <BookingConfirmation
                            customer={customer}
                            selectedServices={selectedServices}
                            preferredDate={preferredDate}
                            preferredTime={preferredTime}
                            total={fixedTotal}
                            hasVariablePricing={hasVariablePricing}
                        />
                    )}

                    {error && (
                        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                            {error}
                        </p>
                    )}
                </main>

                {/* Footer */}
                <footer className="border-t border-[#eadbd5] bg-white px-5 py-4 sm:px-8">
                    <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            {step === 1 && selectedServices.length > 0 ? (
                                <>
                                    <p className="text-xs text-[#806d6d]">
                                        {selectedServices.length} treatment
                                        {selectedServices.length > 1 ? "s" : ""} selected
                                    </p>
                                    <p className="mt-1 text-lg font-semibold text-[#493437]">
                                        {hasVariablePricing
                                            ? `From $${fixedTotal} CAD + pricing to confirm`
                                            : `$${fixedTotal} CAD`}
                                    </p>
                                </>
                            ) : (
                                <p className="text-xs text-[#998684]">
                                    Go With The Glow Med Spa
                                </p>
                            )}
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            {step > 0 && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setError("");
                                        setStep((previous) => Math.max(previous - 1, 0));
                                    }}
                                    className="flex h-11 items-center gap-2 rounded-lg border border-[#e8d6cf] px-4 text-sm font-medium text-[#60494b] transition hover:bg-[#fcf1ed]"
                                >
                                    <ChevronLeft size={16} />
                                    Back
                                </button>
                            )}

                            {step < 2 && (
                                <button
                                    type="button"
                                    onClick={continueStep}
                                    className="flex h-11 items-center gap-2 rounded-lg bg-[#a35d58] px-6 text-sm font-semibold text-white transition hover:bg-[#884b48]"
                                >
                                    Continue
                                    <ChevronRight size={16} />
                                </button>
                            )}

                            {step === 2 && (
                                <button
                                    type="button"
                                    onClick={continueStep}
                                    className="flex h-11 items-center gap-2 rounded-lg bg-[#a35d58] px-6 text-sm font-semibold text-white transition hover:bg-[#884b48]"
                                >
                                    Review Details
                                    <ChevronRight size={16} />
                                </button>
                            )}

                            {step === 3 ? (
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="rounded-full bg-[#a35d58] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#874b47]"
                                >
                                    Close
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={continueStep}
                                    className="rounded-full bg-[#a35d58] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#874b47]"
                                >
                                    {step === 2 ? "Review Details" : "Continue"}
                                </button>
                            )}
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}
