import { ExternalLink as ExternalLinkIcon } from "lucide-react"
import type { ExternalLink, ExternalLinkType } from "../types/term"

const TYPE_TONES: Record<ExternalLinkType, string> = {
  Docs: "note--blue",
  Reference: "note--green",
  "Q&A": "note--orange",
  Guide: "note--pink",
  Interactive: "note--yellow",
}

function domainOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

export function ExternalLinkCard({ link }: { link: ExternalLink }) {
  return (
    <a
      href={link.url}
      className="link-card slab"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={`link-card-type ${TYPE_TONES[link.type]}`}>{link.type}</span>
      <span className="link-card-body">
        <span className="link-card-title">{link.name}</span>
        <span className="link-card-domain">{domainOf(link.url)}</span>
        <span className="link-card-description">{link.description}</span>
      </span>
      <ExternalLinkIcon size={18} aria-hidden="true" />
      <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  )
}