import { useState } from "react";
import BookingModal from "./BookingModal";

type BookingTriggerProps = {
    treatment?: string;
    label?: string;
    className?: string;
};

export default function BookingTrigger({
    treatment,
    label = "Book Appointment",
    className = "",
}: BookingTriggerProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className={className}
            >
                {label}
            </button>

            <BookingModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                initialTreatment={treatment}
            />
        </>
    );
}
