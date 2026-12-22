
import { CalendarDays, Clock3 } from "lucide-react";

type BookingCalendarProps = {
    date: string;
    time: string;
    onDateChange: (date: string) => void;
    onTimeChange: (time: string) => void;
};

export default function BookingCalendar({
    date,
    time,
    onDateChange,
    onTimeChange,
}: BookingCalendarProps) {
    const now = new Date();

    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
    ].join("-");

    return (
        <section className="mx-auto max-w-2xl">
            <div className="mb-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a35d58]">
                    Step 03
                </span>

                <h3 className="mt-2 font-serif text-3xl text-[#302124] sm:text-4xl">
                    When would you like to visit?
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#806d6d]">
                    Choose your preferred appointment date and time.
                </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <label className="rounded-xl border border-[#eadbd5] bg-white p-5">
                    <span className="flex items-center gap-2 text-sm font-semibold text-[#493437]">
                        <CalendarDays size={18} className="text-[#a35d58]" />
                        Preferred date
                    </span>

                    <input
                        type="date"
                        min={today}
                        value={date}
                        onChange={(event) => onDateChange(event.target.value)}
                        className="mt-4 h-12 w-full rounded-lg border border-[#e8d6cf] bg-[#fffaf8] px-3 text-sm text-[#493437] outline-none focus:border-[#a35d58] focus:ring-2 focus:ring-[#a35d58]/10"
                    />
                </label>

                <label className="rounded-xl border border-[#eadbd5] bg-white p-5">
                    <span className="flex items-center gap-2 text-sm font-semibold text-[#493437]">
                        <Clock3 size={18} className="text-[#a35d58]" />
                        Preferred time
                    </span>

                    <input
                        type="time"
                        value={time}
                        onChange={(event) => onTimeChange(event.target.value)}
                        className="mt-4 h-12 w-full rounded-lg border border-[#e8d6cf] bg-[#fffaf8] px-3 text-sm text-[#493437] outline-none focus:border-[#a35d58] focus:ring-2 focus:ring-[#a35d58]/10"
                    />
                </label>
            </div>

            <div className="mt-6 rounded-xl border border-[#eadbd5] bg-[#fdf4f0] p-4">
                <p className="text-sm font-semibold text-[#604044]">
                    Appointment preference
                </p>
                <p className="mt-1 text-xs leading-5 text-[#806d6d]">
                    Your selected date and time are preferences only. The appointment
                    will need to be confirmed against the spa's actual availability.
                </p>
            </div>
        </section>
    );
}
