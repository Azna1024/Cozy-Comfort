import { useEffect, useState } from "react";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Truck,
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
  Search,
  Check,
  X,
  Package,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import axios from "axios";

const DISTRIBUTOR_API = "http://localhost:5300/api/distributors";
const ORDER_API = "http://localhost:5300/api/orders";
const BLANKET_API = "http://localhost:5300/api/blankets";
const SELLER_API = "http://localhost:5300/api/sellers";

interface Distributor {
  id: number;
  name: string;
  stock: number;
  address: string;
  contactPerson: string;
  email: string;
  phone: string;
}

interface Order {
  id: number;
  blanketId: number;
  sellerId: number;
  distributorId: number;
  quantity: number;
  orderDate: string;
  status: string;
}

interface Blanket {
  id: number;
  name: string;
  stock: number;
}

interface Seller {
  id: number;
  name: string;
}

interface DistributorForm {
  name: string;
  stock: number;
  address: string;
  contactPerson: string;
  email: string;
  phone: string;
}

const DistributorDashboard = () => {
  const [distributors, setDistributors] = useState<Distributor[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [blankets, setBlankets] = useState<Blanket[]>([]);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [formData, setFormData] = useState<DistributorForm>({
    name: "",
    stock: 0,
    address: "",
    contactPerson: "",
    email: "",
    phone: "",
  });

  const activeSection = (() => {
    switch (window.location.pathname) {
      case "/distributor-inventory":
        return "inventory";
      case "/distributor-orders":
        return "orders";
      default:
        return "inventory";
    }
  })();

  useEffect(() => {
    if (activeSection === "inventory") loadDistributors();
    if (activeSection === "orders") {
      loadOrders();
      loadBlankets();
      loadSellers();
    }
  }, [activeSection]);

  const loadDistributors = async () => {
    try {
      setLoading(true);
      const res = await axios.get(DISTRIBUTOR_API);
      setDistributors(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load distributors.");
    } finally {
      setLoading(false);
    }
  };

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get(ORDER_API);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const loadBlankets = async () => {
    try {
      const res = await axios.get(BLANKET_API);
      setBlankets(res.data);
    } catch {
      console.error("Failed to load blankets");
    }
  };

  const loadSellers = async () => {
    try {
      const res = await axios.get(SELLER_API);
      setSellers(res.data);
    } catch {
      console.error("Failed to load sellers");
    }
  };

  const saveDistributor = () => {
    if (!formData.name || !formData.email || !formData.phone || formData.stock < 0) {
      setError("Please enter valid data and ensure stock ≥ 0.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      // Clean phone number (remove spaces, +, symbols)
      const cleanedPhone = formData.phone.replace(/\D/g, "");

      // Sri Lanka format check
      const phonePattern = /^(94|0)?7\d{8}$/;

      if (!phonePattern.test(cleanedPhone)) {
          setError("Invalid phone format. Use 07XXXXXXXX or +94XXXXXXXXX");
          return;
      }


    axios
      .request(
        editingId
          ? { method: "put", url: `${DISTRIBUTOR_API}/${editingId}`, data: formData }
          : { method: "post", url: DISTRIBUTOR_API, data: formData }
      )
      .then(() => {
        setFormData({ name: "", stock: 0, address: "", contactPerson: "", email: "", phone: "" });
        setEditingId(null);
        setShowForm(false);
        loadDistributors();
        setError("");
        setSuccess(editingId ? "Distributor updated!" : "Distributor added!");
        setTimeout(() => setSuccess(""), 3000);
      })
      .catch(() => setError("Failed to save distributor."));
  };

  const editDistributor = (d: Distributor) => {
    setEditingId(d.id);
    setFormData(d);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const deleteDistributor = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this distributor?")) return;
    try {
      await axios.delete(`${DISTRIBUTOR_API}/${id}`);
      loadDistributors();
      setSuccess("Distributor deleted!");
      setTimeout(() => setSuccess(""), 3000);
    } catch {
      setError("Failed to delete distributor.");
    }
  };

  const handleOrderAction = async (order: Order, action: string) => {
    try {
      const blanket = blankets.find((b) => b.id === order.blanketId);
      if (!blanket) throw new Error("Blanket not found");
      if (action === "Fulfill" && order.quantity > blanket.stock) {
        setError("Stock shortage! Cannot fulfill order.");
        return;
      }
      const statusUpdate =
        action === "Approve" ? "Approved" : action === "Reject" ? "Rejected" : "Fulfilled";
        await axios.put(`${ORDER_API}/${order.id}/status`, {
            status: statusUpdate,
        });

      if (action === "Fulfill") {
        await axios.put(`${BLANKET_API}/${blanket.id}`, {
          ...blanket,
          stock: blanket.stock - order.quantity,
        });
      }
      loadOrders();
      setError("");
      setSuccess(`Order ${action}d successfully!`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to update order.");
    }
  };

  const filteredDistributors = distributors
    .filter(
      (d) =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.email.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortBy) return 0;
      if (sortBy === "stock") return a.stock - b.stock;
      return (a as any)[sortBy].localeCompare((b as any)[sortBy]);
    });

  return (
    <DashboardLayout title="Distributor Dashboard" role="Distributor Portal">
      {/* Messages */}
      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}
      {success && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-primary/50 bg-primary/10 p-3 text-sm text-primary">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {success}
        </div>
      )}

      {/* INVENTORY SECTION */}
      {activeSection === "inventory" && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Truck className="h-6 w-6 text-primary" />
              Distributors
            </CardTitle>
            <Button
              onClick={() => {
                setShowForm(true);
                setEditingId(null);
                setFormData({ name: "", stock: 0, address: "", contactPerson: "", email: "", phone: "" });
                setError("");
              }}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Distributor
            </Button>
          </CardHeader>
          <CardContent>
            {/* Search & Sort */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or email..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="stock">Stock</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loading ? (
              <p className="text-center text-muted-foreground py-8">Loading distributors...</p>
            ) : (
              <div className="rounded-lg border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead className="hidden md:table-cell">Address</TableHead>
                      <TableHead className="hidden lg:table-cell">Contact</TableHead>
                      <TableHead className="hidden md:table-cell">Email</TableHead>
                      <TableHead className="hidden lg:table-cell">Phone</TableHead>
                      <TableHead className="text-center">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDistributors.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          No distributors found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredDistributors.map((d) => (
                        <TableRow
                          key={d.id}
                          className={`hover:bg-accent/30 transition-colors ${
                            d.stock < 5 ? "bg-destructive/5" : ""
                          }`}
                        >
                          <TableCell className="font-mono text-sm">#{d.id}</TableCell>
                          <TableCell className="font-medium">{d.name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {d.stock}
                              {d.stock < 5 && (
                                <AlertTriangle className="h-4 w-4 text-destructive" />
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-sm">{d.address}</TableCell>
                          <TableCell className="hidden lg:table-cell text-sm">{d.contactPerson}</TableCell>
                          <TableCell className="hidden md:table-cell text-sm">{d.email}</TableCell>
                          <TableCell className="hidden lg:table-cell text-sm">{d.phone}</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                variant="warning"
                                size="sm"
                                onClick={() => editDistributor(d)}
                              >
                                <Pencil className="h-3.5 w-3.5 mr-1" />
                                Edit
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => deleteDistributor(d.id)}
                              >
                                <Trash2 className="h-3.5 w-3.5 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ORDERS SECTION */}
      {activeSection === "orders" && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <ClipboardList className="h-6 w-6 text-primary" />
              Received Orders
            </CardTitle>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Fulfilled">Fulfilled</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center text-muted-foreground py-8">Loading orders...</p>
            ) : (
              <div className="rounded-lg border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead>Order ID</TableHead>
                      <TableHead>Seller</TableHead>
                      <TableHead>Blanket</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="hidden md:table-cell">Date</TableHead>
                      <TableHead className="text-center">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders
                      .filter((o) => filterStatus === "All" || o.status === filterStatus)
                      .map((o) => {
                        const seller = sellers.find((s) => s.id === o.sellerId);
                        const blanket = blankets.find((b) => b.id === o.blanketId);
                        return (
                          <TableRow key={o.id} className="hover:bg-accent/30 transition-colors">
                            <TableCell className="font-mono text-sm">#{o.id}</TableCell>
                            <TableCell className="font-medium">
                              {seller?.name || o.sellerId}
                            </TableCell>
                            <TableCell>
                              <div>
                                {blanket?.name || o.blanketId}
                                <span className="block text-xs text-muted-foreground">
                                  Stock: {blanket?.stock || 0}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>{o.quantity}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  o.status === "Pending"
                                    ? "outline"
                                    : o.status === "Approved"
                                    ? "default"
                                    : o.status === "Fulfilled"
                                    ? "secondary"
                                    : "destructive"
                                }
                              >
                                {o.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                              {new Date(o.orderDate).toLocaleString()}
                            </TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-2">
                                {o.status === "Pending" && (
                                  <>
                                    <Button
                                      variant="success"
                                      size="sm"
                                      onClick={() => handleOrderAction(o, "Approve")}
                                    >
                                      <Check className="h-3.5 w-3.5 mr-1" />
                                      Approve
                                    </Button>
                                    <Button
                                      variant="destructive"
                                      size="sm"
                                      onClick={() => handleOrderAction(o, "Reject")}
                                    >
                                      <X className="h-3.5 w-3.5 mr-1" />
                                      Reject
                                    </Button>
                                  </>
                                )}
                                {o.status === "Approved" && (
                                  <Button
                                    variant="info"
                                    size="sm"
                                    onClick={() => handleOrderAction(o, "Fulfill")}
                                  >
                                    <Package className="h-3.5 w-3.5 mr-1" />
                                    Fulfill
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Distributor Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle className="text-xl">
              {editingId ? "Edit Distributor" : "Add New Distributor"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Stock</Label>
              <Input
                type="number"
                placeholder="Stock"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label>Address</Label>
              <Input
                placeholder="Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Contact Person</Label>
              <Input
                placeholder="Contact Person"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label>Phone</Label>
              <Input
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button onClick={saveDistributor}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default DistributorDashboard;
