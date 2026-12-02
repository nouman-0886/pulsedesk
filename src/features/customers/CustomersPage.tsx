import { useMemo, useState } from "react";
import {
  Search,
  Users,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  UserRound,
  X,
} from "lucide-react";

type Customer = {
  id: string;
  name: string;
  email: string;
  initials: string;
  company: string;
  location: string;
  status: "Active" | "Inactive";
  orders: number;
  spent: string;
  joined: string;
  tags: string[];
};

const customers: Customer[] = [
  {
    id: "CUS-1001",
    name: "Olivia Parker",
    email: "olivia.parker@example.com",
    initials: "OP",
    company: "Northstar Studio",
    location: "New York, USA",
    status: "Active",
    orders: 18,
    spent: "$2,480",
    joined: "Jan 12, 2025",
    tags: ["VIP", "Returning"],
  },
  {
    id: "CUS-1002",
    name: "James Wilson",
    email: "james.wilson@example.com",
    initials: "JW",
    company: "Wilson Creative",
    location: "London, UK",
    status: "Active",
    orders: 12,
    spent: "$1,840",
    joined: "Mar 08, 2025",
    tags: ["Returning"],
  },
  {
    id: "CUS-1003",
    name: "Sophia Bennett",
    email: "sophia.bennett@example.com",
    initials: "SB",
    company: "Independent",
    location: "Toronto, Canada",
    status: "Active",
    orders: 7,
    spent: "$920",
    joined: "Jun 21, 2025",
    tags: ["New"],
  },
  {
    id: "CUS-1004",
    name: "Noah Thompson",
    email: "noah.thompson@example.com",
    initials: "NT",
    company: "Thompson Goods",
    location: "Sydney, Australia",
    status: "Inactive",
    orders: 3,
    spent: "$340",
    joined: "Aug 14, 2025",
    tags: ["At risk"],
  },
  {
    id: "CUS-1005",
    name: "Emma Collins",
    email: "emma.collins@example.com",
    initials: "EC",
    company: "Collins & Co.",
    location: "Manchester, UK",
    status: "Active",
    orders: 24,
    spent: "$3,120",
    joined: "Nov 02, 2024",
    tags: ["VIP", "Returning"],
  },
];

const tagStyles: Record<string, string> = {
  VIP: "bg-[#f5efe2] text-[#96702e]",
  Returning: "bg-[#edf1e9] text-[#617653]",
  New: "bg-[#edf1f5] text-[#56718b]",
  "At risk": "bg-[#f9e9e7] text-[#a7463f]",
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState("CUS-1001");
  const [isMobileProfileOpen, setIsMobileProfileOpen] = useState(false);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const query = search.toLowerCase();

      const matchesSearch =
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.id.toLowerCase().includes(query);

      const matchesFilter = filter === "All" || customer.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const selectedCustomer = filteredCustomers.find(
    (customer) => customer.id === selectedId,
  );

  function selectCustomer(id: string) {
    setSelectedId(id);
    setIsMobileProfileOpen(true);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#89928b]">
            WORKSPACE / CUSTOMERS
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#25352d]">
            Customers
          </h1>
          <p className="mt-1 text-sm text-[#7b857d]">
            Understand your customers and their relationship with your business.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-md border border-[#e2e5dd] bg-white px-3 py-2 text-xs text-[#526056]">
          <Users size={15} />
          {customers.length} customers
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-[#e5e8e1] bg-white p-4">
          <p className="text-xs text-[#89928b]">Total customers</p>
          <p className="mt-2 text-2xl font-semibold text-[#25352d]">500</p>
          <p className="mt-1 text-[11px] text-[#89928b]">
            Across all customer segments
          </p>
        </div>

        <div className="rounded-lg border border-[#e5e8e1] bg-white p-4">
          <p className="text-xs text-[#89928b]">Active customers</p>
          <p className="mt-2 text-2xl font-semibold text-[#25352d]">426</p>
          <p className="mt-1 text-[11px] text-[#89928b]">
            Currently active accounts
          </p>
        </div>

        <div className="rounded-lg border border-[#e5e8e1] bg-white p-4">
          <p className="text-xs text-[#89928b]">Inactive customers</p>
          <p className="mt-2 text-2xl font-semibold text-[#25352d]">74</p>
          <p className="mt-1 text-[11px] text-[#89928b]">
            May need re-engagement
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#e2e5dd] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e8e1] p-4">
          <div>
            <h2 className="text-sm font-semibold text-[#25352d]">
              Customer directory
            </h2>
            <p className="mt-1 text-xs text-[#89928b]">
              Search and manage customer records
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#89928b]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search customers..."
              className="w-full rounded-md border border-[#e2e5dd] bg-[#fafbf8] py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#82977f]"
            />
          </div>
        </div>

        <div className="flex gap-2 border-b border-[#edf0ea] px-4 py-3">
          {["All", "Active", "Inactive"].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                filter === item
                  ? "bg-[#eaf0e7] text-[#355640]"
                  : "text-[#78837a] hover:bg-[#f4f5f1]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid min-w-0 grid-cols-1 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div
            className={`min-w-0 overflow-x-auto ${
              isMobileProfileOpen ? "hidden xl:block" : "block"
            }`}
          >
            <table className="w-full min-w-[620px] text-left">
              <thead className="bg-[#fafbf8]">
                <tr className="text-[10px] font-semibold uppercase tracking-wider text-[#89928b]">
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Orders</th>
                  <th className="px-4 py-3">Total spent</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    onClick={() => selectCustomer(customer.id)}
                    className={`cursor-pointer border-t border-[#edf0ea] transition-colors ${
                      selectedId === customer.id
                        ? "bg-[#f2f5ef]"
                        : "hover:bg-[#fafbf8]"
                    }`}
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e9ede5] text-[11px] font-semibold text-[#526a58]">
                          {customer.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#303b34]">
                            {customer.name}
                          </p>
                          <p className="mt-1 truncate text-[11px] text-[#89928b]">
                            {customer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded px-2 py-1 text-[10px] font-medium ${
                          customer.status === "Active"
                            ? "bg-[#edf1e9] text-[#617653]"
                            : "bg-[#f2f2ef] text-[#858b84]"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-xs text-[#526056]">
                      {customer.orders}
                    </td>

                    <td className="px-4 py-4 text-xs font-medium text-[#354238]">
                      {customer.spent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredCustomers.length === 0 && (
              <div className="px-5 py-14 text-center">
                <Users size={22} className="mx-auto text-[#a0a8a1]" />
                <p className="mt-3 text-sm font-medium text-[#526056]">
                  No customers found
                </p>
                <p className="mt-1 text-xs text-[#89928b]">
                  Try a different search or filter.
                </p>
              </div>
            )}
          </div>

          <aside
            className={`${
              isMobileProfileOpen ? "block" : "hidden"
            } border-l border-[#e5e8e1] xl:block`}
          >
            {selectedCustomer ? (
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#354238]">
                      Customer profile
                    </p>

                    <button
                      type="button"
                      onClick={() => setIsMobileProfileOpen(false)}
                      className="rounded-md border border-[#e2e5dd] px-3 py-1.5 text-xs text-[#526056] hover:bg-[#f2f3ee] xl:hidden"
                    >
                      ← Back
                    </button>
                  </div>
                  <span className="text-[10px] text-[#89928b]">
                    {selectedCustomer.id}
                  </span>
                </div>

                <div className="mt-6 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e9ede5] text-lg font-semibold text-[#526a58]">
                    {selectedCustomer.initials}
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-[#25352d]">
                    {selectedCustomer.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#89928b]">
                    {selectedCustomer.company}
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {selectedCustomer.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded px-2 py-1 text-[10px] font-medium ${tagStyles[tag]}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 space-y-4 border-t border-[#edf0ea] pt-5">
                  <div className="flex items-start gap-3">
                    <Mail size={15} className="mt-0.5 text-[#89928b]" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-[#89928b]">Email</p>
                      <p className="mt-1 break-all text-xs text-[#354238]">
                        {selectedCustomer.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="mt-0.5 text-[#89928b]" />
                    <div>
                      <p className="text-[10px] text-[#89928b]">Location</p>
                      <p className="mt-1 text-xs text-[#354238]">
                        {selectedCustomer.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <UserRound size={15} className="mt-0.5 text-[#89928b]" />
                    <div>
                      <p className="text-[10px] text-[#89928b]">
                        Customer since
                      </p>
                      <p className="mt-1 text-xs text-[#354238]">
                        {selectedCustomer.joined}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2 border-t border-[#edf0ea] pt-5">
                  <div className="rounded-md bg-[#fafbf8] p-3">
                    <p className="text-[10px] text-[#89928b]">Orders</p>
                    <p className="mt-1 text-lg font-semibold text-[#25352d]">
                      {selectedCustomer.orders}
                    </p>
                  </div>
                  <div className="rounded-md bg-[#fafbf8] p-3">
                    <p className="text-[10px] text-[#89928b]">Total spent</p>
                    <p className="mt-1 text-lg font-semibold text-[#25352d]">
                      {selectedCustomer.spent}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#edf0ea] pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#89928b]">
                    Activity
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#69766e]">
                    Customer activity timeline will be added in the next stage.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[300px] items-center justify-center p-5 text-center">
                <div>
                  <UserRound size={22} className="mx-auto text-[#a0a8a1]" />
                  <p className="mt-3 text-sm font-medium text-[#526056]">
                    Select a customer
                  </p>
                  <p className="mt-1 text-xs text-[#89928b]">
                    Choose a record to view its profile.
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
