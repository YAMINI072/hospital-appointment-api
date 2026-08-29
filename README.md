\# Hospital Appointment API



A Hospital Appointment Management system built using \*\*Node.js, TypeScript, PostgreSQL, and Prisma ORM\*\*.



\## Features



\* Manage Patients

\* Manage Doctors

\* Book Appointments

\* Update Appointment Status

\* Search Patients

\* View Doctor Schedules

\* Fetch Appointment Details with Patient and Doctor Information

\* PostgreSQL database integration using Prisma ORM



\## Technologies Used



\* Node.js

\* TypeScript

\* PostgreSQL

\* Prisma ORM



\## Database Models



\### Patient



\* id

\* name

\* email

\* phone

\* dateOfBirth

\* createdAt



\### Doctor



\* id

\* name

\* specialty

\* email

\* createdAt



\### Appointment



\* id

\* patientId

\* doctorId

\* appointmentDate

\* status

\* notes

\* createdAt



\## Database Relationships



\* One Patient can have multiple Appointments.

\* One Doctor can have multiple Appointments.

\* Each Appointment belongs to one Patient.

\* Each Appointment belongs to one Doctor.



\## Setup



Install dependencies:



```bash

npm install

```



Generate Prisma Client:



```bash

npx prisma generate

```



Seed the database:



```bash

npx prisma db seed

```



\## Run Tests



Run the CRUD functionality test:



```bash

npx ts-node src/test.ts

```



\## Project Structure



```text

hospital-appointment-api/

│

├── prisma/

│   └── schema.prisma

│

├── src/

│   ├── lib/

│   │   └── prisma.ts

│   ├── patients.ts

│   ├── doctors.ts

│   ├── appointments.ts

│   ├── seed.ts

│   └── test.ts

│

├── package.json

├── tsconfig.json

└── README.md

```



