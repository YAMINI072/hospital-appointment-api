import prisma from "./lib/prisma";

async function main() {
  // Create patients
  const patient1 = await prisma.patient.create({
    data: {
      name: "Yamini",
      email: "yamini@example.com",
      phone: "9876543210",
      dateOfBirth: new Date("2005-01-15"),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: "Rahul",
      email: "rahul@example.com",
      phone: "9876543211",
      dateOfBirth: new Date("2000-05-20"),
    },
  });

  // Create doctors
  const doctor1 = await prisma.doctor.create({
    data: {
      name: "Dr. Sharma",
      specialty: "Cardiology",
      email: "sharma@hospital.com",
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: "Dr. Reddy",
      specialty: "Dermatology",
      email: "reddy@hospital.com",
    },
  });

  // Create appointments
  await prisma.appointment.create({
    data: {
      patientId: patient1.id,
      doctorId: doctor1.id,
      appointmentDate: new Date("2026-09-10T10:00:00"),
      notes: "Regular checkup",
    },
  });

  await prisma.appointment.create({
    data: {
      patientId: patient2.id,
      doctorId: doctor2.id,
      appointmentDate: new Date("2026-09-12T14:00:00"),
      notes: "Skin consultation",
    },
  });

  console.log("🌱 Database seeded successfully!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });