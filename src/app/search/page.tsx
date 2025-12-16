"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { DoctorCard } from "@/components/features/DoctorCard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import styles from "./search.module.css";
import { Search as SearchIcon, MapPin } from "lucide-react";
import { DOCTORS, SPECIALTIES, LOCATIONS } from "@/lib/data";

function SearchContent() {
    const searchParams = useSearchParams();
    const [searchQuery, setSearchQuery] = useState("");
    const [locationQuery, setLocationQuery] = useState("");
    const [selectedSpecialty, setSelectedSpecialty] = useState("All");

    // Sync with URL params
    useEffect(() => {
        const specialty = searchParams.get("specialty");
        if (specialty) {
            setSelectedSpecialty(specialty);
        }
    }, [searchParams]);

    const filteredDoctors = useMemo(() => {
        return DOCTORS.filter((doctor) => {
            const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesLocation = doctor.location.toLowerCase().includes(locationQuery.toLowerCase());
            const matchesSpecialty = selectedSpecialty === "All" || doctor.specialty === selectedSpecialty;

            return matchesSearch && matchesLocation && matchesSpecialty;
        });
    }, [searchQuery, locationQuery, selectedSpecialty]);

    return (
        <>
            <Header />
            <main className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Find Your Doctor</h1>

                    <div className={styles.searchBar}>
                        <div className={styles.searchInput}>
                            <Input
                                placeholder="Search by doctor name or specialty"
                                icon={<SearchIcon size={18} />}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className={styles.searchInput}>
                            <Input
                                placeholder="Location (e.g. Mumbai)"
                                icon={<MapPin size={18} />}
                                value={locationQuery}
                                onChange={(e) => setLocationQuery(e.target.value)}
                                list="locations"
                            />
                            <datalist id="locations">
                                {LOCATIONS.map(loc => <option key={loc} value={loc} />)}
                            </datalist>
                        </div>
                    </div>

                    <div className={styles.filters}>
                        <button
                            className={`${styles.filterChip} ${selectedSpecialty === "All" ? styles.filterChipActive : ""}`}
                            onClick={() => setSelectedSpecialty("All")}
                        >
                            All
                        </button>
                        {SPECIALTIES.map((specialty) => (
                            <button
                                key={specialty}
                                className={`${styles.filterChip} ${selectedSpecialty === specialty ? styles.filterChipActive : ""}`}
                                onClick={() => setSelectedSpecialty(specialty)}
                            >
                                {specialty}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.grid}>
                    {filteredDoctors.length > 0 ? (
                        filteredDoctors.map((doctor) => (
                            <DoctorCard key={doctor.id} {...doctor} />
                        ))
                    ) : (
                        <div className={styles.noResults}>
                            <p>No doctors found matching your criteria.</p>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSearchQuery("");
                                    setLocationQuery("");
                                    setSelectedSpecialty("All");
                                }}
                                style={{ marginTop: "1rem" }}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchContent />
        </Suspense>
    );
}
