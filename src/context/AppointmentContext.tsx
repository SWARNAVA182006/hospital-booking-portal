"use client";

import { createContext, useContext, useState, useEffect } from "react";

export interface Appointment {
    id: string;
    doctorId: string;
    doctorName: string;
    doctorSpecialty: string;
    date: string;
    time: string;
    patientName: string;
    status: "Confirmed" | "Cancelled";
    cancellationReason?: string;
}

interface AppointmentContextType {
    appointments: Appointment[];
    addAppointment: (appointment: Omit<Appointment, "id" | "status">) => void;
    cancelAppointment: (id: string, reason: string) => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export function AppointmentProvider({ children }: { children: React.ReactNode }) {
    const [appointments, setAppointments] = useState<Appointment[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem("appointments");
        if (stored) {
            setAppointments(JSON.parse(stored));
        }
    }, []);

    const addAppointment = (appointment: Omit<Appointment, "id" | "status">) => {
        const newAppointment: Appointment = {
            ...appointment,
            id: Math.random().toString(36).substr(2, 9),
            status: "Confirmed",
        };
        const updated = [...appointments, newAppointment];
        setAppointments(updated);
        localStorage.setItem("appointments", JSON.stringify(updated));
    };

    const cancelAppointment = (id: string, reason: string) => {
        const updated = appointments.map(apt =>
            apt.id === id ? { ...apt, status: "Cancelled" as const, cancellationReason: reason } : apt
        );
        setAppointments(updated);
        localStorage.setItem("appointments", JSON.stringify(updated));
    };

    return (
        <AppointmentContext.Provider value={{ appointments, addAppointment, cancelAppointment }}>
            {children}
        </AppointmentContext.Provider>
    );
}

export function useAppointments() {
    const context = useContext(AppointmentContext);
    if (context === undefined) {
        throw new Error("useAppointments must be used within an AppointmentProvider");
    }
    return context;
}
