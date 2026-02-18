import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Factory, Plus, Pencil, Trash2, AlertCircle, CheckCircle2 } from "lucide-react";
import axios from "axios";

const BLANKET_API = "http://localhost:5300/api/blankets";
const ORDER_API = "http://localhost:5300/api/orders";
const DISTRIBUTOR_API = "http://localhost:5300/api/distributors";

// ---------- TYPES ----------
interface Blanket {
    id: number;
    name: string;
    material: string;
    price: number;
    stock: number;
}

interface Distributor {
    id: number;
    name: string;
}

interface Order {
    id: number;
    distributorId: number;
    blanketId: number;
    quantity: number;
    status: string;
}

interface FormData {
    name: string;
    material: string;
    price: number;
    stock: number;
}

// ---------- COMPONENT ----------
const ManufacturerDashboard = () => {
    const location = useLocation();
    const activeSection = location.pathname === "/manufacturer/orders" ? "orders" : "blankets";

    // Blankets
    const [blankets, setBlankets] = useState<Blanket[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingBlanket, setEditingBlanket] = useState<Blanket | null>(null);
    const [formData, setFormData] = useState<FormData>({
        name: "",
        material: "",
        price: 0,
        stock: 0,
    });

    // Orders
    const [orders, setOrders] = useState<Order[]>([]);
    const [distributors, setDistributors] = useState<Distributor[]>([]);

    // ---------- LOAD DATA ----------
    useEffect(() => {
        loadBlankets();
        loadOrders();
        loadDistributors();
    }, []);

    const loadBlankets = async () => {
        try {
            setLoading(true);
            const res = await axios.get(BLANKET_API);
            setBlankets(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to load blankets.");
        } finally {
            setLoading(false);
        }
    };

    const loadOrders = async () => {
        try {
            const res = await axios.get(ORDER_API);
            setOrders(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to load orders.");
        }
    };

    const loadDistributors = async () => {
        try {
            const res = await axios.get(DISTRIBUTOR_API);
            setDistributors(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to load distributors.");
        }
    };

    // ---------- BLANKET HANDLERS ----------
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingBlanket) {
                await axios.put(`${BLANKET_API}/${editingBlanket.id}`, formData);
                setSuccess("Blanket updated successfully!");
                setEditingBlanket(null);
            } else {
                await axios.post(BLANKET_API, formData);
                setSuccess("Blanket added successfully!");
            }
            setFormData({ name: "", material: "", price: 0, stock: 0 });
            setShowForm(false);
            setError("");
            loadBlankets();
            setTimeout(() => setSuccess(""), 3000);
        } catch (err) {
            console.error(err);
            setError("Failed to save blanket.");
        }
    };

    const handleEdit = (b: Blanket) => {
        setEditingBlanket(b);
        setFormData({ name: b.name, material: b.material, price: b.price, stock: b.stock });
        setShowForm(true);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm("Are you sure you want to delete this blanket?")) {
            try {
                await axios.delete(`${BLANKET_API}/${id}`);
                setSuccess("Blanket deleted successfully!");
                loadBlankets();
                setTimeout(() => setSuccess(""), 3000);
            } catch (err: any) {
                if (err.response?.status === 400) {
                    setError("❌ Cannot delete blanket — orders already exist.");
                } else {
                    setError("❌ Failed to delete blanket. Please try again.");
                }
                setTimeout(() => setError(""), 4000);
            }
        }
    };

    const openAddForm = () => {
        setEditingBlanket(null);
        setFormData({ name: "", material: "", price: 0, stock: 0 });
        setShowForm(true);
        setError("");
    };

    // ---------- ORDER STATUS HANDLER ----------
    const updateStatus = async (orderId: number, newStatus: string) => {
        try {
            // Make sure the orderId exists before calling
            const orderExists = orders.some(o => o.id === orderId);
            if (!orderExists) {
                setError(`❌ Order ID ${orderId} does not exist.`);
                setTimeout(() => setError(""), 4000);
                return;
            }

            // Call backend endpoint
            const res = await axios.put(`${ORDER_API}/${orderId}/status`, { status: newStatus });

            // Update frontend state immediately
            setOrders(prev =>
                prev.map(o => (o.id === orderId ? { ...o, status: newStatus } : o))
            );

            setSuccess(`✅ Order ID ${orderId} status updated to "${newStatus}"`);
            setTimeout(() => setSuccess(""), 3000);
        } catch (err: any) {
            console.error("STATUS UPDATE ERROR 👉", err.response?.data);

            if (err.response?.status === 404) {
                setError(`❌ Order ID ${orderId} not found on server.`);
            } else if (err.response?.status === 400) {
                setError(`❌ Invalid request: ${err.response?.data?.message || err.response?.data}`);
            } else {
                setError(`❌ Failed to update order status. Please try again.`);
            }

            setTimeout(() => setError(""), 4000);
        }
    };


    return (
        <DashboardLayout title="Manufacturer Dashboard" role="Manufacturer Portal">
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

            {/* ---------- BLANKETS ---------- */}
            {activeSection === "blankets" && (
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-2xl">
                            <Factory className="h-6 w-6 text-primary" />
                            Manage Blankets
                        </CardTitle>
                        <Button onClick={openAddForm}>
                            <Plus className="h-4 w-4 mr-1" />
                            Add Blanket
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <p className="text-center text-muted-foreground py-8">Loading blankets...</p>
                        ) : (
                            <div className="rounded-lg border border-border overflow-hidden">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-muted/30">
                                            <TableHead>Name</TableHead>
                                            <TableHead>Material</TableHead>
                                            <TableHead>Price</TableHead>
                                            <TableHead>Stock</TableHead>
                                            <TableHead className="text-center">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {blankets.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                                    No blankets found. Add your first blanket!
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            blankets.map((b) => (
                                                <TableRow key={b.id} className="hover:bg-accent/30 transition-colors">
                                                    <TableCell className="font-medium">{b.name}</TableCell>
                                                    <TableCell>{b.material}</TableCell>
                                                    <TableCell className="font-semibold">₹{b.price}</TableCell>
                                                    <TableCell>{b.stock}</TableCell>
                                                    <TableCell className="text-center">
                                                        <div className="flex items-center justify-center gap-2">
                                                            <Button variant="warning" size="sm" onClick={() => handleEdit(b)}>
                                                                <Pencil className="h-3.5 w-3.5 mr-1" />
                                                                Edit
                                                            </Button>
                                                            <Button variant="destructive" size="sm" onClick={() => handleDelete(b.id)}>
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

            {/* ---------- ORDERS ---------- */}
            {activeSection === "orders" && (
                <div className="w-full flex justify-center py-12">
                    <div className="w-full max-w-[1200px] bg-white p-10 rounded-3xl shadow-xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6">Distributor Orders</h2>
                        <div className="overflow-x-auto w-full">
                            <table className="w-full border border-gray-200 rounded-xl">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="px-8 py-5">ID</th>
                                        <th className="px-8 py-5">Distributor</th>
                                        <th className="px-8 py-5">Blanket</th>
                                        <th className="px-8 py-5">Qty</th>
                                        <th className="px-8 py-5">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="py-8 text-muted-foreground text-center">
                                                No orders found.
                                            </td>
                                        </tr>
                                    ) : (
                                        orders.map((o) => (
                                            <tr key={o.id} className="border-t text-center hover:bg-accent/10 transition-colors">
                                                <td className="px-8 py-5">{o.id}</td>
                                                <td className="px-8 py-5">{distributors.find(d => d.id === o.distributorId)?.name || "-"}</td>
                                                <td className="px-8 py-5">{blankets.find(b => b.id === o.blanketId)?.name || "-"}</td>
                                                <td className="px-8 py-5">{o.quantity}</td>
                                                <td className="px-8 py-5">
                                                    <select
                                                        value={o.status}
                                                        onChange={(e) => updateStatus(o.id, e.target.value)}
                                                        className="border px-4 py-2 rounded-lg"
                                                    >
                                                        <option>Pending</option>
                                                        <option>Approved</option>
                                                        <option>In Production</option>
                                                        <option>Shipped</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* ---------- ADD/EDIT BLANKET DIALOG ---------- */}
            <Dialog open={showForm} onOpenChange={setShowForm}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle className="text-xl">{editingBlanket ? "Edit Blanket" : "Add New Blanket"}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter blanket name" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="material">Material</Label>
                            <Input id="material" name="material" value={formData.material} onChange={handleInputChange} placeholder="Enter material type" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="price">Price (₹)</Label>
                                <Input id="price" name="price" type="number" value={formData.price} onChange={handleInputChange} min={0} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="stock">Stock</Label>
                                <Input id="stock" name="stock" type="number" value={formData.stock} onChange={handleInputChange} min={0} required />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                            <Button type="submit">{editingBlanket ? "Update Blanket" : "Add Blanket"}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </DashboardLayout>
    );
};

export default ManufacturerDashboard;
