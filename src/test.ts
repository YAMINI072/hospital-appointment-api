import prisma from "./lib/prisma";

import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients";

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments";

async function main() {
  console.log("\n===== HOSPITAL APPOINTMENT API TEST =====\n");

  // 1. CREATE PATIENT
  const patient = await createPatient({
    name: "Test Patient",
    email: `test${Date.now()}@example.com`,
    phone: "9999999999",
    dateOfBirth: new Date("2002-05-15"),
  });

  console.log("✅ Patient created:", patient);

  // 2. GET PATIENT
  const foundPatient = await getPatient(patient.id);
  console.log("\n✅ Patient found:", foundPatient.name);

  // 3. SEARCH PATIENTS
  const patients = await searchPatients("Test");
  console.log("\n✅ Patients found:", patients.length);

  // 4. UPDATE PATIENT PHONE
  const updatedPatient = await updatePatientPhone(
    patient.id,
    "8888888888"
  );
  console.log("\n✅ Patient phone updated:", updatedPatient.phone);

  // 5. CREATE DOCTOR
  const doctor = await createDoctor({
    name: "Dr. Test",
    specialty: "General Medicine",
    email: `doctor${Date.now()}@hospital.com`,
  });

  console.log("\n✅ Doctor created:", doctor);

  // 6. GET DOCTOR
  const foundDoctor = await getDoctor(doctor.id);
  console.log("\n✅ Doctor found:", foundDoctor.name);

  // 7. LIST DOCTORS BY SPECIALTY
  const doctors = await listDoctorsBySpecialty("General Medicine");
  console.log("\n✅ Doctors with specialty found:", doctors.length);

  // 8. BOOK APPOINTMENT
  const appointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    appointmentDate: new Date("2026-12-15T10:00:00"),
    notes: "Test appointment",
  });

  console.log("\n✅ Appointment booked:", appointment);

  // 9. GET FULL APPOINTMENT
  const fullAppointment = await getAppointmentFull(appointment.id);

  console.log("\n✅ Full appointment:");
  console.log("Patient:", fullAppointment.patient.name);
  console.log("Doctor:", fullAppointment.doctor.name);

  // 10. GET UPCOMING APPOINTMENTS
  const upcoming = await getDoctorUpcomingAppointments(
    doctor.id,
    new Date()
  );

  console.log("\n✅ Upcoming appointments:", upcoming.length);

  // 11. UPDATE APPOINTMENT STATUS
  const updatedAppointment = await setAppointmentStatus(
    appointment.id,
    "completed"
  );

  console.log(
    "\n✅ Appointment status:",
    updatedAppointment.status
  );

  // 12. CANCEL ALL PATIENT APPOINTMENTS
  const cancelled = await cancelAllPatientAppointments(patient.id);

  console.log(
    "\n✅ Appointments cancelled:",
    cancelled.count
  );

  // 13. DELETE APPOINTMENT
  await deleteAppointment(appointment.id);
  console.log("\n✅ Appointment deleted");

  // 14. DELETE DOCTOR
  await deleteDoctor(doctor.id);
  console.log("✅ Doctor deleted");

  // 15. DELETE PATIENT
  await deletePatient(patient.id);
  console.log("✅ Patient deleted");

  console.log("\n🎉 ALL TESTS COMPLETED SUCCESSFULLY!");
}

main()
  .catch((error) => {
    console.error("\n❌ TEST FAILED:");
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });