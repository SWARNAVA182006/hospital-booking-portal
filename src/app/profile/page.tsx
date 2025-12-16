"use client";

import { useState, useEffect } from "react";
import { useAuth, User } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import styles from "./profile.module.css";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { User as UserIcon, Activity, FileText, Edit2, Save, X } from "lucide-react";

export default function ProfilePage() {
    const { user, updateProfile } = useAuth();
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<Partial<User>>({});

    useEffect(() => {
        if (!user) {
            router.push("/login");
        } else {
            setFormData(user);
        }
    }, [user, router]);

    const handleSave = () => {
        updateProfile(formData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData(user || {});
        setIsEditing(false);
    };

    if (!user) return null;

    return (
        <>
            <Header />
            <main className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>My Health Profile</h1>
                    {!isEditing ? (
                        <Button onClick={() => setIsEditing(true)}>
                            <Edit2 size={16} style={{ marginRight: "0.5rem" }} />
                            Edit Profile
                        </Button>
                    ) : (
                        <div style={{ display: "flex", gap: "1rem" }}>
                            <Button variant="outline" onClick={handleCancel}>
                                <X size={16} /> Cancel
                            </Button>
                            <Button onClick={handleSave}>
                                <Save size={16} style={{ marginRight: "0.5rem" }} />
                                Save Changes
                            </Button>
                        </div>
                    )}
                </div>

                <div className={styles.grid}>
                    {/* Personal Info */}
                    <div className={styles.card}>
                        <h2 className={styles.cardTitle}>
                            <UserIcon size={20} color="var(--primary-blue)" />
                            Personal Details
                        </h2>
                        {isEditing ? (
                            <div className={styles.formGrid}>
                                <Input label="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                <Input label="Email" value={formData.email} disabled /> {/* Email usually immutable */}
                                <Input label="Age" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} />
                                <Input label="Weight" value={formData.weight} onChange={e => setFormData({ ...formData, weight: e.target.value })} />
                                <Input label="Blood Group" value={formData.bloodGroup} onChange={e => setFormData({ ...formData, bloodGroup: e.target.value })} />
                                <Input label="Address" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
                            </div>
                        ) : (
                            <>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Patient ID</span>
                                    <span className={styles.value} style={{ fontFamily: "monospace", padding: "0.2rem 0.5rem", background: "#f0f9ff", borderRadius: "4px" }}>{user.id}</span>
                                </div>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Full Name</span>
                                    <span className={styles.value}>{user.name}</span>
                                </div>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Email</span>
                                    <span className={styles.value}>{user.email}</span>
                                </div>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Address</span>
                                    <span className={styles.value}>{user.address}</span>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Medical Info */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                        <div className={styles.card}>
                            <h2 className={styles.cardTitle}>
                                <Activity size={20} color="var(--accent-green)" />
                                Medical Snapshot
                            </h2>
                            {isEditing ? (
                                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                    <label className={styles.label}>Medical Conditions</label>
                                    <textarea
                                        className="input"
                                        style={{ padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid var(--border)", minHeight: "100px" }}
                                        value={formData.medicalConditions}
                                        onChange={e => setFormData({ ...formData, medicalConditions: e.target.value })}
                                    />
                                </div>
                            ) : (
                                <>
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
                                        <div style={{ textAlign: "center", padding: "1rem", background: "#f0fdf4", borderRadius: "0.5rem" }}>
                                            <div style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>Blood Group</div>
                                            <div style={{ fontSize: "1.25rem", fontWeight: "bold", color: "var(--accent-green)" }}>{user.bloodGroup}</div>
                                        </div>
                                        <div style={{ textAlign: "center", padding: "1rem", background: "#eff6ff", borderRadius: "0.5rem" }}>
                                            <div style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>Age</div>
                                            <div style={{ fontSize: "1.25rem", fontWeight: "bold", color: "var(--primary-blue)" }}>{user.age}</div>
                                        </div>
                                        <div style={{ textAlign: "center", padding: "1rem", background: "#fff7ed", borderRadius: "0.5rem" }}>
                                            <div style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>Weight</div>
                                            <div style={{ fontSize: "1.25rem", fontWeight: "bold", color: "var(--foreground)" }}>{user.weight}</div>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem" }}>Medical Conditions</h3>
                                        <p style={{ color: "var(--muted-foreground)", lineHeight: 1.6 }}>{user.medicalConditions || "None reported."}</p>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Test Reports */}
                        <div className={styles.card}>
                            <h2 className={styles.cardTitle}>
                                <FileText size={20} color="#8b5cf6" />
                                Test Reports
                            </h2>
                            <div className={styles.reportList}>
                                {user.testReports && user.testReports.length > 0 ? user.testReports.map((report) => (
                                    <div key={report.id} className={styles.reportItem}>
                                        <div>
                                            <div className={styles.reportName}>{report.testName}</div>
                                            <div className={styles.reportDate}>{new Date(report.date).toLocaleDateString()} • {report.doctorName}</div>
                                        </div>
                                        <div style={{ textAlign: "right" }}>
                                            <div style={{ fontWeight: 500, color: report.result === "Normal" ? "var(--accent-green)" : "orange" }}>
                                                {report.result}
                                            </div>
                                            <Button variant="outline" size="sm" style={{ marginTop: "0.25rem", height: "auto", padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}>
                                                View PDF
                                            </Button>
                                        </div>
                                    </div>
                                )) : (
                                    <p style={{ color: "var(--muted-foreground)" }}>No reports available.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
