# Student Enrollment Form - JsonPowerDB

## Table of Contents
- [Description](#description)
- [Benefits of using JsonPowerDB](#benefits-of-using-jsonpowerdb)
- [Scope of Functionalities](#scope-of-functionalities)
- [Examples of Use](#examples-of-use)
- [Project Status](#project-status)
- [Sources](#sources)
- [Release History](#release-history)

## Description
This is a micro project that implements a Student Enrollment Form using HTML, CSS, JavaScript, and **JsonPowerDB**. 
The application acts as a single-page web app that allows users to seamlessly check if a student record exists using a primary key (Roll No). If the record doesn't exist, it allows the user to enter new student details and save them to the database. If the record is found, it fetches and populates the existing data into the form, allowing the user to update the record.

The form connects directly to the `SCHOOL-DB` database and performs CRUD operations on the `STUDENT-TABLE` relation using the JsonPowerDB REST API.

## Benefits of using JsonPowerDB
- **Proprietary Algorithm for High Performance:** JsonPowerDB is a Real Time, High Performance, Lightweight and Simple to Use, Rest API based Multi-mode DBMS.
- **Serverless and Schema-free:** It eliminates the need for schema definitions, server-side maintenance, and complex backend setup, making it incredibly developer-friendly.
- **Multi-mode DBMS:** It serves as a Key-Value, Document, and Relational DBMS simultaneously.
- **Fastest Indexing:** Provides an incredibly fast indexing engine that ensures data retrieval is instantaneous.
- **Web-Service API:** Built-in web services eliminate the need to write backend server code for database operations, allowing frontend web applications to interact directly with the DB.

## Scope of Functionalities
- **Primary Key Validation:** Automatically queries the database when a Roll No is entered to determine whether the user is trying to add a new record or modify an existing one.
- **Save Record:** Safely stores new student details into the `STUDENT-TABLE`.
- **Update Record:** Allows seamless modifications to existing student profiles.
- **Reset Form:** Restores the form back to its initial step-1 state, ready for a new query.

## Examples of Use
1. **Adding a New Student:** 
   Enter a new `Roll No` and move to the next field. The system will detect it as a new entry, unlock all data fields, and enable the `Save` button. Fill in the details (Name, Class, Birth Date, Address, Enrollment Date) and click `Save`.
2. **Updating a Student:** 
   Enter an existing `Roll No` and move to the next field. The system will fetch and auto-fill the form with the student's existing data from the database. Modify the required details and click `Update`.

## Project Status
Completed - Initial Version

## Sources
- [JsonPowerDB Official Website](http://login2explore.com/)
- JsonPowerDB API Documentation

## Release History
- **v1.0.0** (2026-07-03) - Initial release of the Student Enrollment Form with fully functional Save, Update, and Reset database operations.
