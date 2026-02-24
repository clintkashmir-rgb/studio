"use client";

import { 
  CircleDollarSign, 
  HandCoins, 
  Layers, 
  History,
  TrendingUp,
  ArrowUpRight,
  Package,
  Receipt,
  FileText,
  Users
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const recentInvoices = [
  { id: "INV-1001", customer: "Modern Builders", date: "2024-05-20", amount: 45000, status: "Paid" },
  { id: "INV-1002", customer: "Al-Noor Glass", date: "2024-05-19", amount: 12500, status: "Unpaid" },
  { id: "INV-1003", customer: "Apex Interiors", date: "2024-05-18", amount: 67800, status: "Paid" },
  { id: "INV-1004", customer: "City Plaza", date: "2024-05-18", amount: 32000, status: "Partial" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Sales" 
          value="Rs. 1,245,000" 
          icon={CircleDollarSign} 
          trend={{ value: 12, isUp: true }}
          description="vs last month"
        />
        <StatCard 
          title="Total Receivable" 
          value="Rs. 450,200" 
          icon={HandCoins} 
          trend={{ value: 5, isUp: false }}
          description="Pending collections"
        />
        <StatCard 
          title="Inventory Value" 
          value="Rs. 8,920,000" 
          icon={Layers} 
          description="Current stock value"
        />
        <StatCard 
          title="Growth Rate" 
          value="+18.4%" 
          icon={TrendingUp} 
          description="Quarterly projection"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Invoices</CardTitle>
              <CardDescription>View and manage your latest transactions</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              View All <ArrowUpRight className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentInvoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="font-medium">{inv.id}</TableCell>
                    <TableCell>{inv.customer}</TableCell>
                    <TableCell>{inv.date}</TableCell>
                    <TableCell className="text-right">Rs. {inv.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={inv.status === 'Paid' ? 'default' : inv.status === 'Partial' ? 'secondary' : 'destructive'} className="rounded-full">
                        {inv.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start h-12 gap-3" variant="outline">
              <Package className="w-5 h-5" />
              Add New Inventory Item
            </Button>
            <Button className="w-full justify-start h-12 gap-3" variant="outline">
              <Receipt className="w-5 h-5" />
              Create New Invoice
            </Button>
            <Button className="w-full justify-start h-12 gap-3" variant="outline">
              <FileText className="w-5 h-5" />
              Generate Estimate
            </Button>
            <Button className="w-full justify-start h-12 gap-3" variant="outline">
              <Users className="w-5 h-5" />
              Customer Payment Entry
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
