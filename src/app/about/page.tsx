import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";

export default function AboutPage() {
    return (
        <>
            <Header />
            <main style={{ padding: "4rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "1rem", color: "var(--primary-blue)" }}>About MediConnect</h1>
                    <p style={{ color: "var(--muted-foreground)", maxWidth: "700px", margin: "0 auto", fontSize: "1.125rem" }}>
                        We are on a mission to make quality healthcare accessible to everyone, everywhere.
                    </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "center", marginBottom: "4rem" }}>
                    <div>
                        <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1.5rem" }}>Our Story</h2>
                        <p style={{ color: "var(--muted-foreground)", lineHeight: "1.6", marginBottom: "1rem" }}>
                            Founded in 2023, MediConnect started with a simple idea: finding a doctor shouldn't be a headache. We saw patients struggling to find available appointments and doctors spending too much time on administration.
                        </p>
                        <p style={{ color: "var(--muted-foreground)", lineHeight: "1.6" }}>
                            Today, we connect thousands of patients with top-rated healthcare providers across India. Our platform is built on trust, transparency, and technology.
                        </p>
                    </div>
                    <div style={{ position: "relative", height: "400px", borderRadius: "1rem", overflow: "hidden" }}>
                        <Image
                            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800&h=600"
                            alt="Medical Team"
                            fill
                            style={{ objectFit: "cover" }}
                        />
                    </div>
                </div>

                <div style={{ background: "#f8fafc", padding: "3rem", borderRadius: "1rem", textAlign: "center" }}>
                    <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "2rem" }}>Our Values</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
                        <div>
                            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.5rem", color: "var(--primary-blue)" }}>Patient First</h3>
                            <p style={{ color: "var(--muted-foreground)" }}>Every decision we make starts with the patient's well-being.</p>
                        </div>
                        <div>
                            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.5rem", color: "var(--primary-blue)" }}>Trust & Safety</h3>
                            <p style={{ color: "var(--muted-foreground)" }}>We verify every doctor and protect your data with bank-grade security.</p>
                        </div>
                        <div>
                            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.5rem", color: "var(--primary-blue)" }}>Innovation</h3>
                            <p style={{ color: "var(--muted-foreground)" }}>We use technology to simplify healthcare delivery.</p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
