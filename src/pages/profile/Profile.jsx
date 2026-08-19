import { useState, useEffect } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  User, Package, CalendarCheck, MapPin, Heart, FileImage, Bell, Settings, LogOut, Plus, Trash2, Star,
} from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import EmptyState from "../../components/common/EmptyState";
import Modal from "../../components/common/Modal";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";
import MedicineCard from "../../components/medicine/MedicineCard";
import usersData from "../../data/users.json";
import ordersData from "../../data/orders.json";
import appointmentsData from "../../data/appointments.json";
import { formatCurrency, formatDate } from "../../utils/format";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "orders", label: "Orders", icon: Package },
  { id: "appointments", label: "Appointments", icon: CalendarCheck },
  { id: "addresses", label: "Saved Addresses", icon: MapPin },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "prescriptions", label: "Prescription Uploads", icon: FileImage },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
];

const notifications = [
  { id: 1, title: "Order Delivered", desc: "Your order ORD-78341 was delivered successfully.", time: "2 days ago" },
  { id: 2, title: "Appointment Reminder", desc: "Appointment with Dr. Arjun Mehta on Aug 5, 10:30 AM.", time: "1 day ago" },
  { id: 3, title: "Special Offer", desc: "Get 25% off on your next medicine order with code MEDOREX25.", time: "3 days ago" },
];

export default function Profile() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "profile";
  const { user, isGuest, logout } = useAuth();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [addressModal, setAddressModal] = useState(false);
  const profileData = user || usersData[0];
  const { register, handleSubmit } = useForm({ defaultValues: { fullName: profileData.fullName, phone: profileData.phone, email: profileData.email } });
  const addrForm = useForm();

  useEffect(() => {
    document.title = "My Profile — Medorex Clinic";
  }, []);

  const setTab = (id) => setSearchParams({ tab: id });

  const onSaveProfile = () => toast.success("Profile updated successfully");
  const onAddAddress = () => {
    toast.success("Address added successfully");
    setAddressModal(false);
    addrForm.reset();
  };
  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  if (isGuest && !user) {
    return (
      <div className="container-app py-16">
        <EmptyState
          icon={User}
          title="You're browsing as a guest"
          description="Login or create an account to access your profile, orders, and appointments."
          actionLabel="Login / Sign Up"
          onAction={() => navigate("/login")}
        />
      </div>
    );
  }

  return (
    <div className="container-app py-8">
      <Breadcrumb items={[{ label: "Profile" }]} />

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl2 border border-navy-50 bg-white p-6 text-center shadow-card mb-4">
            <img src={profileData.avatar} alt="" className="mx-auto h-20 w-20 rounded-full object-cover border-2 border-primary-100" />
            <h2 className="mt-3 font-semibold text-navy">{profileData.fullName}</h2>
            <p className="text-sm text-navy-400">+91 {profileData.phone}</p>
          </div>
          <nav className="rounded-xl2 border border-navy-50 bg-white p-2 shadow-card">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTab(tab.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id ? "bg-primary-50 text-primary-700" : "text-navy-500 hover:bg-navy-50"
                }`}
              >
                <tab.icon size={17} /> {tab.label}
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-danger hover:bg-red-50"
            >
              <LogOut size={17} /> Logout
            </button>
          </nav>
        </aside>

        <div>
          {activeTab === "profile" && (
            <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
              <h2 className="mb-5 text-lg font-semibold text-navy">Edit Profile</h2>
              <form onSubmit={handleSubmit(onSaveProfile)} className="grid gap-5 sm:grid-cols-2">
                <Input label="Full Name" {...register("fullName")} />
                <Input label="Phone Number" type="tel" {...register("phone")} />
                <Input label="Email Address" type="email" className="sm:col-span-2" {...register("email")} />
                <div className="sm:col-span-2">
                  <Button type="submit">Save Changes</Button>
                </div>
              </form>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-navy">My Orders</h2>
              {ordersData.map((order) => (
                <div key={order.id} className="rounded-xl2 border border-navy-50 bg-white p-5 shadow-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-navy">{order.id}</p>
                      <p className="text-xs text-navy-400">Placed on {formatDate(order.date)}</p>
                    </div>
                    <Badge variant={order.status === "Delivered" ? "success" : "primary"}>{order.status}</Badge>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    {order.items.map((item) => (
                      <img key={item.medicineId} src={item.image} alt={item.name} className="h-12 w-12 rounded-lg border border-navy-50 object-cover" />
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-navy-50 pt-3">
                    <span className="text-sm font-bold text-navy">{formatCurrency(order.total)}</span>
                    <Link to={`/track-order/${order.id}`} className="text-sm font-semibold text-primary-600 hover:underline">
                      Track Order →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "appointments" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-navy">My Appointments</h2>
              {appointmentsData.map((apt) => (
                <div key={apt.id} className="rounded-xl2 border border-navy-50 bg-white p-5 shadow-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-navy">{apt.doctorName}</p>
                      <p className="text-xs text-primary-600">{apt.specialization}</p>
                    </div>
                    <Badge variant={apt.status === "Upcoming" ? "primary" : "success"}>{apt.status}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-navy-500">
                    {formatDate(apt.date)} • {apt.time} • {apt.mode}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "addresses" && (
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-navy">Saved Addresses</h2>
                <Button size="sm" icon={Plus} onClick={() => setAddressModal(true)}>
                  Add Address
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {profileData.addresses?.map((addr) => (
                  <div key={addr.id} className="rounded-xl2 border border-navy-50 bg-white p-5 shadow-card">
                    <div className="flex items-center justify-between">
                      <Badge variant="navy">{addr.label}</Badge>
                      {addr.isDefault && <Badge variant="success">Default</Badge>}
                    </div>
                    <p className="mt-3 text-sm text-navy-600">{addr.line}</p>
                    <p className="text-sm text-navy-400">
                      {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <button className="mt-3 flex items-center gap-1.5 text-xs font-medium text-danger">
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "wishlist" && (
            <div>
              <h2 className="mb-5 text-lg font-semibold text-navy">My Wishlist</h2>
              {wishlist.length === 0 ? (
                <EmptyState icon={Heart} title="Your wishlist is empty" description="Save medicines you love for later." actionLabel="Browse Medicines" onAction={() => navigate("/medicines")} />
              ) : (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
                  {wishlist.map((m) => (
                    <MedicineCard key={m.id} medicine={m} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "prescriptions" && (
            <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card">
              <h2 className="mb-3 text-lg font-semibold text-navy">Prescription Uploads</h2>
              <p className="mb-5 text-sm text-navy-400">Manage prescriptions you've submitted with past orders.</p>
              <Link to="/prescription">
                <Button icon={Plus}>Upload New Prescription</Button>
              </Link>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-navy">Notifications</h2>
              {notifications.map((n) => (
                <div key={n.id} className="flex gap-3 rounded-xl2 border border-navy-50 bg-white p-4 shadow-card">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-50">
                    <Bell size={16} className="text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">{n.title}</p>
                    <p className="text-sm text-navy-400">{n.desc}</p>
                    <p className="mt-1 text-xs text-navy-300">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="rounded-xl2 border border-navy-50 bg-white p-6 shadow-card space-y-5">
              <h2 className="text-lg font-semibold text-navy">Settings</h2>
              {["Order & delivery updates", "Appointment reminders", "Promotional offers", "SMS notifications"].map((setting) => (
                <label key={setting} className="flex items-center justify-between">
                  <span className="text-sm text-navy-600">{setting}</span>
                  <input type="checkbox" defaultChecked className="h-5 w-9 rounded-full accent-primary-500" />
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={addressModal} onClose={() => setAddressModal(false)} title="Add New Address">
        <form onSubmit={addrForm.handleSubmit(onAddAddress)} className="space-y-4">
          <Input label="Label (Home, Office...)" {...addrForm.register("label", { required: true })} />
          <Input label="Address Line" {...addrForm.register("line", { required: true })} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="City" {...addrForm.register("city", { required: true })} />
            <Input label="Pincode" {...addrForm.register("pincode", { required: true })} />
          </div>
          <Button type="submit" fullWidth>
            Save Address
          </Button>
        </form>
      </Modal>
    </div>
  );
}
