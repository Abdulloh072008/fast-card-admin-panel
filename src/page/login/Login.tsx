import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { axiosRequest } from "../../utils/token";
import { toast } from "sonner";

const ADMIN_ROLES = ["SuperAdmin", "Admin"];

const validationSchema = Yup.object({
    email: Yup.string()
        .email("Enter a valid email")
        .required("Email is required"),
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
});

export default function FastcartLogin() {
    const navigate = useNavigate();
    const [showPass, setShowPass] = useState(false);

    const formik = useFormik({
        initialValues: { email: "", password: "" },
        validationSchema,
        onSubmit: async (values, { setSubmitting }) => {
            try {
                // Step 1: get all user profiles
                const res = await axiosRequest.get("/api/UserProfile/get-user-profiles");
                const profiles = res.data?.data?.userProfiles ?? [];

                // Step 2: find the user by email
                const user = profiles.find(
                    (u) => u.email.toLowerCase() === values.email.toLowerCase()
                );

                if (!user) {
                    toast.error("Login failed", {
                        description: "No account found with that email.",
                    });
                    return;
                }

                // Step 3: check roles
                const roles = user.userRoles?.map((r) => r.name) ?? [];
                const isAdmin = roles.some((r) => ADMIN_ROLES.includes(r));

                if (!isAdmin) {
                    toast.error("Access denied", {
                        description: "Only admins can access this panel.",
                    });
                    return;
                }

                // Step 4: admin confirmed — go to dashboard
                toast.success("Welcome back!", {
                    description: `Logged in as ${user.firstName || user.userName}.`,
                });

                setTimeout(() => navigate("/dashboard"), 1000);

            } catch (err) {
                const message = err?.response?.data?.message || "Could not connect to the server.";
                toast.error("Error", { description: message });
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="flex min-h-screen">
            <div className="hidden md:flex w-5/12 flex-col items-center justify-center bg-[#0f1e35] relative overflow-hidden px-12">
                <div className="absolute w-80 h-80 rounded-full border border-white/5 -top-16 -left-20" />
                <div className="absolute w-52 h-52 rounded-full border border-white/5 bottom-10 -right-14" />
                <div className="relative z-10 text-center space-y-5">
                    <p className="text-white/50 text-sm tracking-widest uppercase">
                        Welcome to admin panel
                    </p>
                    <div className="flex items-center justify-center gap-3">
                        <div className="bg-amber-400 rounded-xl p-2.5">
                            <ShoppingCart className="text-white w-7 h-7" strokeWidth={2.2} />
                        </div>
                        <span
                            className="text-white text-4xl font-black tracking-tight"
                            style={{ fontFamily: "Georgia, serif" }}
                        >
                            fastcart
                        </span>
                    </div>
                    <p className="text-white/20 text-xs tracking-[0.2em] uppercase pt-4">
                        Admin Management System
                    </p>
                </div>
            </div>

            <div className="flex flex-1 items-center justify-center bg-white px-8 py-12">
                <div className="w-full max-w-sm space-y-7">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Log in</h1>
                        <p className="text-sm text-gray-400 mt-1">Admin access only</p>
                    </div>

                    <form onSubmit={formik.handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="admin@fastcard.tj"
                                {...formik.getFieldProps("email")}
                                className={`h-11 text-sm ${
                                    formik.touched.email && formik.errors.email
                                        ? "border-red-400 focus-visible:ring-red-400"
                                        : ""
                                }`}
                            />
                            {formik.touched.email && formik.errors.email && (
                                <p className="text-xs text-red-500">{formik.errors.email}</p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPass ? "text" : "password"}
                                    placeholder="••••••••"
                                    {...formik.getFieldProps("password")}
                                    className={`h-11 text-sm pr-10 ${
                                        formik.touched.password && formik.errors.password
                                            ? "border-red-400 focus-visible:ring-red-400"
                                            : ""
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass((v) => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    tabIndex={-1}
                                >
                                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>
                            {formik.touched.password && formik.errors.password && (
                                <p className="text-xs text-red-500">{formik.errors.password}</p>
                            )}
                        </div>

                        <div className="text-right -mt-1">
                            <a href="#" className="text-sm text-blue-500 hover:text-blue-600 transition-colors">
                                Forgot password?
                            </a>
                        </div>

                        <Button
                            type="submit"
                            disabled={formik.isSubmitting}
                            className="w-full h-11 text-sm font-semibold bg-blue-500 hover:bg-blue-600 text-white"
                        >
                            {formik.isSubmitting ? "Logging in…" : "Log in"}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}