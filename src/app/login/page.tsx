"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import styles from "./login.module.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function LoginPage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        weight: "",
        bloodGroup: "",
        address: "",
        medicalConditions: "",
    });

    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 1) {
            if (formData.name && formData.email) setStep(2);
            return;
        }

        // Complete Login
        login(formData);
        router.push("/");
    };

    return (
        <>
            <Header />
            <div className={styles.container}>
                <div className={styles.formCard}>
                    <h1 className={styles.title}>
                        {step === 1 ? "Welcome Back" : "Complete Profile"}
                    </h1>
                    <p className={styles.subtitle}>
                        {step === 1
                            ? "Sign in to manage your health journey"
                            : "Tell us a bit more about yourself for better care"}
                    </p>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        {step === 1 && (
                            <>
                                <Input
                                    label="Full Name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                                <Input
                                    label="Email Address"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                                <Button type="submit" fullWidth>
                                    Next Step
                                </Button>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                    <Input
                                        label="Age"
                                        type="number"
                                        placeholder="Years"
                                        value={formData.age}
                                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                        required
                                    />
                                    <Input
                                        label="Weight"
                                        placeholder="kg"
                                        value={formData.weight}
                                        onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                        required
                                    />
                                </div>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
                                    <Input
                                        label="Blood Group"
                                        placeholder="e.g. O+, A-"
                                        value={formData.bloodGroup}
                                        onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                                        required
                                    />
                                    <Input
                                        label="Address"
                                        placeholder="Your City/Area"
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        required
                                    />
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <label style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--foreground)" }}>
                                            Medical Conditions
                                        </label>
                                        <textarea
                                            className="input" // Re-using input class logic separately if needed or just styling inline
                                            style={{
                                                padding: "0.75rem",
                                                borderRadius: "0.5rem",
                                                border: "1px solid var(--border)",
                                                fontFamily: "inherit",
                                                fontSize: "0.875rem",
                                                minHeight: "80px",
                                                resize: "vertical"
                                            }}
                                            placeholder="Any known allergies, diabetes, etc."
                                            value={formData.medicalConditions}
                                            onChange={(e) => setFormData({ ...formData, medicalConditions: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setStep(1)}
                                        style={{ flex: 1 }}
                                    >
                                        Back
                                    </Button>
                                    <Button type="submit" style={{ flex: 1 }}>
                                        Finish & Login
                                    </Button>
                                </div>
                            </>
                        )}
                    </form>
                </div>
            </div>
            <Footer />
        </>
    );
}
