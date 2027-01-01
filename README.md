Kitchen Task Management System

About the Project

Order Up is a kitchen-themed task management application designed to help teams organise and track their work efficiently. It represents tasks as food orders and team members as chefs.

The application allows users to:

Create and manage orders.

Assign orders to different chefs.

Move orders between To Do, In Progress and Served sections.

Set deadlines and priorities for orders.

Search and filter orders.

Add and remove chefs.

Track the overall kitchen progress through summary statistics.

Edit and delete existing orders.

Technologies Used

HTML5 – Structure of the application.

CSS3 – Styling, layout and responsive design.

JavaScript – Application functionality and interactivity.

LocalStorage – Saving orders and chef information in the browser.

QR Code API – Generating QR codes for event registration links.

How to Run the Project

Download or clone this repository.

Extract the project folder if it is downloaded as a ZIP file.

Open the folder in Visual Studio Code.

Install the Live Server extension if it is not already installed.

Right-click on index.html.

Select Open with Live Server.

The application will open in your default browser.

Alternatively, you can open the index.html file directly in a browser.

API Integration

QR Code Generator API

Order Up uses the QR Code Generator API provided by goQR.me.

Problem Solved:

Sharing an event registration link manually can be inconvenient, especially when communicating with a large number of participants. Users may also have to type long URLs manually, which can lead to errors.

Solution:

The API converts the event registration URL entered by the user into a scannable QR code. Participants can scan the generated QR code using their smartphones and directly access the event registration page.

Features of the API integration:

Accepts an event registration URL.

Validates the entered URL before generating the QR code.

Generates a QR code dynamically.

Displays the generated QR code on the webpage.

Allows users to download the QR code.

Provides an error message and retry option if generation fails.

The API requires an internet connection to generate the QR code.

Data Storage

The application uses the browser's LocalStorage to preserve chef and order information. This allows the data to remain available even after refreshing or reopening the browser on the same device and browser.

Screenshots
Main Dashboard
![Main Dashboard](dashboard.png)
Order Management
![Order Management](order-management.png)
QR Code Generator
![QR Code Generator](qr-generator.png)
Live Demo
![Click Here to visit Order up website](https://chakrovortyrangeet-create.github.io/Project-VIT/)
