import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Badge } from "@/components/ui/badge";
import { Search, ShoppingCart, Package, AlertCircle, CheckCircle2 } from "lucide-react";
import axios from "axios";

const SELLER_ID = 1;
const BLANKET_API = "http://localhost:5300/api/blankets";
const ORDER_API = "http://localhost:5300/api/orders";
const DISTRIBUTOR_API = "http://localhost:5300/api/distributors";
interface Blanket {
  id: number;
  name: string;
  material: string;
  price: number;
  stock: number;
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
interface Distributor {
  id: number;
  name: string;
}
const SellerDashboard = () => {
  const location = useLocation();
  const [blankets, setBlankets] = useState<Blanket[]>([]);
  const [sellerOrders, setSellerOrders] = useState<Order[]>([]);
  const [distributors, setDistributors] = useState<Distributor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [selectedDistributor, setSelectedDistributor] = useState<number | null>(null);
  const [orderQuantities, setOrderQuantities] = useState<Record<number, number>>({});
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortOrderDate, setSortOrderDate] = useState("desc");

  const activeSection = (() => {
    switch (location.pathname) {
      case "/inventory":
        return "blankets";
      case "/my-orders":
        return "orders";
      default:
        return "blankets";
    }
  })();
  useEffect(() => {
    loadDistributors();
    if (activeSection === "blankets") loadBlankets();
    if (activeSection === "orders") loadSellerOrders();
  }, [activeSection]);

  const loadDistributors = async () => {
    try {
      const res = await axios.get(DISTRIBUTOR_API);
      setDistributors(res.data);
      if (res.data.length > 0) setSelectedDistributor(res.data[0].id);
    } catch (err) {
      console.error(err);
      setError("Failed to load distributors.");
    }
  };

  const loadBlankets = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(BLANKET_API);
      setBlankets(res.data);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch blankets.");
    } finally {
      setLoading(false);
    }
  };

  const loadSellerOrders = async () => {
    try {
      const res = await axios.get(ORDER_API);
      setSellerOrders(res.data.filter((o: Order) => o.sellerId === SELLER_ID));
    } catch (err) {
      console.error(err);
      setError("Unable to fetch orders.");
    }
  };

  const placeOrder = async (blanket: Blanket) => {
    const quantity = orderQuantities[blanket.id] || 1;
    if (quantity <= 0) {
      setError("Quantity must be at least 1.");
      setSuccessMessage("");
      return;
    }
    if (!selectedDistributor) {
      setError("Please select a distributor.");
      setSuccessMessage("");
      return;
    }
    try {
      const payload = {
        id: 0,
        blanketId: blanket.id,
        sellerId: SELLER_ID,
        distributorId: selectedDistributor,
        quantity,
        orderDate: new Date().toISOString(),
        status: "Pending",
      };
      await axios.post(ORDER_API, payload);
      setSuccessMessage(
        `Order placed successfully for ${quantity} unit(s) of ${blanket.name}!`
      );
      setError("");
      setOrderQuantities((prev) => ({ ...prev, [blanket.id]: 1 }));
      loadSellerOrders();
      loadBlankets();
    } catch (err: any) {
      console.error(err);
      const msg = err.response?.data?.message || "Failed to place order.";
      setError(msg);
      setSuccessMessage("");
    }
  };

  const sortedBlankets = blankets
    .filter(
      (b) =>
        b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.material.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortBy) return 0;
      if (sortBy === "price") return a.price - b.price;
      return (a as any)[sortBy].localeCompare((b as any)[sortBy]);
    });

  const filteredOrders = sellerOrders
    .filter((o) => filterStatus === "All" || o.status === filterStatus)
    .sort((a, b) =>
      sortOrderDate === "desc"
        ? new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
        : new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime()
    );

  const statusVariant = (status: string) => {
    switch (status) {
      case "Pending":
        return "outline" as const;
      case "Approved":
        return "default" as const;
      case "Fulfilled":
        return "secondary" as const;
      case "Rejected":
        return "destructive" as const;
      default:
        return "outline" as const;
    }
  };

  return (
    <DashboardLayout title="Seller Dashboard" role="Seller Portal">
      {/* Messages */}
      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}
      {successMessage && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-primary/50 bg-primary/10 p-3 text-sm text-primary">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {successMessage}
        </div>
      )}

      {activeSection === "blankets" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Package className="h-6 w-6 text-primary" />
              Available Blanket Catalog
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Search & Sort Controls */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or material..."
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
                  <SelectItem value="material">Material</SelectItem>
                  <SelectItem value="price">Price</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Distributor Selector */}
            {distributors.length > 1 && (
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mr-2">
                  Select Distributor:
                </label>
                <Select
                  value={selectedDistributor?.toString() || ""}
                  onValueChange={(v) => setSelectedDistributor(Number(v))}
                >
                  <SelectTrigger className="w-[250px] inline-flex">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {distributors.map((d) => (
                      <SelectItem key={d.id} value={d.id.toString()}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {loading && (
              <p className="text-center text-muted-foreground py-8">
                Loading blankets...
              </p>
            )}

            {!loading && (
              <div className="rounded-lg border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead>Name</TableHead>
                      <TableHead>Material</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead className="text-center">Quantity</TableHead>
                      <TableHead className="text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedBlankets.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No blankets available.
                        </TableCell>
                      </TableRow>
                    ) : (
                      sortedBlankets.map((b) => (
                        <TableRow key={b.id} className="hover:bg-accent/30 transition-colors">
                          <TableCell className="font-medium">{b.name}</TableCell>
                          <TableCell>{b.material}</TableCell>
                          <TableCell>
                            {b.stock > 0 ? (
                              <Badge variant="outline" className="border-primary/50 text-primary">
                                {b.stock} In Stock
                              </Badge>
                            ) : (
                              <Badge variant="destructive">Out of Stock</Badge>
                            )}
                          </TableCell>
                          <TableCell className="font-semibold">₹{b.price}</TableCell>
                          <TableCell className="text-center">
                            <Input
                              type="number"
                              min={1}
                              max={b.stock}
                              value={orderQuantities[b.id] || 1}
                              onChange={(e) =>
                                setOrderQuantities((prev) => ({
                                  ...prev,
                                  [b.id]: Number(e.target.value),
                                }))
                              }
                              className="w-20 mx-auto text-center"
                            />
                          </TableCell>
                          <TableCell className="text-center">
                            <Button
                              size="sm"
                              disabled={b.stock === 0}
                              onClick={() => placeOrder(b)}
                            >
                              <ShoppingCart className="h-4 w-4 mr-1" />
                              Order
                            </Button>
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

      {activeSection === "orders" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <ShoppingCart className="h-6 w-6 text-primary" />
              My Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Status</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Fulfilled">Fulfilled</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortOrderDate} onValueChange={setSortOrderDate}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desc">Latest First</SelectItem>
                  <SelectItem value="asc">Oldest First</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30">
                    <TableHead>Order ID</TableHead>
                    <TableHead>Blanket</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Distributor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Order Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No orders yet.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredOrders.map((o) => {
                      const blanket = blankets.find((b) => b.id === o.blanketId);
                      const distributor = distributors.find(
                        (d) => d.id === o.distributorId
                      );
                      return (
                        <TableRow key={o.id} className="hover:bg-accent/30 transition-colors">
                          <TableCell className="font-mono text-sm">#{o.id}</TableCell>
                          <TableCell className="font-medium">
                            {blanket?.name || o.blanketId}
                          </TableCell>
                          <TableCell>{o.quantity}</TableCell>
                          <TableCell>{distributor?.name || "Unknown"}</TableCell>
                          <TableCell>
                            <Badge variant={statusVariant(o.status)}>
                              {o.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {new Date(o.orderDate).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
};

export default SellerDashboard;
