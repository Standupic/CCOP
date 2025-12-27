export const dateWithoutOffset = (date: Date, endOfDay = false): Date => {
    const tzoffset = new Date().getTimezoneOffset() * 60000;
    const resultDate = new Date(date.getTime() - tzoffset);
    if (endOfDay) resultDate.setUTCHours(23, 59, 59, 999);
    return resultDate;
};
