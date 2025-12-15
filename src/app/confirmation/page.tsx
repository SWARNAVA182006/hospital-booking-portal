import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import styles from "./confirmation.module.css";
import { Check } from "lucide-react";

export default function ConfirmationPage() {
    return (
        <>
            <Header />
            <main className={styles.container}>
                <div className={styles.card}>
                    <div className={styles.iconWrapper}>
                        <Check size={40} strokeWidth={3} />
                    </div>

                    <h1 className={styles.title}>Booking Confirmed!</h1>
                    <p className={styles.message}>
                        Your appointment has been successfully scheduled. We have sent a confirmation email with all the details.
                    </p>

                    <div className={styles.details}>
                        <div className={styles.detailRow}>
                            <span className={styles.detailLabel}>Booking ID</span>
                            <span className={styles.detailValue}>#MC-8293</span>
                        </div>
                        <div className={styles.detailRow}>
                            <span className={styles.detailLabel}>Date</span>
                            <span className={styles.detailValue}>Oct 24, 2023</span>
                        </div>
                        <div className={styles.detailRow}>
                            <span className={styles.detailLabel}>Time</span>
                            <span className={styles.detailValue}>10:00 AM</span>
                        </div>
                        <div className={styles.detailRow}>
                            <span className={styles.detailLabel}>Doctor</span>
                            <span className={styles.detailValue}>Dr. Sarah Johnson</span>
                        </div>
                    </div>

                    <Link href="/">
                        <Button fullWidth>Return to Home</Button>
                    </Link>
                </div>
            </main>
            <Footer />
        </>
    );
}
