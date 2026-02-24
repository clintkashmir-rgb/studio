"use client";

import { useState, useMemo } from "react";
import { 
  Plus, 
  Trash2, 
  Save, 
  Printer, 
  FileCheck,
  Search,
  AlertCircle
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { invoiceDataValidationAssistant } from "@/ai/flows/invoice-data-validation-assistant";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface InvoiceItem {
  id: string;
  itemCode: string;
  thickness: string;
  eighteenFeetColumn: number;
  quantity: number;
  discount: number;
  rate: number; // Hidden on screen, visible on print
}

export default function CreateInvoicePage() {
  const { toast } = useToast();
  const [invoiceNumber, setInvoiceNumber] = useState(`INV-${Math.floor(1000 + Math.random() * 9000)}`);
  const [customerName, setCustomerName] = useState("");
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', itemCode: '', thickness: '', eighteenFeetColumn: 1, quantity: 1, discount: 0, rate: 450 }
  ]);
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<any>(null);

  const addItem = () => {
    setItems([...items, { id: Date.now().toString(), itemCode: '', thickness: '', eighteenFeetColumn: 1, quantity: 1, discount: 0, rate: 450 }]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const calculateItemAmount = (item: InvoiceItem) => {
    return (item.eighteenFeetColumn * item.quantity * item.rate) - item.discount;
  };

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + (item.eighteenFeetColumn * item.quantity * item.rate), 0);
  }, [items]);

  const discountTotal = useMemo(() => {
    return items.reduce((sum, item) => sum + Number(item.discount), 0);
  }, [items]);

  const grossAmount = subtotal - discountTotal;

  const handleValidate = async () => {
    setIsValidating(true);
    setValidationResult(null);
    try {
      const result = await invoiceDataValidationAssistant({
        invoiceNumber,
        items: items.map(i => ({
          itemCode: i.itemCode || 'N/A',
          thickness: i.thickness || 'N/A',
          eighteenFeetColumnValue: Number(i.eighteenFeetColumn),
          quantity: Number(i.quantity),
          discount: Number(i.discount),
          rate: Number(i.rate),
          amount: calculateItemAmount(i)
        })),
        subtotal,
        discountTotal,
        grossAmount
      });
      setValidationResult(result);
      if (result.isValid) {
        toast({ title: "Validation Successful", description: result.feedback });
      } else {
        toast({ variant: "destructive", title: "Validation Errors Found", description: "Please review the highlighted fields." });
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Validation Error", description: "Could not connect to the AI validation service." });
    } finally {
      setIsValidating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between no-print">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Create Invoice</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleValidate} disabled={isValidating}>
            {isValidating ? "Validating..." : "Validate with AI"}
            <FileCheck className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            Print Invoice
            <Printer className="ml-2 h-4 w-4" />
          </Button>
          <Button className="bg-accent hover:bg-accent/90">
            Save & Finalize
            <Save className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Screen View Container */}
      <div className="bg-card shadow-xl rounded-2xl border p-8 no-print animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-start mb-10">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Label className="w-32">Customer Name</Label>
              <Input 
                value={customerName} 
                onChange={(e) => setCustomerName(e.target.value)} 
                placeholder="Search or enter customer name" 
                className="w-72"
              />
            </div>
            <div className="flex items-center gap-4">
              <Label className="w-32">Invoice No.</Label>
              <Input 
                value={invoiceNumber} 
                onChange={(e) => setInvoiceNumber(e.target.value)} 
                className="w-72 bg-muted"
                readOnly
              />
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold text-primary">AWAN ALUMINUM</h2>
            <p className="text-sm text-muted-foreground">Premium ERP Solution</p>
          </div>
        </div>

        {validationResult && !validationResult.isValid && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Validation Errors</AlertTitle>
            <AlertDescription>
              <ul className="list-disc pl-4 mt-2">
                {validationResult.errors.map((err: any, idx: number) => (
                  <li key={idx}>{err.message}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        <Table className="border rounded-lg">
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-40">Item Code</TableHead>
              <TableHead>Thickness</TableHead>
              <TableHead className="text-center">18 Feet Col.</TableHead>
              <TableHead className="text-center">Quantity</TableHead>
              <TableHead className="text-right">Discount</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      className="pl-8" 
                      placeholder="Code..." 
                      value={item.itemCode}
                      onChange={(e) => updateItem(item.id, 'itemCode', e.target.value)}
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <Input 
                    value={item.thickness}
                    onChange={(e) => updateItem(item.id, 'thickness', e.target.value)}
                    placeholder="e.g. 1.2mm" 
                  />
                </TableCell>
                <TableCell>
                  <Input 
                    type="number" 
                    className="text-center" 
                    value={item.eighteenFeetColumn}
                    onChange={(e) => updateItem(item.id, 'eighteenFeetColumn', Number(e.target.value))}
                  />
                </TableCell>
                <TableCell>
                  <Input 
                    type="number" 
                    className="text-center" 
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                  />
                </TableCell>
                <TableCell>
                  <Input 
                    type="number" 
                    className="text-right" 
                    value={item.discount}
                    onChange={(e) => updateItem(item.id, 'discount', Number(e.target.value))}
                  />
                </TableCell>
                <TableCell className="text-right font-medium">
                  Rs. {calculateItemAmount(item).toLocaleString()}
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} className="text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Button variant="outline" onClick={addItem} className="mt-4 gap-2">
          <Plus className="w-4 h-4" /> Add Line Item
        </Button>

        <div className="mt-12 flex justify-end">
          <div className="w-80 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Subtotal:</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Discount Total:</span>
              <span className="text-destructive font-medium">- Rs. {discountTotal.toLocaleString()}</span>
            </div>
            <Separator />
            <div className="flex justify-between items-center pt-2">
              <span className="text-lg font-bold">Gross Amount:</span>
              <span className="text-3xl font-extrabold text-primary">Rs. {grossAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Print Only View */}
      <div className="print-only bg-white text-black p-10 min-h-screen">
        <div className="flex justify-between mb-8 border-b-2 border-black pb-4">
          <div>
            <h1 className="text-4xl font-black">AWAN ALUMINUM</h1>
            <p className="text-lg mt-1">Main Market Road, Aluminum Hub</p>
            <p className="text-md">Contact: +92-300-1234567</p>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold uppercase tracking-widest">Invoice</h2>
            <p className="text-xl">#{invoiceNumber}</p>
            <p className="mt-2 font-medium">Date: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="font-bold border-b border-black inline-block mb-2">Billed To:</h3>
          <p className="text-xl font-medium">{customerName || 'Walk-in Customer'}</p>
        </div>

        <table className="w-full border-collapse border border-black mb-8">
          <thead>
            <tr className="bg-gray-100 border-b border-black">
              <th className="border border-black p-2 text-left">Item Code</th>
              <th className="border border-black p-2 text-left">Thickness</th>
              <th className="border border-black p-2 text-center">Rate</th>
              <th className="border border-black p-2 text-center">18ft Col.</th>
              <th className="border border-black p-2 text-center">Qty</th>
              <th className="border border-black p-2 text-right">Disc.</th>
              <th className="border border-black p-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} className="border-b border-gray-300">
                <td className="border border-black p-2">{item.itemCode || '---'}</td>
                <td className="border border-black p-2">{item.thickness || '---'}</td>
                <td className="border border-black p-2 text-center">{item.rate}</td>
                <td className="border border-black p-2 text-center">{item.eighteenFeetColumn}</td>
                <td className="border border-black p-2 text-center">{item.quantity}</td>
                <td className="border border-black p-2 text-right">{item.discount}</td>
                <td className="border border-black p-2 text-right">{calculateItemAmount(item).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={5} className="p-2 text-right font-bold">Subtotal:</td>
              <td colSpan={2} className="p-2 text-right">Rs. {subtotal.toLocaleString()}</td>
            </tr>
            <tr>
              <td colSpan={5} className="p-2 text-right font-bold">Discount Total:</td>
              <td colSpan={2} className="p-2 text-right">Rs. {discountTotal.toLocaleString()}</td>
            </tr>
            <tr className="bg-gray-100 border-t-2 border-black">
              <td colSpan={5} className="p-4 text-right text-xl font-black">Gross Amount:</td>
              <td colSpan={2} className="p-4 text-right text-2xl font-black">Rs. {grossAmount.toLocaleString()}</td>
            </tr>
          </tfoot>
        </table>

        <div className="flex justify-between mt-32">
          <div className="text-center w-48">
            <div className="border-b border-black mb-1"></div>
            <p className="font-medium">Customer Signature</p>
          </div>
          <div className="text-center w-48">
            <div className="border-b border-black mb-1"></div>
            <p className="font-medium">Authorized Signature</p>
          </div>
        </div>

        <div className="fixed bottom-10 left-0 right-0 text-center border-t border-gray-300 pt-4">
          <p className="text-sm font-bold tracking-widest text-gray-600">Powered by AAMIR ENGINEERING</p>
        </div>
      </div>
    </div>
  );
}