import prisma from "./lib/prisma";

// CREATE / BOOK APPOINTMENT
export async function bookAppointment(data: {
  patientId: number;
  doctorId: number;
  appointmentDate: Date;
  notes?: string;
}) {
  return prisma.appointment.create({
    data,
  });
}

// READ ONE APPOINTMENT WITH PATIENT + DOCTOR
export async function getAppointmentFull(id: number) {
  const appointment = await prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true,
    },
  });

  if (appointment === null) {
    throw new Error("Appointment not found");
  }

  return appointment;
}

// GET UPCOMING APPOINTMENTS FOR A DOCTOR
export async function getDoctorUpcomingAppointments(
  doctorId: number,
  fromDate: Date
) {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: {
        gte: fromDate,
      },
    },
    include: {
      patient: true,
    },
    orderBy: {
      appointmentDate: "asc",
    },
  });
}

// UPDATE APPOINTMENT STATUS
export async function setAppointmentStatus(
  id: number,
  status: string
) {
  return prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

// CANCEL ALL APPOINTMENTS FOR A PATIENT
export async function cancelAllPatientAppointments(patientId: number) {
  return prisma.appointment.updateMany({
    where: {
      patientId,
    },
    data: {
      status: "cancelled",
    },
  });
}

// DELETE APPOINTMENT
export async function deleteAppointment(id: number) {
  return prisma.appointment.delete({
    where: { id },
  });
}