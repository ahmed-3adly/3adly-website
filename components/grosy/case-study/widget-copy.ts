import type { Lang } from "../catalog";

const en = {
  usual: "Your usual",
  review: "Review order",
  opened: "Your basket opens, ready to pay",
  arrives: "Arrives 6:20 pm",
  packing: "Packing your items",
  ranOut: "ran out. Swap it for",
  cheaper: "less",
  swap: "Swap",
  refund: "Refund it",
  swapped: "Swapped. You pay",
  refunded: "Refunded to how you paid:",
  day: "Sunday",
};

const ar: typeof en = {
  usual: "سلتك المعتادة",
  review: "راجع الطلب",
  opened: "تفتح سلتك جاهزة للدفع",
  arrives: "يصل 6:20 مساءً",
  packing: "نجهّز منتجاتك",
  ranOut: "نفد. هل تستبدله بـ",
  cheaper: "أقل",
  swap: "استبدله",
  refund: "أعد المبلغ",
  swapped: "تم الاستبدال. ستدفع",
  refunded: "أعدنا المبلغ إلى طريقة الدفع نفسها:",
  day: "الأحد",
};

export const WIDGET_COPY: Record<Lang, typeof en> = { en, ar };
