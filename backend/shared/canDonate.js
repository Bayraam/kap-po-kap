const DONATION_INTERVAL_DAYS = 90;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toUtcMidnight(dateInput) {
    if (typeof dateInput === 'string') {
        const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateInput.trim());
        if (match) {
            return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
        }
    }
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) {
        return null;
    }
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

function canDonate(lastDonationDate, today = new Date()) {
    if (!lastDonationDate) {
        return { allowed: true, remainingDays: 0 };
    }
    const lastUtc = toUtcMidnight(lastDonationDate);
    const todayUtc = toUtcMidnight(today);
    if (lastUtc === null || todayUtc === null) {
        return { allowed: false, remainingDays: DONATION_INTERVAL_DAYS };
    }
    const daysSince = Math.floor((todayUtc - lastUtc) / MS_PER_DAY);
    const remainingDays = Math.max(0, DONATION_INTERVAL_DAYS - daysSince);
    return { allowed: remainingDays === 0, remainingDays };
}

module.exports = { canDonate, DONATION_INTERVAL_DAYS };