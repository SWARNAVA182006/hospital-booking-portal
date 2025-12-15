import Image from "next/image";
import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import styles from "./DoctorCard.module.css";

interface DoctorCardProps {
    id: string;
    name: string;
    specialty: string;
    image: string;
    rating: number;
    reviews: number;
    location: string;
    hospital: string;
    experience: number;
    price: number;
}

export function DoctorCard({
    id,
    name,
    specialty,
    image,
    rating,
    reviews,
    location,
    hospital,
    experience,
    price,
}: DoctorCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <Image
                    src={image}
                    alt={name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
            <div className={styles.content}>
                <div className={styles.header}>
                    <div>
                        <h3 className={styles.name}>{name}</h3>
                        <p className={styles.specialty}>{specialty}</p>
                        <p style={{ fontSize: "0.875rem", color: "var(--muted-foreground)", marginTop: "0.25rem" }}>
                            {hospital} • {experience} years exp.
                        </p>
                    </div>
                    <div className={styles.rating}>
                        <Star size={16} fill="currentColor" />
                        <span>{rating}</span>
                        <span className={styles.reviews}>({reviews})</span>
                    </div>
                </div>

                <div className={styles.footer}>
                    <div className={styles.location}>
                        <MapPin size={16} />
                        <span>{location}</span>
                    </div>
                    <div className={styles.price}>₹{price}</div>
                </div>

                <Link href={`/book/${id}`} style={{ width: "100%" }}>
                    <Button fullWidth>Book Appointment</Button>
                </Link>
            </div>
        </div>
    );
}
