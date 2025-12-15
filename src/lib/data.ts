export interface Doctor {
    id: string;
    name: string;
    specialty: string;
    location: string;
    hospital: string;
    experience: number;
    rating: number;
    reviews: number;
    image: string;
    price: number;
    about: string;
}

export const SPECIALTIES = [
    "Cardiology",
    "Dermatology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Psychiatry",
    "General Medicine",
    "Gynecology",
    "Ophthalmology",
    "Dentistry"
];

export const LOCATIONS = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Chennai",
    "Hyderabad",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Lucknow"
];

export const DOCTORS: Doctor[] = [
    {
        id: "1",
        name: "Dr. Rajesh Sharma",
        specialty: "Cardiology",
        location: "Mumbai",
        hospital: "Lilavati Hospital",
        experience: 15,
        rating: 4.9,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
        price: 1500,
        about: "Dr. Rajesh Sharma is a senior cardiologist with over 15 years of experience in treating complex heart conditions. He specializes in interventional cardiology and has performed over 5000 successful procedures."
    },
    {
        id: "2",
        name: "Dr. Priya Patel",
        specialty: "Dermatology",
        location: "Ahmedabad",
        hospital: "Apollo Hospitals",
        experience: 8,
        rating: 4.8,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300",
        price: 1000,
        about: "Dr. Priya Patel is a renowned dermatologist known for her expertise in cosmetic dermatology and laser treatments. She is dedicated to helping patients achieve healthy and glowing skin."
    },
    {
        id: "3",
        name: "Dr. Amit Verma",
        specialty: "Neurology",
        location: "Delhi",
        hospital: "AIIMS",
        experience: 20,
        rating: 4.9,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300",
        price: 2000,
        about: "Dr. Amit Verma is a leading neurologist with extensive experience in treating stroke, epilepsy, and movement disorders. He is currently the Head of Neurology at AIIMS."
    },
    {
        id: "4",
        name: "Dr. Sneha Gupta",
        specialty: "Pediatrics",
        location: "Bangalore",
        hospital: "Manipal Hospital",
        experience: 10,
        rating: 4.7,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
        price: 800,
        about: "Dr. Sneha Gupta is a compassionate pediatrician who loves working with children. She specializes in newborn care, vaccination, and developmental pediatrics."
    },
    {
        id: "5",
        name: "Dr. Vikram Singh",
        specialty: "Orthopedics",
        location: "Jaipur",
        hospital: "Fortis Escorts",
        experience: 12,
        rating: 4.6,
        reviews: 98,
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300",
        price: 1200,
        about: "Dr. Vikram Singh is an orthopedic surgeon specializing in joint replacement and sports injuries. He uses minimally invasive techniques for faster recovery."
    },
    {
        id: "6",
        name: "Dr. Anjali Desai",
        specialty: "Gynecology",
        location: "Pune",
        hospital: "Ruby Hall Clinic",
        experience: 18,
        rating: 4.9,
        reviews: 340,
        image: "https://images.unsplash.com/photo-1651008325506-71d34d84f529?auto=format&fit=crop&q=80&w=300&h=300",
        price: 1500,
        about: "Dr. Anjali Desai is a senior gynecologist and obstetrician. She has delivered over 3000 babies and is an expert in high-risk pregnancies and laparoscopic surgeries."
    },
    {
        id: "7",
        name: "Dr. Arjun Reddy",
        specialty: "General Medicine",
        location: "Hyderabad",
        hospital: "Yashoda Hospitals",
        experience: 5,
        rating: 4.5,
        reviews: 65,
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
        price: 600,
        about: "Dr. Arjun Reddy is a dedicated general physician who focuses on preventive healthcare and lifestyle management. He is available for consultation on all common ailments."
    },
    {
        id: "8",
        name: "Dr. Meera Iyer",
        specialty: "Ophthalmology",
        location: "Chennai",
        hospital: "Sankara Nethralaya",
        experience: 22,
        rating: 5.0,
        reviews: 450,
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300",
        price: 1800,
        about: "Dr. Meera Iyer is a world-renowned ophthalmologist specializing in cataract and refractive surgery. She has restored vision to thousands of patients."
    },
    {
        id: "9",
        name: "Dr. Suresh Nair",
        specialty: "Psychiatry",
        location: "Kolkata",
        hospital: "AMRI Hospitals",
        experience: 14,
        rating: 4.8,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300",
        price: 1500,
        about: "Dr. Suresh Nair is a compassionate psychiatrist who helps patients deal with stress, anxiety, and depression. He believes in a holistic approach to mental health."
    },
    {
        id: "10",
        name: "Dr. Kavita Rao",
        specialty: "Dentistry",
        location: "Bangalore",
        hospital: "Apollo White Dental",
        experience: 9,
        rating: 4.7,
        reviews: 88,
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
        price: 500,
        about: "Dr. Kavita Rao is a skilled dentist specializing in cosmetic dentistry and root canal treatments. She ensures a pain-free and comfortable dental experience."
    },
    {
        id: "11",
        name: "Dr. Rohan Malhotra",
        specialty: "Cardiology",
        location: "Delhi",
        hospital: "Max Super Speciality",
        experience: 11,
        rating: 4.8,
        reviews: 130,
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300",
        price: 1600,
        about: "Dr. Rohan Malhotra is an expert in non-invasive cardiology and cardiac rehabilitation. He is passionate about heart health awareness."
    },
    {
        id: "12",
        name: "Dr. Neha Kapoor",
        specialty: "Dermatology",
        location: "Mumbai",
        hospital: "Kokilaben Hospital",
        experience: 7,
        rating: 4.6,
        reviews: 75,
        image: "https://images.unsplash.com/photo-1651008325506-71d34d84f529?auto=format&fit=crop&q=80&w=300&h=300",
        price: 1200,
        about: "Dr. Neha Kapoor specializes in clinical dermatology and trichology. She offers personalized treatment plans for hair and skin disorders."
    },
    {
        id: "13",
        name: "Dr. Sanjay Joshi",
        specialty: "Orthopedics",
        location: "Pune",
        hospital: "Sancheti Hospital",
        experience: 25,
        rating: 4.9,
        reviews: 500,
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
        price: 2500,
        about: "Dr. Sanjay Joshi is a pioneer in joint replacement surgery in India. He has trained numerous surgeons and has a stellar record of successful surgeries."
    },
    {
        id: "14",
        name: "Dr. Pooja Singh",
        specialty: "Pediatrics",
        location: "Lucknow",
        hospital: "Medanta",
        experience: 6,
        rating: 4.8,
        reviews: 90,
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300",
        price: 700,
        about: "Dr. Pooja Singh is a friendly and caring pediatrician. She is popular among children and parents for her gentle approach and accurate diagnosis."
    },
    {
        id: "15",
        name: "Dr. Vivek Kumar",
        specialty: "General Medicine",
        location: "Patna",
        hospital: "IGIMS",
        experience: 16,
        rating: 4.7,
        reviews: 200,
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300",
        price: 400,
        about: "Dr. Vivek Kumar is a senior physician with vast experience in managing chronic diseases like diabetes and hypertension."
    }
];
