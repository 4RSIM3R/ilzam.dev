import type { ComponentType, ReactNode } from "react";
import {
  BookOpenIcon,
  BriefcaseIcon,
  Building2Icon,
  CalendarDaysIcon,
  CalendarIcon,
  ChartColumnIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ConciergeBellIcon,
  ContactIcon,
  DownloadIcon,
  GiftIcon,
  GlobeIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  MessageSquareIcon,
  MessageSquareQuoteIcon,
  MoreHorizontalIcon,
  NewspaperIcon,
  PackageSearchIcon,
  PanelLeftIcon,
  PercentIcon,
  PlusIcon,
  ScrollTextIcon,
  SettingsIcon,
  ShieldCheckIcon,
  TicketIcon,
  Undo2Icon,
  UsersIcon,
  WalletIcon,
  WrenchIcon,
} from "lucide-react";
import { formatIdr, type PropertyContext } from "@/lib/guestay";
import { cn } from "@/lib/utils";

/*
 * The staff side, copied from the real backoffice (resources/js in the Guestay
 * app): the same sidebar, page panels, buttons, badges and tables, at their real
 * size. The stage scales them down. The backoffice is English only, so these
 * screens are too. Rooms, rate plans and add-ons come from the app's seeders;
 * guests and amounts are made up but agree with each other.
 */

export const BOOKING = { code: "K7QM4XRP", guest: "Rina Kusuma" };

// The property a prospect sees in the backoffice: theirs, or the demo resort.
const propertyLabel = (property: PropertyContext) => (property.custom ? property.name : "Resor Tebing Ubud");

const PANEL = "flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-xs";

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

const BADGE: Record<BadgeVariant, string> = {
  default: "border-transparent bg-primary text-primary-foreground",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  destructive: "border-transparent bg-destructive text-white",
  outline: "text-foreground",
};

function Badge({ variant = "default", className, children }: { variant?: BadgeVariant; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex w-fit items-center justify-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap", BADGE[variant], className)}>
      {children}
    </span>
  );
}

type BtnVariant = "default" | "outline" | "ghost";
type BtnSize = "default" | "sm" | "icon";

const BTN: Record<BtnVariant, string> = {
  default: "bg-primary text-primary-foreground",
  outline: "border bg-background",
  ghost: "",
};

const BTN_SIZE: Record<BtnSize, string> = {
  default: "h-9 px-4",
  sm: "h-8 px-3",
  icon: "size-9",
};

function Btn({ variant = "default", size = "default", className, children }: { variant?: BtnVariant; size?: BtnSize; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap", BTN[variant], BTN_SIZE[size], className)}>
      {children}
    </span>
  );
}

function Field({ label, hint, className, children }: { label: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-sm font-medium">{label}</span>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function Control({ icon = "select", className, children }: { icon?: "select" | "date" | "none"; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex h-9 items-center justify-between gap-2 rounded-md border border-input px-3 text-sm whitespace-nowrap", className)}>
      <span className="truncate">{children}</span>
      {icon === "select" && <ChevronDownIcon className="size-4 shrink-0 opacity-50" />}
      {icon === "date" && <CalendarIcon className="size-4 shrink-0" />}
    </div>
  );
}

function PageHeader({ title, description, right }: { title: string; description: string; right?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {right}
    </div>
  );
}

function Table({ head, align = [], children }: { head: string[]; align?: ("left" | "right")[]; children: ReactNode }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b">
          {head.map((cell, i) => (
            <th key={i} className={cn("h-10 px-2 align-middle font-medium whitespace-nowrap", align[i] === "right" ? "text-right" : "text-left")}>
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="[&_tr:last-child]:border-0">{children}</tbody>
    </table>
  );
}

function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <tr className={cn("border-b", className)}>{children}</tr>;
}

function Cell({ children, className }: { children?: ReactNode; className?: string }) {
  return <td className={cn("p-2 align-middle whitespace-nowrap", className)}>{children}</td>;
}

function SectionTitle({ children, count }: { children: ReactNode; count?: number }) {
  return (
    <h2 className="text-lg font-semibold tracking-tight">
      {children} {count !== undefined && <span className="text-sm font-normal text-muted-foreground">({count})</span>}
    </h2>
  );
}

type Icon = ComponentType<{ className?: string }>;

const NAV: { label: string; items: [string, Icon][] }[] = [
  { label: "Menu", items: [["Dashboard", LayoutDashboardIcon]] },
  {
    label: "Operations",
    items: [
      ["Front Desk", ConciergeBellIcon],
      ["Payments", WalletIcon],
      ["Refunds", Undo2Icon],
      ["Requests", MessageSquareIcon],
      ["Maintenance", WrenchIcon],
      ["Lost and found", PackageSearchIcon],
      ["Guests", ContactIcon],
    ],
  },
  {
    label: "Setup",
    items: [
      ["Properties", Building2Icon],
      ["Rate Calendar", CalendarDaysIcon],
      ["Add-ons", TicketIcon],
    ],
  },
  {
    label: "Website",
    items: [
      ["Website", GlobeIcon],
      ["Blog", NewspaperIcon],
      ["Promo Codes", PercentIcon],
      ["Gift Vouchers", GiftIcon],
      ["Reviews", MessageSquareQuoteIcon],
    ],
  },
  {
    label: "Accounting",
    items: [
      ["Reports", ChartColumnIcon],
      ["Companies", BriefcaseIcon],
      ["Chart of Accounts", BookOpenIcon],
    ],
  },
  {
    label: "Administration",
    items: [
      ["Users", UsersIcon],
      ["Roles", ShieldCheckIcon],
      ["Permissions", KeyRoundIcon],
      ["Settings", SettingsIcon],
      ["Activity Log", ScrollTextIcon],
    ],
  },
];

// The real app shell: a white sidebar (or its icon-only collapsed state) and a
// thin header. The real logo slot shows the company's mark; here it says Guestay.
export function AppShell({
  property,
  active,
  collapsed = false,
  children,
}: {
  property: PropertyContext;
  active: string;
  collapsed?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full bg-background text-foreground">
      <aside className={cn("flex shrink-0 flex-col overflow-hidden border-r bg-sidebar", collapsed ? "w-12" : "w-64")}>
        <div className="p-2">
          <div className={cn("flex h-12 items-center gap-2 rounded-md", collapsed ? "justify-center" : "p-2")}>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">G</span>
            {!collapsed && (
              <span className="ml-1 grid flex-1 text-left text-sm">
                <span className="truncate leading-tight font-semibold">Guestay</span>
                <span className="truncate text-xs text-muted-foreground">{property.name}</span>
              </span>
            )}
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
          {NAV.map((group) => (
            <div key={group.label} className="flex flex-col p-2">
              {!collapsed && (
                <p className="flex h-8 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70">{group.label}</p>
              )}
              <div className="flex flex-col gap-1">
                {group.items.map(([label, ItemIcon]) => (
                  <span
                    key={label}
                    className={cn(
                      "flex h-8 items-center gap-2 rounded-md text-sm",
                      collapsed ? "justify-center" : "p-2",
                      label === active && "bg-sidebar-accent font-medium",
                    )}
                  >
                    <ItemIcon className="size-4 shrink-0" />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="p-2">
          <div className={cn("flex h-12 items-center gap-2 rounded-md", collapsed ? "justify-center" : "p-2")}>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-sm text-black">A</span>
            {!collapsed && (
              <>
                <span className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Administrator</span>
                  <span className="truncate text-xs text-muted-foreground">admin@{property.domain}</span>
                </span>
                <ChevronsUpDownIcon className="ml-auto size-4" />
              </>
            )}
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex shrink-0 items-center gap-2 border-b px-6 py-3">
          <span className="flex size-7 items-center justify-center">
            <PanelLeftIcon className="size-4" />
          </span>
          <span className="mx-1 h-5 w-px bg-border" />
          <span className="text-base font-semibold tracking-tight">Guestay</span>
        </header>
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-6">{children}</div>
      </div>
    </div>
  );
}

function FrontDeskHeader({ property, tab }: { property: PropertyContext; tab: string }) {
  return (
    <div className={PANEL}>
      <PageHeader
        title="Front desk"
        description="Today's arrivals and departures, who is in which room, and every booking and add-on order."
        right={
          <div className="flex gap-2">
            <Btn variant="outline">
              <PlusIcon className="size-4" />
              Add-ons without a stay
            </Btn>
            <Btn>
              <PlusIcon className="size-4" />
              New booking
            </Btn>
          </div>
        }
      />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex gap-1">
          {["Today", "Rooms", "Calendar", "Bookings", "Add-on orders"].map((name) => (
            <Btn key={name} variant={name === tab ? "default" : "outline"}>
              {name}
            </Btn>
          ))}
        </div>
        <Field label="Property" className="w-56">
          <Control>{propertyLabel(property)}</Control>
        </Field>
      </div>
    </div>
  );
}

// Front desk, Today tab: Rina is on the arrivals list with nothing left to pay.
export function FrontDeskTodayScreen({ property }: { property: PropertyContext }) {
  return (
    <AppShell property={property} active="Front Desk" collapsed>
      <FrontDeskHeader property={property} tab="Today" />
      <div className={PANEL}>
        <SectionTitle count={3}>Arrivals</SectionTitle>
        <Table head={["Guest", "Booking", "Room", "Stay", "Still to pay", "Status", ""]}>
          <Row className="bg-muted/50">
            <Cell>
              <span className="font-medium">{BOOKING.guest}</span>
              <span className="block text-xs text-muted-foreground">2 guests · +62 812 3456 7890</span>
            </Cell>
            <Cell className="font-mono">{BOOKING.code}</Cell>
            <Cell>
              103
              <span className="block text-xs text-muted-foreground">Deluxe Room</span>
            </Cell>
            <Cell>11 Jan 2027 → 14 Jan 2027</Cell>
            <Cell className="text-muted-foreground">Paid</Cell>
            <Cell>
              <Badge variant="secondary">Reserved</Badge>
            </Cell>
            <Cell>
              <div className="flex justify-end gap-2">
                <Btn size="sm">Check in</Btn>
                <Btn size="sm" variant="outline">
                  <MoreHorizontalIcon className="size-4" />
                </Btn>
              </div>
            </Cell>
          </Row>
          <Row>
            <Cell>
              <span className="font-medium">Daniel Becker</span>
              <span className="block text-xs text-muted-foreground">2 guests · +49 151 2345 6789</span>
            </Cell>
            <Cell className="font-mono">P4HT9WXA</Cell>
            <Cell>
              203
              <span className="block text-xs text-muted-foreground">Garden Suite</span>
            </Cell>
            <Cell>11 Jan 2027 → 13 Jan 2027</Cell>
            <Cell className="font-medium">{formatIdr(4_840_000)}</Cell>
            <Cell>
              <Badge variant="secondary">Reserved</Badge>
            </Cell>
            <Cell>
              <div className="flex justify-end gap-2">
                <Btn size="sm">Check in</Btn>
                <Btn size="sm" variant="outline">
                  <MoreHorizontalIcon className="size-4" />
                </Btn>
              </div>
            </Cell>
          </Row>
          <Row>
            <Cell>
              <span className="font-medium">Ayu Pratiwi</span>
              <span className="block text-xs text-muted-foreground">3 guests · +62 857 1122 3344</span>
            </Cell>
            <Cell className="font-mono">Z2MB8KQE</Cell>
            <Cell>
              <span className="text-amber-600">No room yet</span>
              <span className="block text-xs text-muted-foreground">Deluxe Room</span>
            </Cell>
            <Cell>11 Jan 2027 → 15 Jan 2027</Cell>
            <Cell className="font-medium">{formatIdr(2_541_000)}</Cell>
            <Cell>
              <Badge variant="secondary">Reserved</Badge>
            </Cell>
            <Cell>
              <div className="flex justify-end gap-2">
                <Btn size="sm">Check in</Btn>
                <Btn size="sm" variant="outline">
                  <MoreHorizontalIcon className="size-4" />
                </Btn>
              </div>
            </Cell>
          </Row>
        </Table>
      </div>
      <div className={PANEL}>
        <SectionTitle count={2}>In house</SectionTitle>
        <Table head={["Guest", "Booking", "Room", "Stay", "Still to pay", "Status"]}>
          <Row>
            <Cell className="font-medium">Kenji Watanabe</Cell>
            <Cell className="font-mono">H8RN3CVD</Cell>
            <Cell>V1</Cell>
            <Cell>09 Jan 2027 → 12 Jan 2027</Cell>
            <Cell className="text-muted-foreground">Paid</Cell>
            <Cell>
              <Badge>Checked in</Badge>
            </Cell>
          </Row>
        </Table>
      </div>
    </AppShell>
  );
}

function AuditNote() {
  return (
    <p className="mt-1 text-sm text-amber-700">
      Counts closed business days only. Closed through 11 Jan 2027. Each day closes automatically after 02:00 the next
      morning, while the scheduler runs.
    </p>
  );
}

function ReportsHeader({
  property,
  note,
  report,
  period,
  open = false,
}: {
  property: PropertyContext;
  note: string;
  report: string;
  period: ReactNode;
  open?: boolean;
}) {
  return (
    <div className={PANEL}>
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Reports</h1>
        <p className="text-sm text-muted-foreground">{note}</p>
        <Btn variant="outline" size="sm" className="mt-2">
          <DownloadIcon className="size-4" />
          Download CSV
        </Btn>
        <AuditNote />
      </div>
      <div className="grid grid-cols-4 gap-4">
        <Field label="Report" className="relative">
          <Control>{report}</Control>
          {open && <ReportMenu selected={report} />}
        </Field>
        <Field label="Property">
          <Control>{propertyLabel(property)}</Control>
        </Field>
        {period}
      </div>
    </div>
  );
}

export const REPORTS = [
  "Trial balance",
  "Daily revenue",
  "Guest ledger",
  "Advance deposits",
  "Cashier",
  "Tax and service charge",
  "Revenue on the books",
  "Occupancy, ADR and RevPAR",
  "Balances due",
  "Cancellations and no-shows",
  "Bookings by landing page",
];

function ReportMenu({ selected }: { selected: string }) {
  return (
    <div className="absolute top-full left-0 z-10 mt-1 w-72 rounded-md border bg-popover p-1 text-sm shadow-lg">
      {REPORTS.map((report) => (
        <div key={report} className={cn("flex items-center justify-between rounded-sm px-2 py-1.5", report === selected && "bg-accent")}>
          {report}
          {report === selected && <CheckIcon className="size-4" />}
        </div>
      ))}
    </div>
  );
}

function Stats({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-4 gap-3">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-border p-3">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="text-lg font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Reports, Daily revenue: the day Rina arrived, closed by the night audit.
export function DailyRevenueScreen({ property }: { property: PropertyContext }) {
  const lines: [string, string, number][] = [
    ["4100", "Room revenue", 21_600_000],
    ["4200", "Service revenue", 600_000],
    ["", "Service charge", 2_220_000],
    ["2200", "PBJT payable", 2_442_000],
  ];
  return (
    <AppShell property={property} active="Reports" collapsed>
      <ReportsHeader
        property={property}
        note="Revenue, service charge and tax charged at the end of one day."
        report="Daily revenue"
        period={
          <Field label="Business day">
            <Control icon="date">11/01/2027</Control>
          </Field>
        }
      />
      <div className={PANEL}>
        <Badge className="self-start">Day closed at end of day</Badge>
        <Table head={["Code", "Line", "Amount"]} align={["left", "left", "right"]}>
          {lines.map(([code, line, amount]) => (
            <Row key={line}>
              <Cell>{code}</Cell>
              <Cell>{line}</Cell>
              <Cell className="text-right tabular-nums">{formatIdr(amount)}</Cell>
            </Row>
          ))}
          <tr className="border-t bg-muted/50 font-medium">
            <Cell />
            <Cell className="font-medium">Total</Cell>
            <Cell className="text-right font-medium tabular-nums">{formatIdr(26_862_000)}</Cell>
          </tr>
        </Table>
        <Stats
          items={[
            ["Rooms sold", "10 of 13"],
            ["Occupancy", "76.92%"],
            ["ADR", formatIdr(2_160_000)],
            ["RevPAR", formatIdr(1_661_538)],
          ]}
        />
      </div>
    </AppShell>
  );
}

function StatTile({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border bg-card p-5 shadow-xs">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold tabular-nums">{value}</p>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

// Dashboard: what the owner opens in the morning.
export function DashboardScreen({ property }: { property: PropertyContext }) {
  return (
    <AppShell property={property} active="Dashboard" collapsed>
      <div className={PANEL}>
        <PageHeader
          title="Dashboard"
          description="Today at a glance. Each property counts on its own local date."
          right={
            <Field label="Property" className="w-56">
              <Control>All properties</Control>
            </Field>
          }
        />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <StatTile label="Arrivals today" value="4" />
        <StatTile label="Departures today" value="3" />
        <StatTile label="In house" value="11" />
        <StatTile label="Occupancy tonight" value="76.9%" hint="10 of 13 rooms sold" />
        <StatTile label="Revenue today" value={formatIdr(22_200_000)} hint="Room nights and add-ons for today, before service and tax." />
        <StatTile label="Balance outstanding" value={formatIdr(8_200_000)} hint="Deposit stays not yet paid in full." />
      </div>
      <div className={PANEL}>
        <SectionTitle count={2}>Needs attention</SectionTitle>
        <Table head={["Date", "Issue", "Booking", "Guest"]}>
          <Row>
            <Cell>12 Jan 2027</Cell>
            <Cell>
              <Badge>Balance due</Badge>
            </Cell>
            <Cell className="font-mono">W5KD2NRT</Cell>
            <Cell>Budi Santoso</Cell>
          </Row>
          <Row>
            <Cell>12 Jan 2027</Cell>
            <Cell>
              <Badge variant="secondary">Guest waiting for an answer</Badge>
            </Cell>
            <Cell className="font-mono">{BOOKING.code}</Cell>
            <Cell>{BOOKING.guest}</Cell>
          </Row>
        </Table>
      </div>
    </AppShell>
  );
}

type CellTone = "reserved" | "in" | "block" | "empty";

const CELL_TONE: Record<Exclude<CellTone, "empty">, string> = {
  reserved: "bg-secondary text-secondary-foreground",
  in: "bg-primary text-primary-foreground",
  block: "bg-destructive/15 text-destructive",
};

// One night of the room chart. The real chart repeats the guest's name in every night.
function ChartCell({ tone, label, today }: { tone: CellTone; label?: string; today?: boolean }) {
  return (
    <td className={cn("p-0.5", today && "bg-accent/50")}>
      {tone !== "empty" && <span className={cn("block truncate rounded px-1.5 py-1", CELL_TONE[tone])}>{label}</span>}
    </td>
  );
}

const CHART_DAYS = ["Mon 11 Jan", "Tue 12 Jan", "Wed 13 Jan", "Thu 14 Jan", "Fri 15 Jan", "Sat 16 Jan", "Sun 17 Jan"];

type ChartRoom = { room: string; status: string; nights: [CellTone, string?][] };

const CHART: { type: string; rooms: ChartRoom[] }[] = [
  {
    type: "Deluxe Room",
    rooms: [
      { room: "101", status: "Clean", nights: [["in", "Lea Martin"], ["in", "Lea Martin"], ["empty"], ["reserved", "Siti Rahmawati"], ["reserved", "Siti Rahmawati"], ["empty"], ["empty"]] },
      { room: "102", status: "Dirty", nights: [["empty"], ["reserved", "Budi Santoso"], ["reserved", "Budi Santoso"], ["empty"], ["empty"], ["reserved", "Agus Setiawan"], ["reserved", "Agus Setiawan"]] },
      { room: "103", status: "Clean", nights: [["reserved", BOOKING.guest], ["reserved", BOOKING.guest], ["reserved", BOOKING.guest], ["empty"], ["empty"], ["block", "Maintenance"], ["block", "Maintenance"]] },
    ],
  },
  {
    type: "Pool Villa",
    rooms: [
      { room: "V1", status: "Clean", nights: [["in", "Kenji Watanabe"], ["empty"], ["empty"], ["reserved", "Sarah Thompson"], ["reserved", "Sarah Thompson"], ["reserved", "Sarah Thompson"], ["empty"]] },
      { room: "V2", status: "Clean", nights: [["in", "Ayu Pratiwi"], ["in", "Ayu Pratiwi"], ["in", "Ayu Pratiwi"], ["empty"], ["empty"], ["empty"], ["empty"]] },
      { room: "V3", status: "Clean", nights: [["empty"], ["empty"], ["reserved", "Daniel Becker"], ["reserved", "Daniel Becker"], ["empty"], ["empty"], ["empty"]] },
    ],
  },
];

// Front desk, Calendar tab: the room chart with one cell per night.
export function RoomChartScreen({ property }: { property: PropertyContext }) {
  return (
    <AppShell property={property} active="Front Desk">
      <FrontDeskHeader property={property} tab="Calendar" />
      <div className={PANEL}>
        <div className="flex items-end gap-3">
          <Btn variant="outline" size="icon">
            <ChevronLeftIcon className="size-4" />
          </Btn>
          <Field label="From" className="w-48">
            <Control icon="date">11/01/2027</Control>
          </Field>
          <Btn variant="outline" size="icon">
            <ChevronRightIcon className="size-4" />
          </Btn>
        </div>
        <table className="w-full table-fixed border-collapse text-xs">
          <thead>
            <tr>
              <th className="w-20 p-2 text-left font-medium">Room</th>
              {CHART_DAYS.map((day, i) => (
                <th key={day} className={cn("p-2 text-left font-medium", i === 0 && "bg-accent")}>
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CHART.map((group) => (
              <FragmentRows key={group.type} group={group} />
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}

function FragmentRows({ group }: { group: { type: string; rooms: ChartRoom[] } }) {
  return (
    <>
      <tr>
        <td colSpan={CHART_DAYS.length + 1} className="border-t border-border bg-muted/50 p-2 font-semibold">
          {group.type}
        </td>
      </tr>
      {group.rooms.map((room) => (
        <tr key={room.room} className="border-t border-border">
          <td className="p-2 whitespace-nowrap">
            <span className="font-medium">{room.room}</span>
            <span className="block text-muted-foreground">{room.status}</span>
          </td>
          {room.nights.map(([tone, label], i) => (
            <ChartCell key={i} tone={tone} label={label} today={i === 0} />
          ))}
        </tr>
      ))}
    </>
  );
}

// Hero card: a slice of the room chart where Rina's booking just landed.
export function RoomChartSlice() {
  const days = ["Mon 11", "Tue 12", "Wed 13", "Thu 14"];
  const rows: ChartRoom[] = CHART[0].rooms;
  return (
    <div className="guestay-mockup rounded-2xl border border-black/10 bg-card p-4 text-foreground shadow-[0_28px_60px_-14px_rgba(0,0,0,0.5)] ring-1 ring-white/20">
      <p className="text-sm font-semibold">Deluxe Room</p>
      <table className="mt-2 w-full table-fixed border-collapse text-xs">
        <thead>
          <tr>
            <th className="w-12 p-1.5 text-left font-medium">Room</th>
            {days.map((day, i) => (
              <th key={day} className={cn("p-1.5 text-left font-medium", i === 0 && "bg-accent")}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((room) => (
            <tr key={room.room} className="border-t border-border">
              <td className="p-1.5">
                <span className="font-medium">{room.room}</span>
                <span className="block text-muted-foreground">{room.status}</span>
              </td>
              {room.nights.slice(0, 4).map(([tone, label], i) => (
                <ChartCell key={i} tone={tone} label={label} today={i === 0} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Rate calendar: one row per date, for one room type and one rate plan.
export function RateCalendarScreen({ property }: { property: PropertyContext }) {
  const rows = [
    { day: "Mon", date: "2027-01-11", price: 2_100_000, pays: 2_541_000, stay: "-", left: "1 of 6" },
    { day: "Tue", date: "2027-01-12", price: 2_100_000, pays: 2_541_000, stay: "-", left: "2 of 6" },
    { day: "Wed", date: "2027-01-13", price: 2_100_000, pays: 2_541_000, stay: "-", left: "3 of 6" },
    { day: "Thu", date: "2027-01-14", price: 2_100_000, pays: 2_541_000, stay: "-", left: "4 of 6" },
    { day: "Fri", date: "2027-01-15", price: 2_400_000, pays: 2_904_000, stay: "min 2 nights", left: "2 of 6" },
    { day: "Sat", date: "2027-01-16", price: 2_600_000, pays: 3_146_000, stay: "min 2 nights", left: "1 of 6", changed: true },
    { day: "Sun", date: "2027-01-17", price: 2_100_000, pays: 2_541_000, stay: "-", left: "0 of 6", closed: true },
  ];
  return (
    <AppShell property={property} active="Rate Calendar">
      <div className={PANEL}>
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Rate calendar</h1>
          <p className="text-sm text-muted-foreground">
            Every date sells at its plan's weekday or weekend price. Change only the dates that differ: holidays, high
            season, closures or a minimum stay.
          </p>
        </div>
        <div className="grid grid-cols-5 gap-4">
          <Field label="Property">
            <Control>{propertyLabel(property)}</Control>
          </Field>
          <Field label="Show room type">
            <Control>Deluxe Room</Control>
          </Field>
          <Field label="Show rate plan">
            <Control>Room &amp; Breakfast</Control>
          </Field>
          <Field label="From">
            <Control icon="date">11/01/2027</Control>
          </Field>
          <Field label="To">
            <Control icon="date">10/02/2027</Control>
          </Field>
        </div>
      </div>
      <div className={PANEL}>
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Change dates</h2>
          <p className="text-sm text-muted-foreground">What do you want to change?</p>
        </div>
        <div className="flex w-fit overflow-hidden rounded-md border text-sm">
          {["Set price", "Add surcharge", "Close for sale", "Open for sale", "Minimum stay", "Reset to plan price"].map((option, i) => (
            <span key={option} className={cn("flex h-9 items-center px-3 whitespace-nowrap", i > 0 && "border-l", i === 0 && "bg-accent font-medium")}>
              {option}
            </span>
          ))}
        </div>
      </div>
      <div className={PANEL}>
        <Table head={["Date", "Price", "Guest pays", "Stay", "Restrictions", "Rooms left"]}>
          {rows.map((row) => (
            <Row key={row.date}>
              <Cell>
                <span className="mr-2 text-muted-foreground">{row.day}</span>
                {row.date}
              </Cell>
              <Cell className="tabular-nums">
                {formatIdr(row.price)}
                {row.changed ? (
                  <Badge variant="secondary" className="ml-2">
                    Changed · plan {formatIdr(2_400_000)}
                  </Badge>
                ) : (
                  <span className="ml-2 text-xs text-muted-foreground">plan price</span>
                )}
              </Cell>
              <Cell className="tabular-nums">{formatIdr(row.pays)}</Cell>
              <Cell>{row.stay}</Cell>
              <Cell>{row.closed ? <Badge variant="destructive">Closed for sale</Badge> : "-"}</Cell>
              <Cell>{row.left}</Cell>
            </Row>
          ))}
        </Table>
      </div>
    </AppShell>
  );
}

// Reports, Tax and service charge, with the report picker open on all 11 reports.
export function TaxReportScreen({ property }: { property: PropertyContext }) {
  const rows: [string, number, number][] = [
    ["Accommodation", 563_640_000, 56_364_000],
    ["Food beverage", 53_790_000, 5_379_000],
    ["Travel package", 12_100_000, 1_210_000],
  ];
  return (
    <AppShell property={property} active="Reports">
      <ReportsHeader
        property={property}
        note="Tax and its base per category, and the service charge to share out, for the month."
        report="Tax and service charge"
        open
        period={
          <Field label="Month">
            <Control icon="date">January 2027</Control>
          </Field>
        }
      />
      <div className={PANEL}>
        <Table head={["Category", "Account", "Base", "Tax"]} align={["left", "left", "right", "right"]}>
          {rows.map(([category, base, tax]) => (
            <Row key={category}>
              <Cell>{category}</Cell>
              <Cell>2200 PBJT payable</Cell>
              <Cell className="text-right tabular-nums">{formatIdr(base)}</Cell>
              <Cell className="text-right tabular-nums">{formatIdr(tax)}</Cell>
            </Row>
          ))}
        </Table>
        <dl className="grid grid-cols-4 gap-3">
          <div className="rounded-lg border border-border p-3">
            <dt className="text-xs text-muted-foreground">Service charge to share out</dt>
            <dd className="text-lg font-semibold tabular-nums">{formatIdr(57_900_000)}</dd>
          </div>
        </dl>
      </div>
    </AppShell>
  );
}

// Website settings: the real page has no live preview, only the picture boxes.
export function WebsiteSettingsScreen({ property }: { property: PropertyContext }) {
  return (
    <AppShell property={property} active="Website">
      <div className={PANEL}>
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Website</h1>
          <p className="text-sm text-muted-foreground">Your website's name, look, contact details, pages and guest emails.</p>
        </div>
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">Pictures</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Logo" hint="Shown beside the name in the header. PNG with a clear background works best.">
              <div className="flex h-28 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/40">
                <span className="font-display text-2xl font-semibold tracking-tight">{property.name}</span>
              </div>
            </Field>
            <Field label="Home page photo" hint="A wide photo behind the home page headline.">
              <div className="flex h-28 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/40">
                <img src="/guestay/hero-resort-dusk.webp" alt="" className="size-full object-cover" />
              </div>
            </Field>
          </div>
        </section>
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">Brand</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Website name" hint="Shown in the header, page titles and emails.">
              <Control icon="none">{property.name}</Control>
            </Field>
            <Field label="Home page headline" hint='Leave empty for "Find your stay".'>
              <Control icon="none">Villa privat di tengah sawah Ubud</Control>
            </Field>
            <Field label="Brand colour" hint="Buttons and highlights on the website and guest portal. Text on it turns white or dark, whichever reads better.">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-12 shrink-0 items-center rounded-md border border-input p-1">
                  <span className="size-full rounded-sm bg-primary" />
                </span>
                <Control icon="none" className="flex-1 text-muted-foreground">
                  #065f46 (custom brand)
                </Control>
              </div>
            </Field>
            <Field label="Home page sub-heading">
              <Control icon="none">Pesan langsung ke properti. Harga sudah termasuk biaya layanan dan pajak.</Control>
            </Field>
            <Field
              label="Why book direct"
              hint="One per line, shown on the home page. Write only what you really offer; leave empty to hide it."
              className="col-span-2"
            >
              <div className="rounded-md border border-input px-3 py-2 text-sm leading-relaxed">
                Late check-out sampai pukul 14.00 untuk pesan langsung
                <br />
                Antar-jemput bandara gratis untuk 3 malam atau lebih
              </div>
            </Field>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
