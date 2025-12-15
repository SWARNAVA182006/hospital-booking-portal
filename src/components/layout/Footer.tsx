import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";
import { Stethoscope } from "lucide-react";

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.grid}>
                <div className={styles.column}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: "bold", color: "var(--primary-blue)" }}>
                        <Image src="/logo.jpg" alt="MediConnect Logo" width={150} height={40} style={{ objectFit: "contain" }} />
                    </div>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem", lineHeight: "1.5" }}>
                        Connecting patients with the best healthcare professionals for a better tomorrow.
                    </p>
                </div>

                <div className={styles.column}>
                    <h3 className={styles.title}>Services</h3>
                    <Link href="/search?specialty=cardiology" className={styles.link}>Cardiology</Link>
                    <Link href="/search?specialty=neurology" className={styles.link}>Neurology</Link>
                    <Link href="/search?specialty=pediatrics" className={styles.link}>Pediatrics</Link>
                    <Link href="/search?specialty=orthopedics" className={styles.link}>Orthopedics</Link>
                </div>

                <div className={styles.column}>
                    <h3 className={styles.title}>Company</h3>
                    <Link href="/about" className={styles.link}>About Us</Link>
                    <Link href="/careers" className={styles.link}>Careers</Link>
                    <Link href="/contact" className={styles.link}>Contact</Link>
                    <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
                </div>

                <div className={styles.column}>
                    <h3 className={styles.title}>Contact</h3>
                    <p className={styles.link}>support@mediconnect.com</p>
                    <p className={styles.link}>+1 (555) 123-4567</p>
                    <p className={styles.link}>123 Health St, Wellness City</p>
                </div>
            </div>

            <div className={styles.bottom}>
                &copy; {new Date().getFullYear()} MediConnect. All rights reserved.
            </div>
        </footer>
    );
}
