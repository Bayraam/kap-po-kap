const DONATION_INTERVAL_DAYS = 90;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function canDonate(lastDonationDate, today = new Date()) {
    if (!lastDonationDate) {
        return { allowed: true, remainingDays: 0 };
    }
    const last = new Date(lastDonationDate);
    const daysSince = Math.floor((today - last) / MS_PER_DAY);
    const remainingDays = Math.max(0, DONATION_INTERVAL_DAYS - daysSince);
    return { allowed: remainingDays === 0, remainingDays };
}

module.exports = { canDonate, DONATION_INTERVAL_DAYS };