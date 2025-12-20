export const dateWithoutOffset = (date: Date): Date => {
    const tzoffset = new Date().getTimezoneOffset() * 60000;
    return new Date(date.getTime() - tzoffset);
};
