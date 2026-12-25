const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function getOrdinalSuffix(day: number) {
    // 11th, 12th and 13th are exceptions to the st/nd/rd rule
    if (day >= 11 && day <= 13) return "th";

    switch (day % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
    }
}

// Converts "2026-02-22" to "22nd Feb 2026".
// The string is split rather than passed to new Date(), so the time zone can't shift the day.
export function formatDate(date: string | null) {
    if (!date) return "-";

    const [year, month, day] = date.split("-").map(Number);
    return `${day}${getOrdinalSuffix(day)} ${MONTHS[month - 1]} ${year}`;
}
