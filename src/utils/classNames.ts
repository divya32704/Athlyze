/**
 * Utility function to conditionally join class names
 * @param classes - Array of class names or conditional class names
 * @returns Combined class string
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Get color classes based on risk level
 * @param risk - Risk percentage (0-100)
 * @returns Object with background and text color classes
 */
export function getRiskColorClasses(risk: number) {
  if (risk < 50) {
    return {
      bg: "bg-gradient-to-r from-green-50 to-emerald-50",
      bgHover: "hover:from-green-100 hover:to-emerald-100",
      avatar: "bg-green-600",
      indicator: "bg-green-500",
      text: "text-green-700",
    };
  } else if (risk < 70) {
    return {
      bg: "bg-gradient-to-r from-amber-50 to-yellow-50",
      bgHover: "hover:from-amber-100 hover:to-yellow-100",
      avatar: "bg-amber-600",
      indicator: "bg-amber-500",
      text: "text-amber-700",
    };
  } else {
    return {
      bg: "bg-gradient-to-r from-red-50 to-rose-50",
      bgHover: "hover:from-red-100 hover:to-rose-100",
      avatar: "bg-red-600",
      indicator: "bg-red-500",
      text: "text-red-700",
    };
  }
}
