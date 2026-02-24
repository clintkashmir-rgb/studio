"use client";

import { useState } from "react";
import { 
  Users, 
  Search, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Printer, 
  Plus,
  History
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const customers = [
  { id: "C1", name: "Modern Builders", phone: "0321-1234567", balance: 45000, type: "Credit" },
  { id: "C2", name: "Al-Noor Glass", phone: "0300-7654321", balance: -12500, type: "Debit" },
  { id: "C3", name: "Apex Interiors", phone: "0312-9876543", balance: 0, type: "Cleared" },
];

export default function LedgerPage() {
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Customer Ledger</h1>
          <p className="text-muted-foreground">Manage customer accounts and payment history</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Printer className="w-4 h-4" /> Print Full Statement
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> New Payment Entry
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-sm h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Customer Directory</CardTitle>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input className="pl-10 h-9" placeholder="Search customers..." />
            </div>
          </CardHeader>
          <CardContent className="px-2">
            <div className="space-y-1">
              {customers.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCustomer(c)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center justify-between ${
                    selectedCustomer.id === c.id ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-accent"
                  }`}
                >
                  <div>
                    <p className="font-semibold text-sm">{c.name}</p>
                    <p className={`text-xs ${selectedCustomer.id === c.id ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{c.phone}</p>
                  </div>
                  <Badge 
                    variant={c.balance > 0 ? "destructive" : c.balance < 0 ? "default" : "secondary"}
                    className="text-[10px]"
                  >
                    {c.balance > 0 ? "Credit" : c.balance < 0 ? "Debit" : "Clear"}
                  </Badge>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b pb-6 mb-6">
            <div>
              <CardTitle className="text-xl">{selectedCustomer.name}</CardTitle>
              <CardDescription>Transaction History & Balance Summary</CardDescription>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase font-bold">Current Balance</p>
              <p className={`text-3xl font-black ${selectedCustomer.balance > 0 ? "text-destructive" : "text-green-600"}`}>
                Rs. {Math.abs(selectedCustomer.balance).toLocaleString()}
                <span className="text-xs ml-1 font-medium">{selectedCustomer.balance > 0 ? " (To Pay)" : selectedCustomer.balance < 0 ? " (Advance)" : ""}</span>
              </p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-green-50 rounded-xl flex items-center gap-4">
                <div className="p-2 bg-green-100 rounded-full">
                  <ArrowDownCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-green-700 font-bold uppercase">Total Received</p>
                  <p className="text-xl font-bold text-green-900">Rs. 125,000</p>
                </div>
              </div>
              <div className="p-4 bg-red-50 rounded-xl flex items-center gap-4">
                <div className="p-2 bg-red-100 rounded-full">
                  <ArrowUpCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-xs text-red-700 font-bold uppercase">Total Billed</p>
                  <p className="text-xl font-bold text-red-900">Rs. 170,000</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold flex items-center gap-2">
                <History className="w-4 h-4 text-primary" />
                Recent Transactions
              </h4>
              <Button variant="ghost" size="sm" className="text-xs">View Full Ledger</Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Debit (-)</TableHead>
                  <TableHead className="text-right">Credit (+)</TableHead>
                  <TableHead className="text-right font-bold">Balance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="text-xs">2024-05-15</TableCell>
                  <TableCell className="text-sm">Invoice #INV-9921</TableCell>
                  <TableCell className="text-right text-destructive">---</TableCell>
                  <TableCell className="text-right text-destructive">Rs. 45,000</TableCell>
                  <TableCell className="text-right font-bold">Rs. 45,000</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="text-xs">2024-05-10</TableCell>
                  <TableCell className="text-sm">Payment - Bank Transfer</TableCell>
                  <TableCell className="text-right text-green-600">Rs. 10,000</TableCell>
                  <TableCell className="text-right">---</TableCell>
                  <TableCell className="text-right font-bold">Rs. 0</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}