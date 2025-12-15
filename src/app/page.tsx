"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { DoctorCard } from "@/components/features/DoctorCard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import styles from "./home.module.css";
import { Calendar, Search, Shield, Clock, Heart, User } from "lucide-react";
import { DOCTORS } from "@/lib/data";
import { useAuth } from "@/context/AuthContext";
import { useAppointments } from "@/context/AppointmentContext";

const SERVICES = [
  {
    icon: <Search size={32} />,
    title: "Find a Doctor",
    description: "Search by specialty, location, or name to find the right expert for you.",
  },
  {
    icon: <Calendar size={32} />,
    title: "Book Appointment",
    description: "Schedule appointments online instantly with real-time availability.",
  },
  {
    icon: <Shield size={32} />,
    title: "Secure & Private",
    description: "Your health data is protected with enterprise-grade security.",
  },
];

export default function Home() {
  const { user } = useAuth();
  const { appointments, cancelAppointment } = useAppointments();

  const handleCancel = (id: string) => {
    const reason = prompt("Please provide a reason for cancellation:");
    if (reason) {
      cancelAppointment(id, reason);
    }
  };

  // Get top 3 doctors
  const featuredDoctors = DOCTORS.slice(0, 3);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className={styles.hero}>
          <h1 className={styles.heroTitle}>
            Your Health, <br />
            <span style={{ color: "var(--accent-green)" }}>Connected.</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Book appointments with top-rated doctors, specialists, and healthcare providers near you. Simple, secure, and fast.
          </p>
          <div className={styles.heroButtons}>
            <Link href="/search">
              <Button size="lg">Find a Doctor</Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg">Learn More</Button>
            </Link>
          </div>
        </section>

        {/* Upcoming Appointments (if logged in) */}
        {user && appointments.length > 0 && (
          <section className={styles.section} style={{ backgroundColor: "#f0fdf4" }}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Upcoming Appointments</h2>
              <p className={styles.sectionSubtitle}>Welcome back, {user.name}. Here is your schedule.</p>
            </div>
            <div className={styles.grid}>
              {appointments.map((apt) => (
                <div key={apt.id} className={styles.serviceCard} style={{ textAlign: "left" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <span style={{ fontWeight: 600, color: "var(--primary-blue)" }}>{apt.date} at {apt.time}</span>
                    <span style={{
                      padding: "0.25rem 0.5rem",
                      borderRadius: "1rem",
                      fontSize: "0.75rem",
                      backgroundColor: apt.status === "Confirmed" ? "var(--success)" : "var(--destructive)",
                      color: "white"
                    }}>
                      {apt.status}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.25rem" }}>{apt.doctorName}</h3>
                  <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem", marginBottom: "0.5rem" }}>{apt.doctorSpecialty}</p>
                  {apt.status === "Confirmed" && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCancel(apt.id)}
                      style={{ borderColor: "var(--destructive)", color: "var(--destructive)" }}
                    >
                      Cancel Appointment
                    </Button>
                  )}
                  {apt.status === "Cancelled" && (
                    <p style={{ fontSize: "0.75rem", color: "var(--destructive)" }}>Reason: {apt.cancellationReason}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Services Section */}
        <section className={styles.section} style={{ backgroundColor: "#fafafa" }}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Why Choose MediConnect?</h2>
            <p className={styles.sectionSubtitle}>We make healthcare accessible and hassle-free.</p>
          </div>
          <div className={styles.grid}>
            {SERVICES.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Doctors Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Top Rated Doctors</h2>
            <p className={styles.sectionSubtitle}>Book with the most trusted healthcare professionals.</p>
          </div>
          <div className={styles.grid}>
            {featuredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} {...doctor} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href="/search">
              <Button variant="outline" size="lg">View All Doctors</Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
