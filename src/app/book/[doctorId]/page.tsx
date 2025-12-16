"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import styles from "./book.module.css";
import { ChevronLeft } from "lucide-react";
import { DOCTORS } from "@/lib/data";
import { useAuth } from "@/context/AuthContext";
import { useAppointments } from "@/context/AppointmentContext";

const TIME_SLOTS = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
];

export default function BookingPage({ params }: { params: Promise<{ doctorId: string }> }) {
    const { doctorId } = use(params);
    const router = useRouter();
    const { user } = useAuth();
    const { addAppointment } = useAppointments();

    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState<string>("");
    const [selectedTime, setSelectedTime] = useState<string>("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        reason: "",
    });

    // Find doctor from data
    const doctor = DOCTORS.find(d => d.id === doctorId);

    useEffect(() => {
        // Pre-fill user data if logged in
        if (user) {
            setFormData(prev => ({ ...prev, name: user.name, email: user.email }));
        }
    }, [user]);

    if (!doctor) {
        return <div style={{ padding: "4rem", textAlign: "center" }}>Doctor not found</div>;
    }

    const handleNext = () => {
        if (step === 1) {
            if (!selectedDate || !selectedTime) return;

            const selectedDateTime = new Date(`${selectedDate}T${selectedTime.replace(" PM", "").replace(" AM", "")}:00`); // Simplified parsing
            const now = new Date();

            // Basic check: is date in past? (already handled by min attribute, but double check)
            if (new Date(selectedDate) < new Date(now.setHours(0, 0, 0, 0))) {
                alert("Please select a future date.");
                return;
            }

            // Time check not fully robust with AM/PM string parsing in this simple demo, 
            // but 'min' attribute on input handles the date. 
            // We'll rely on the user picking valid slots for now, but in a real app we'd parse 12h time.

            setStep(2);
        }
        else if (step === 2 && formData.name) setStep(3);
        else if (step === 3) {
            // Confirm booking
            addAppointment({
                doctorId: doctor.id,
                doctorName: doctor.name,
                doctorSpecialty: doctor.specialty,
                date: selectedDate || new Date().toISOString().split("T")[0],
                time: selectedTime,
                patientName: formData.name,
            });
            router.push("/confirmation");
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
        else router.back();
    };

    return (
        <>
            <Header />
            <main className={styles.container}>
                <div className={styles.card}>
                    <div className={styles.header}>
                        <div className={styles.doctorInfo}>
                            <div style={{ position: "relative", width: 64, height: 64 }}>
                                <Image
                                    src={doctor.image}
                                    alt={doctor.name}
                                    fill
                                    className={styles.doctorImage}
                                />
                            </div>
                            <div>
                                <h2 className={styles.doctorName}>{doctor.name}</h2>
                                <p className={styles.doctorSpecialty}>{doctor.specialty}</p>
                                <p style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
                                    {doctor.hospital} • {doctor.experience} years exp.
                                </p>
                                <p style={{ fontSize: "0.875rem", color: "var(--primary-blue)", fontWeight: 500, marginTop: "0.25rem" }}>
                                    ₹{doctor.price} Consultation Fee
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.content}>
                        {step === 1 && (
                            <>
                                <h1 className={styles.stepTitle}>Select Appointment Time</h1>
                                <div style={{ marginBottom: "2rem" }}>
                                    <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}>Date</label>
                                    <Input
                                        type="date"
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                        min={new Date().toISOString().split("T")[0]}
                                        value={selectedDate}
                                    />
                                </div>

                                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}>Available Slots</label>
                                <div className={styles.grid}>
                                    {TIME_SLOTS.map((time) => (
                                        <div
                                            key={time}
                                            className={`${styles.timeSlot} ${selectedTime === time ? styles.timeSlotSelected : ""}`}
                                            onClick={() => setSelectedTime(time)}
                                        >
                                            {time}
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <h1 className={styles.stepTitle}>Patient Details</h1>
                                <div className={styles.form}>
                                    <Input
                                        label="Full Name"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                    <Input
                                        label="Email Address"
                                        type="email"
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                    <Input
                                        label="Phone Number"
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                    <Input
                                        label="Reason for Visit"
                                        placeholder="Briefly describe your symptoms"
                                        value={formData.reason}
                                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                    />
                                </div>
                            </>
                        )}

                        {step === 3 && (
                            <>
                                <h1 className={styles.stepTitle}>Confirm Appointment</h1>
                                <div className={styles.summary}>
                                    <div className={styles.summaryRow}>
                                        <span className={styles.summaryLabel}>Doctor</span>
                                        <span className={styles.summaryValue}>{doctor.name}</span>
                                    </div>
                                    <div className={styles.summaryRow}>
                                        <span className={styles.summaryLabel}>Hospital</span>
                                        <span className={styles.summaryValue}>{doctor.hospital}</span>
                                    </div>
                                    <div className={styles.summaryRow}>
                                        <span className={styles.summaryLabel}>Date & Time</span>
                                        <span className={styles.summaryValue}>{selectedDate || "Today"} at {selectedTime}</span>
                                    </div>
                                    <div className={styles.summaryRow}>
                                        <span className={styles.summaryLabel}>Patient</span>
                                        <span className={styles.summaryValue}>{formData.name}</span>
                                    </div>
                                    <div className={styles.summaryRow}>
                                        <span className={styles.summaryLabel}>Consultation Fee</span>
                                        <span className={styles.summaryValue}>₹{doctor.price}</span>
                                    </div>
                                </div>
                            </>
                        )}

                        <div className={styles.actions}>
                            <Button variant="outline" onClick={handleBack}>
                                <ChevronLeft size={16} style={{ marginRight: "0.5rem" }} />
                                Back
                            </Button>
                            <Button
                                onClick={handleNext}
                                disabled={
                                    (step === 1 && !selectedTime) ||
                                    (step === 2 && !formData.name)
                                }
                            >
                                {step === 3 ? "Confirm Booking" : "Next Step"}
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}


