# Assignment 3

This is an individual submission for Assignment 3. This project is a functional prototype for the group project that we planned to develop. Our project's purpose is to develop an event management application. This submission has the complete end to end feature implementation of our project prototype. In this submission data is not hardcoded and is being retrieved by calling the APIs that I have developed. My core feature is "Feature : Admin Approval".
The individual branches that I worked on are:

1. Balaji_Sukumaran

- Date Created: 30 Jul 2024
- Last Modification Date: 30 Jul 2024
- GitLab URL: https://git.cs.dal.ca/sshaji/csci-5709-grp-3
- Gitlab individual branch url 1: https://git.cs.dal.ca/sshaji/csci-5709-grp-3/-/tree/Balaji_Sukumaran?ref_type=heads
- Deployment URL (Backend): https://event-aura-yt4akn7xpq-uc.a.run.app
- Deployment URL (Frontend): https://event-aura.netlify.app/

## Authors

- [Balaji Sukumaran](bl664064@dal.ca) - _(Maintainer)_

## Testing

We have hosted the website through netlify and I checked if my intended features are being loaded, checked if the developed UI components are being rendered as expected and checked if the APIs that I developed are sending expected responses.

### Break down into end to end tests

```
1. Verified if the deployed website is being rendered in multiple browsers.
2. Verified if the user be able to register as Admin
3. Verified whether the Admin Approval page is visible only to Admin.
4. Verified if the Admin Approval page is rendered on clicking the "Approvals" on Navigation Bar.
5. Verified whether the Events page hidden on Navigation Bar if user is an ATTENDEE.
```

### And coding style tests

Explain what these tests test and why

```
1. Verified if the code and folder structure is maintained in such a way that it is easy to add features in the pages.
2. Verified if the components are developed in such a way that it can be reused with slight modifications.
3. Named variables in a such way it is understandable by anyone in the team easily.
```

## Deployment

We deployed this website using netlify. We followed the instructions given in the T2 Netlify Guide pdf document in our Week 3 course content.

## Technologies used

### Backend

- [Java](https://www.java.com/en/) - Java was used for developing the backend of the application
- [Spring](https://spring.io/) - Spring was used as the web framework for the backend
- [MongoDB](https://www.mongodb.com/) - MongoDB was used as the database for the backend
- [JWT](https://jwt.io/) - JWT was used for authentication purposes

### Frontend

- [React](https://reactjs.org/) - React was used as the frontend library
- [Material UI](https://mui.com/) - Material UI was used as the UI library
- [Axios](https://axios-http.com/) - Axios was used for making API calls

## Folder Structure

- [components] - Contains all the reusable components of the application
- [assets] - Contains all the images used in the application
- [context] - Contains all the context APIs used in the application
- [pages] - Contains all the pages of the application
- [router] - Contains the application's route
- [services]- Contains any services used in the application

## List of Files Created

### Frontend

_frontend/src/router/:_

- routes.jsx
- routesInfo.js

_frontend/src/pages/Approvals:_

- apiUtils.js
- constants.js
- Approvals.jsx
- events.json
- index.js
- style.scss

_frontend/src/components/Approvals:_

- ConfirmationDialog.js
- EventDetails.js
- Sidebar.js
- Sidebar.css

_frontend/src/components/Navbar:_

- Navbar.js

### Backend

_backend/src/main/java/controller:_

- EventController.java

_backend/src/main/java/entity:_

- Event.java

_backend/src/main/java/repository:_

- EventRepository.java

_backend/src/main/java/service:_

- EventService.java
- EventServiceImpl.java

## List of Features Developed

- _Event Admin Approval:_ This feature is fully developed. It allows the admin user to block events that do not comply with EventAura's standards, ensuring all listed events meet quality and regulatory requirements.

## Code References

- [Spring Framework](https://spring.io/)
- [React JS](https://reactjs.org/)
- [React Material UI](https://material-ui.com/)

## Code Integration Instructions

### Backend

- Clone the repository using the following command: `git clone https://git.cs.dal.ca/sshaji/csci-5709-grp-3.git`
- Navigate to the backend folder using the following command: `cd backend/`
- Run the server using the following command: `java -jar /csci-5709-grp-3/backend/target/backend-0.0.1-SNAPSHOT.jar`

### Frontend

- Clone the repository using the following command: `git clone https://git.cs.dal.ca/sshaji/csci-5709-grp-3.git`
- Navigate to the frontend folder using the following command: `cd frontend/`
- Install the dependencies using the following command: `npm install`
- Run the server using the following command: `npm run start`
