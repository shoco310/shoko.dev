/** Policy change history (public.policy_changes). Append-only once published. */
export interface EvidenceRef {
  label: string
  url?: string
}

export interface PolicyDiff {
  label: string
  before: string
  after: string
}

/** A change as shown on the site (ChangeEntry). */
export interface PolicyChange {
  /** Stable slug, e.g. '2026-09-27-research-data' */
  id: string
  date: string
  summary: string
  reason?: string
  evidence?: EvidenceRef[]
  relatedIssues?: number[]
  diffs?: PolicyDiff[]
  commits?: string[]
  /** Slug of the change this one corrects */
  corrects?: string
  /**
   * Set by foldCorrections on an original record: its published corrections,
   * oldest first. The record itself then shows the corrected content.
   */
  corrections?: CorrectionNote[]
}

/** One correction folded into the record it corrects. */
export interface CorrectionNote {
  /** change_date of the correction record */
  date: string
  /** Labels of the fields the correction changed, e.g. ['変えた理由'] */
  fields: string[]
  /** The content as it stood before this correction */
  before: { summary: string; reason?: string; evidence?: EvidenceRef[]; commits?: string[]; scope: string[] }
}

export interface PolicyChangeRow {
  id: string
  slug: string
  change_date: string
  policy_slugs: string[]
  summary: string
  reason: string | null
  evidence: EvidenceRef[]
  diffs: PolicyDiff[]
  related_issues: number[]
  commits: string[]
  corrects: string | null
  visibility: 'draft' | 'published' | 'withdrawn'
  published_at: string | null
  updated_at: string
}

export const PUBLIC_CHANGE_COLUMNS =
  'id, slug, change_date, policy_slugs, summary, reason, evidence, diffs, related_issues, commits, corrects, visibility, published_at, updated_at'

export const POLICY_SLUGS = ['education', 'work', 'childcare', 'civic'] as const

/** Map rows to the display shape; `corrects` (uuid) becomes the original's slug. */
export function rowsToChanges(rows: PolicyChangeRow[]): { change: PolicyChange; slugs: string[] }[] {
  const slugById = new Map(rows.map(r => [r.id, r.slug]))
  return rows.map(r => ({
    slugs: r.policy_slugs,
    change: {
      id: r.slug,
      date: r.change_date,
      summary: r.summary,
      reason: r.reason ?? undefined,
      evidence: r.evidence?.length ? r.evidence : undefined,
      diffs: r.diffs?.length ? r.diffs : undefined,
      relatedIssues: r.related_issues?.length ? r.related_issues : undefined,
      commits: r.commits?.length ? r.commits : undefined,
      corrects: r.corrects ? slugById.get(r.corrects) : undefined,
    },
  }))
}

type Entry = { change: PolicyChange; slugs: string[] }

const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null)

/**
 * Show corrections inside the record they correct, instead of as separate
 * entries in the timeline. Nothing is rewritten in the database (records stay
 * append-only): the original keeps its date and id, shows the latest
 * corrected content, and lists each correction with what it changed and the
 * wording before it. A correction whose original is not in the list (e.g.
 * withdrawn) stays a separate entry. Input and output: newest first.
 */
export function foldCorrections(list: Entry[]): Entry[] {
  const byId = new Map(list.map(e => [e.change.id, e]))
  const rootOf = (e: Entry): Entry | null => {
    let cur = e
    const seen = new Set<string>()
    while (cur.change.corrects && byId.has(cur.change.corrects) && !seen.has(cur.change.id)) {
      seen.add(cur.change.id)
      cur = byId.get(cur.change.corrects)!
    }
    return cur === e ? null : cur
  }
  const chains = new Map<string, Entry[]>()
  const folded = new Set<string>()
  for (const e of list) {
    const root = rootOf(e)
    if (!root) continue
    folded.add(e.change.id)
    chains.set(root.change.id, [...(chains.get(root.change.id) ?? []), e])
  }
  return list
    .filter(e => !folded.has(e.change.id))
    .map(root => {
      const fixes = (chains.get(root.change.id) ?? []).slice().sort((a, b) => a.change.date.localeCompare(b.change.date))
      if (fixes.length === 0) return root
      let prev = root
      const notes: CorrectionNote[] = []
      for (const fix of fixes) {
        const next: Entry = {
          slugs: fix.slugs,
          change: { ...fix.change, commits: fix.change.commits ?? prev.change.commits },
        }
        const fields = [
          !same(prev.change.summary, next.change.summary) && '変更内容',
          !same(prev.slugs, next.slugs) && '対象',
          !same(prev.change.reason, next.change.reason) && '変えた理由',
          !same(prev.change.evidence, next.change.evidence) && '根拠にした資料・データ',
          !same(prev.change.relatedIssues, next.change.relatedIssues) && 'きっかけになった市民の声',
          !same(prev.change.diffs, next.change.diffs) && '変更前・変更後',
          !same(prev.change.commits, next.change.commits) && '記録',
        ].filter(Boolean) as string[]
        notes.push({
          date: fix.change.date,
          fields,
          before: {
            summary: prev.change.summary,
            reason: prev.change.reason,
            evidence: prev.change.evidence,
            commits: prev.change.commits,
            scope: prev.slugs,
          },
        })
        prev = next
      }
      return {
        slugs: prev.slugs,
        change: { ...prev.change, id: root.change.id, date: root.change.date, corrects: undefined, corrections: notes },
      }
    })
}
