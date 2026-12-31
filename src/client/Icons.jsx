import React from 'react'

function Svg({ size = 18, className, children }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function SearchIcon(props) {
  return <Svg {...props}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.2-3.2" /></Svg>
}

export function XIcon(props) {
  return <Svg {...props}><path d="m6 6 12 12M18 6 6 18" /></Svg>
}

export function RefreshIcon(props) {
  return (
    <Svg {...props}>
      <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" />
      <path d="M4 4v4h4" />
      <path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" />
      <path d="M20 20v-4h-4" />
    </Svg>
  )
}

export function DownloadIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 20h16" />
    </Svg>
  )
}

export function CopyIcon(props) {
  return (
    <Svg {...props}>
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
    </Svg>
  )
}

export function MergeIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 5.5h4l4 4.5 4-4.5h4" />
      <path d="M12 10v9" />
      <path d="m8.5 15.5 3.5 3.5 3.5-3.5" />
    </Svg>
  )
}

export function CheckIcon(props) {
  return <Svg {...props}><path d="m5 12.5 4.2 4L19 6.8" /></Svg>
}

export function StarIcon({ filled = false, ...props }) {
  return (
    <Svg {...props}>
      <path
        d="m12 3.7 2.6 5.25 5.8.84-4.2 4.08.99 5.77L12 16.9l-5.19 2.74.99-5.77-4.2-4.08 5.8-.84L12 3.7Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Svg>
  )
}

export function TagIcon(props) {
  return (
    <Svg {...props}>
      <path d="M3.5 11.2V5.5a2 2 0 0 1 2-2h5.7a2 2 0 0 1 1.4.6l7.4 7.4a2 2 0 0 1 0 2.8l-5.7 5.7a2 2 0 0 1-2.8 0l-7.4-7.4a2 2 0 0 1-.6-1.4Z" />
      <circle cx="8.2" cy="8.2" r="1.15" fill="currentColor" stroke="none" />
    </Svg>
  )
}

export function NoteIcon(props) {
  return (
    <Svg {...props}>
      <path d="M5 4h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 16h-7.3l-4.2 3.5V16H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 4Z" />
      <path d="M8 8h8M8 11.5h5" />
    </Svg>
  )
}

export function EyeIcon(props) {
  return (
    <Svg {...props}>
      <path d="M2.4 12c1-1.8 4.4-6.2 9.6-6.2s8.6 4.4 9.6 6.2c.3.6.3 1.4 0 2-1 1.8-4.4 6.2-9.6 6.2s-8.6-4.4-9.6-6.2a2.2 2.2 0 0 1 0-2Z" />
      <circle cx="12" cy="12" r="2.7" />
    </Svg>
  )
}

export function EyeOffIcon(props) {
  return (
    <Svg {...props}>
      <path d="m3 3 18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.1A9.8 9.8 0 0 1 12 4.8c5.2 0 8.6 4.4 9.6 6.2.3.6.3 1.4 0 2-.4.8-1.3 2.1-2.6 3.3" />
      <path d="M6.6 6.7C4.8 8 3.5 9.8 2.4 11c-.3.6-.3 1.4 0 2 1 1.8 4.4 6.2 9.6 6.2 1.4 0 2.7-.3 3.9-.8" />
    </Svg>
  )
}

export function ExternalIcon(props) {
  return (
    <Svg {...props}>
      <path d="M13 5h6v6" />
      <path d="M19 5 10.5 13.5" />
      <path d="M18 14.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.5" />
    </Svg>
  )
}

export function FolderIcon(props) {
  return (
    <Svg {...props}>
      <path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.2l2 2.2H18A2.5 2.5 0 0 1 20.5 9.7v7.8A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5v-10Z" />
    </Svg>
  )
}

export function ChevronDownIcon(props) {
  return <Svg {...props}><path d="m6 9 6 6 6-6" /></Svg>
}

export function ChevronUpIcon(props) {
  return <Svg {...props}><path d="m6 15 6-6 6 6" /></Svg>
}

export function AlertIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3.8 21 19.5H3L12 3.8Z" />
      <path d="M12 9.5v4.3" />
      <circle cx="12" cy="16.7" r=".85" fill="currentColor" stroke="none" />
    </Svg>
  )
}

export function InboxIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 13.5 6.2 5.8A2.5 2.5 0 0 1 8.6 4h6.8a2.5 2.5 0 0 1 2.4 1.8L20 13.5" />
      <path d="M4 13.5v3.3A2.2 2.2 0 0 0 6.2 19h11.6a2.2 2.2 0 0 0 2.2-2.2v-3.3h-5.2a2.9 2.9 0 0 1-5.6 0H4Z" />
    </Svg>
  )
}

export function ClockIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Svg>
  )
}

export function SparkIcon(props) {
  return (
    <Svg {...props}>
      <path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" />
      <path d="M19 15.5 19.6 18l2.4.6-2.4.7-.6 2.2-.7-2.2-2.3-.7 2.3-.6.7-2.5Z" />
    </Svg>
  )
}

export function ArrowLeftIcon(props) {
  return (
    <Svg {...props}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </Svg>
  )
}

export function PlusIcon(props) {
  return <Svg {...props}><path d="M12 5v14M5 12h14" /></Svg>
}

export function EditIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
      <path d="m13.5 6.5 4 4" />
    </Svg>
  )
}

export function TrashIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 7h16" />
      <path d="M9 7V4.5h6V7" />
      <path d="m6.5 7 .8 12.5h9.4L17.5 7" />
      <path d="M10 11v5M14 11v5" />
    </Svg>
  )
}

export function UploadIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 16V4" />
      <path d="m7 9 5-5 5 5" />
      <path d="M4 20h16" />
    </Svg>
  )
}

export function LayersIcon(props) {
  return (
    <Svg {...props}>
      <path d="m12 3.5 8.5 4.4L12 12.3 3.5 7.9 12 3.5Z" />
      <path d="m4.5 12 7.5 3.9 7.5-3.9" />
      <path d="m4.5 16.1 7.5 3.9 7.5-3.9" />
    </Svg>
  )
}

export function FileTextIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6 3.5h7l4.5 4.5v12.5H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5Z" />
      <path d="M13 3.5V8h4.5" />
      <path d="M8.5 12h7M8.5 15.5h7M8.5 19h4" />
    </Svg>
  )
}

export function ShieldIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3.2 19 6v5.7c0 4.2-2.7 7.4-7 9.1-4.3-1.7-7-4.9-7-9.1V6l7-2.8Z" />
      <path d="m8.6 12.2 2.2 2.2 4.6-4.8" />
    </Svg>
  )
}

/** Sidebar icon: a small notebook with a bookmark-like spine. */
export function LibraryIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <rect x="5" y="3.5" width="14" height="17" rx="3.2" />
      <path d="M9 3.5v17" />
      <path d="M12.2 8h4M12.2 11.5h4M12.2 15h2.5" />
    </Svg>
  )
}

/** Sidebar icon: a prompt card with a quotation mark and three lines. */
export function PanelIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <rect x="4" y="3.5" width="16" height="17" rx="3.2" />
      <path d="M8 7.6h4.5M8 11.2h8M8 14.8h8M8 18.2h5" opacity=".9" />
      <path d="M14.8 7.1c.9.2 1.5.9 1.6 1.9" opacity=".7" />
    </Svg>
  )
}
