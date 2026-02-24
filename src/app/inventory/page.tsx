"use client";

import { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  MoreVertical,
  Download,
  PackageCheck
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
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const mockInventory = [
  { id: "1", code: "SEC-001", section: "DC-26", color: "Bronze", fit: "Standard", thickness: "1.2mm", rate: 450, stock: 120, unit: "Feet" },
  { id: "2", code: "SEC-002", section: "M-28", color: "Silver", fit: "Heavy", thickness: "1.5mm", rate: 580, stock: 85, unit: "Feet" },
  { id: "3", code: "SEC-003", section: "D-23", color: "White", fit: "Light", thickness: "1.0mm", rate: 390, stock: 200, unit: "Feet" },
];

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Manage and track your aluminum section stock</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Export Excel
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" /> Add New Item
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Inventory Item</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="code">Item Code</Label>
                  <Input id="code" placeholder="e.g. SEC-001" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="section">Section Name</Label>
                  <Input id="section" placeholder="e.g. DC-26" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="color">Colour</Label>
                  <Input id="color" placeholder="e.g. Bronze" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fit">Fit</Label>
                  <Input id="fit" placeholder="Standard/Heavy" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="thickness">Thickness</Label>
                  <Input id="thickness" placeholder="e.g. 1.2mm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rate">Rate (per Foot)</Label>
                  <Input id="rate" type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stock">Initial Stock</Label>
                  <Input id="stock" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Select defaultValue="Feet">
                    <SelectTrigger>
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Feet">Feet</SelectItem>
                      <SelectItem value="Meter">Meter</SelectItem>
                      <SelectItem value="Kg">Kilogram</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Save Item</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            className="pl-10" 
            placeholder="Search by Item Code, Section or Colour..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div>
          <Select>
            <SelectTrigger>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <SelectValue placeholder="Filter by Section" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sections</SelectItem>
              <SelectItem value="dc26">DC-26</SelectItem>
              <SelectItem value="m28">M-28</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Select>
            <SelectTrigger>
              <div className="flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-muted-foreground" />
                <SelectValue placeholder="Stock Status" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stock</SelectItem>
              <SelectItem value="low">Low Stock</SelectItem>
              <SelectItem value="out">Out of Stock</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item Code</TableHead>
              <TableHead>Section</TableHead>
              <TableHead>Colour/Fit</TableHead>
              <TableHead>Thickness</TableHead>
              <TableHead className="text-right">Rate</TableHead>
              <TableHead className="text-center">Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockInventory.map((item) => (
              <TableRow key={item.id} className="group">
                <TableCell className="font-bold text-primary">{item.code}</TableCell>
                <TableCell className="font-medium">{item.section}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{item.color}</span>
                    <span className="text-xs text-muted-foreground">{item.fit}</span>
                  </div>
                </TableCell>
                <TableCell>{item.thickness}</TableCell>
                <TableCell className="text-right">Rs. {item.rate}</TableCell>
                <TableCell className="text-center">
                  <Badge variant={item.stock > 100 ? "secondary" : "destructive"} className="rounded-full">
                    {item.stock} {item.unit}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}