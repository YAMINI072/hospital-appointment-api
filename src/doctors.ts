import prisma from "./lib/prisma";

// CREATE
export async function createDoctor(data: {
  name: string;
  specialty: string;
  email: string;
}) {
  return prisma.doctor.create({
    data,
  });
}

// READ ONE
export async function getDoctor(id: number) {
  const doctor = await prisma.doctor.findUnique({
    where: { id },
  });

  if (doctor === null) {
    throw new Error("Doctor not found");
  }

  return doctor;
}

// READ MANY BY SPECIALTY
export async function listDoctorsBySpecialty(specialty: string) {
  return prisma.doctor.findMany({
    where: { specialty },
    orderBy: {
      name: "asc",
    },
  });
}

// DELETE
export async function deleteDoctor(id: number) {
  return prisma.doctor.delete({
    where: { id },
  });
}