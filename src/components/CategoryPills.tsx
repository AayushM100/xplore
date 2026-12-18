import { Check } from "lucide-react"
import type { Category } from "../types/term"
import { getStickyTone } from "../utils/stickyTone"

const CATEGORIES: Category[] = [
  "Frontend",
  "Backend",
  "Networking",
  "DevOps",
  "AI & Data",
  "Core CS",
]

interface CategoryPillsProps {
  selected: Category | "All"
  onSelect: (selection: Category | "All") => void
}

export function CategoryPills({ selected, onSelect }: CategoryPillsProps) {
  const options: Array<Category | "All"> = ["All", ...CATEGORIES]

  return (
    <div className="category-pills" role="group" aria-label="Filter terms by category">
      {options.map(option => {
        const isSelected = option === selected
        const tone = option === "All" ? "yellow" : getStickyTone(option)

        return (
          <button
            key={option}
            type="button"
            className={`pill${isSelected ? ` pill--selected note--${tone}` : ""}`}
            aria-pressed={isSelected}
            onClick={() => onSelect(option)}
          >
            {isSelected && <Check size={14} aria-hidden="true" />}
            {option === "All" ? "All" : option}
          </button>
        )
      })}
    </div>
  )
}