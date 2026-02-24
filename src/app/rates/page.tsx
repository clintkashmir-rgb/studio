"use client";

import { 
  TrendingUp, 
  Printer, 
  Download, 
  History, 
  Search,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const rates = [
  { code: "SEC-001", section: "DC-26", color: "Bronze", thickness: "1.2mm", currentRate: 450, prevRate: 420, change: 7.1 },
  { code: "SEC-002", section: "M-28", color: "Silver", thickness: "1.5mm", currentRate: 580, prevRate: 595, change: -2.5 },
  { code: "SEC-003", section: "D-23", color: "White", thickness: "1.0mm", currentRate: 390, prevRate: 390, change: 0 },
];

export default function RateListPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-bold">Market Rate List</h1>
          <p className="text-muted-foreground">Monitor and update current aluminum section rates</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={() => window.print()}>
            <Printer className="w-4 h-4" /> Print Rate List
          </Button>
          <Button className="gap-2">
            <History className="w-4 h-4" /> Update History
          </Button>
        </div>
      </div>

      <div className="relative no-print">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input className="pl-10 w-full md:w-96" placeholder="Quick find item rate..." />
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        {/* Print Header */}
        <div className="print-only p-8 text-center border-b mb-6">
          <h1 className="text-3xl font-black">AWAN ALUMINUM - OFFICIAL RATE LIST</h1>
          <p className="text-muted-foreground">Effective Date: {new Date().toLocaleDateString()}</p>
        </div>

        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead>Item Code</TableHead>
              <TableHead>Section Name</TableHead>
              <TableHead>Colour</TableHead>
              <TableHead>Thickness</TableHead>
              <TableHead className="text-right">Current Rate (Foot)</TableHead>
              <TableHead className="text-right no-print">Last Trend</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rates.map((rate) => (
              <TableRow key={rate.code}>
                <TableCell className="font-bold text-primary">{rate.code}</TableCell>
                <TableCell>{rate.section}</TableCell>
                <TableCell>{rate.color}</TableCell>
                <TableCell>{rate.thickness}</TableCell>
                <TableCell className="text-right font-black text-lg">Rs. {rate.currentRate}</TableCell>
                <TableCell className="text-right no-print">
                  <div className={`flex items-center justify-end gap-1 text-xs font-medium ${
                    rate.change > 0 ? "text-red-500" : rate.change < 0 ? "text-green-500" : "text-muted-foreground"
                  }`}>
                    {rate.change > 0 ? <ArrowUpRight className="w-3 h-3" /> : rate.change < 0 ? <ArrowDownRight className="w-3 h-3" /> : null}
                    {rate.change !== 0 ? `${Math.abs(rate.change)}%` : "No Change"}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="print-only mt-20 p-8 border-t text-sm flex justify-between">
          <p>* Rates are subject to change according to market fluctuations.</p>
          <p className="font-bold">AAMIR ENGINEERING - ERP SOLUTIONS</p>
        </div>
      </div>
    </div>
  );
}