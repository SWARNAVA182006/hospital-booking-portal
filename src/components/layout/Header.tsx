"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import styles from "./Header.module.css";
import { Stethoscope, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

import Image from "next/image";

export function Header() {
    const { user, logout } = useAuth();

    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                <Image src="/logo.jpg" alt="MediConnect Logo" width={180} height={50} style={{ objectFit: "contain" }} />
            </Link>

            <nav className={styles.nav}>
                <Link href="/" className={styles.navLink}>
                    Home
                </Link>
                <Link href="/search" className={styles.navLink}>
                    Find Doctors
                </Link>
                <Link href="/services" className={styles.navLink}>
                    Services
                </Link>
                <Link href="/about" className={styles.navLink}>
                    About Us
                </Link>
            </nav>

            <div className={styles.actions}>
                {user ? (
                    <>
                        <Link href="/profile" style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 500, marginRight: "1rem" }}>
                            <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#e0f2fe", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary-blue)" }}>
                                <User size={18} />
                            </div>
                            <span>{user.name}</span>
                        </Link>
                        <Button variant="outline" size="sm" onClick={logout}>
                            <LogOut size={16} style={{ marginRight: "0.25rem" }} />
                            Logout
                        </Button>
                    </>
                ) : (
                    <Link href="/login">
                        <Button variant="outline" size="sm">
                            Log In
                        </Button>
                    </Link>
                )}
                <Link href="/search">
                    <Button size="sm">Book Appointment</Button>
                </Link>
            </div>
        </header>
    );
}
