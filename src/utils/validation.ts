export const validation = {
  required: (v: string) => v.trim().length > 0,
  minLength: (v: string, n: number) => v.trim().length >= n,
  maxLength: (v: string, n: number) => v.trim().length <= n,
  positiveNumber: (v: string) => {
    const n = parseFloat(v);
    return !isNaN(n) && n > 0;
  },
  positiveInteger: (v: string) => {
    const n = parseInt(v, 10);
    return !isNaN(n) && n > 0 && Number.isInteger(n);
  },
};
