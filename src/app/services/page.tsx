import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Stethoscope, Heart, Activity, UserPlus, Microscope, Ambulance } from "lucide-react";

const SERVICES = [
    {
        icon: <Heart size={40} />,
        title: "Cardiology",
        description: "Comprehensive heart care including diagnostics, treatment, and surgery."
    },
    {
        icon: <Activity size={40} />,
        title: "Neurology",
        description: "Expert care for disorders of the nervous system, brain, and spinal cord."
    },
    {
        icon: <UserPlus size={40} />,
        title: "Pediatrics",
        description: "Specialized healthcare for infants, children, and adolescents."
    },
    {
        icon: <Microscope size={40} />,
        title: "Diagnostics",
        description: "State-of-the-art laboratory and imaging services for accurate diagnosis."
    },
    {
        icon: <Stethoscope size={40} />,
        title: "General Medicine",
        description: "Primary care services for all your day-to-day health needs."
    },
    {
        icon: <Ambulance size={40} />,
        title: "Emergency Care",
        description: "24/7 emergency services with rapid response teams."
    }
];

export default function ServicesPage() {
    return (
        <>
            <Header />
            <main style={{ padding: "4rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
                <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "1rem", textAlign: "center", color: "var(--primary-blue)" }}>Our Services</h1>
                <p style={{ textAlign: "center", color: "var(--muted-foreground)", marginBottom: "4rem", maxWidth: "600px", margin: "0 auto 4rem" }}>
                    We offer a wide range of medical services to ensure you receive the best care possible.
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
                    {SERVICES.map((service, index) => (
                        <div key={index} style={{
                            padding: "2rem",
                            borderRadius: "1rem",
                            border: "1px solid var(--border)",
                            background: "white",
                            textAlign: "center",
                            transition: "transform 0.2s",
                            cursor: "default"
                        }}>
                            <div style={{
                                width: "80px",
                                height: "80px",
                                borderRadius: "50%",
                                background: "#eff6ff",
                                color: "var(--primary-blue)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: "0 auto 1.5rem"
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.5rem" }}>{service.title}</h3>
                            <p style={{ color: "var(--muted-foreground)" }}>{service.description}</p>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}
