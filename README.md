# 📚 StudyHub

John Abbott College manually reserves study rooms and still uses pencil and paper to keep track of them!
It's time for an upgrade where students can reserve and view these rooms with just a click.

## 📖 About the Project

StudyHub is a web app for booking study rooms in the John Abbott College library. Students can see which rooms are free and reserve one right away, and room status updates automatically.

**Who it's for:**
- **Students** can check room availability in real time, without lining up at the desk or guessing which rooms are taken.
- **Library staff** no longer need paper sign-up sheets. Room status is tracked automatically, and rooms booked for more than two hours are flagged as overtime.

## 🎓 Purpose and Context

StudyHub was created for **[Course Name and Code], [Semester Year]** at John Abbott College. We picked a real problem on our own campus: the library's paper-based room reservations. We wanted to show how a small web app could make the process faster and easier for both students and staff.

**Team**
- **[Chloe Copping]:** [Front-end Leader]
- **[William Domingue-Fraser]:** [Backend-Leader]
- **[Alison Cunningham]:** [Backend and Front-end developper]
- **[Perry Balaba ]:** [Backend and Front-end developer]

## ✨ Other Details

**Features**
- **Room list:** see every study room and whether it's free, booked or requested.
- **Booking by floor:** browse and book rooms on the First Floor, Mezzanine and Second Floor.
- **Room details:** view a single room's information.
- **Book, request and release rooms:** room status is updated in the database immediately.
- **Overtime tracking:** a background worker adds one minute to each booked room's time every minute, and flags a room as overtime after 120 minutes.
- **Library hours:** a schedule page with the library's opening hours.
- **Student login page:** checks for a 7-digit student ID. This is a front-end prototype only, with no real authentication yet.

**Built with**
- **Backend:** Node.js, Express 5, TypeScript
- **Database:** MongoDB
- **Frontend:** HTML, CSS and JavaScript, using the Montserrat font

**API**

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/rooms` | Lists all rooms |
| GET | `/single/:name` | Gets one room by name |
| POST | `/book-room` | Marks a room as booked |
| POST | `/request-room` | Marks a room as requested |
| POST | `/release-room` | Frees a room and resets its timer |

**Running it**
1. Install [Node.js](https://nodejs.org/) and have a MongoDB database ready, either local or on MongoDB Atlas.
2. Create a `.env` file in the project root:
   ```
   MONGO_URI=your-mongodb-connection-string
   DB_NAME=studyHub_db
   ```
3. Install and build:
   ```
   npm install
   npx tsc
   ```
4. Start the server and the overtime worker, each in its own terminal:
   ```
   npm start
   npm run worker
   ```
5. Open http://localhost:3000.

**Future work**
- Real student login and authentication
- Time slots, so students can book rooms ahead of time
- Notifications when a booking is about to go overtime

---

*A student project made for learning purposes. Not an official John Abbott College service.*
