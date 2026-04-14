# Student Course Registration System

## 🔹 STEP 5: Testing

### Testing via Browser
1. Ensure your MongoDB Atlas is connected or you have a local MongoDB running.
2. Start the server: `npm start` (or `npm run dev` for auto-restart).
3. Access the application at: [http://localhost:3001](http://localhost:3001).
4. Click **"Don't have an account? Register here"** and register a new user.
5. Login with that user. You'll be brought to the Dashboard.
6. Since there are no courses by default, use Postman (instructions below) to add a course.
7. Refresh the dashboard and click **"Register Now"** to test course selection.

### Testing via Postman API

**1. Create a User**
* **Method**: `POST`
* **URL**: `http://localhost:3001/api/auth/register`
* **JSON Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "mypassword"
}
```

**2. Login**
* **Method**: `POST`
* **URL**: `http://localhost:3001/api/auth/login`
* **JSON Body**:
```json
{
  "email": "jane@example.com",
  "password": "mypassword"
}
```
*(Copy the `userId` returned in the response for course registration)*

**3. Add a Test Course**
* **Method**: `POST`
* **URL**: `http://localhost:3001/api/courses`
* **JSON Body**:
```json
{
  "title": "Introduction to Web Development",
  "description": "Learn HTML, CSS, and JS.",
  "instructor": "John Smith",
  "capacity": 30
}
```
*(Copy the `_id` returned in the response for course registration)*

**4. Register for a Course**
* **Method**: `POST`
* **URL**: `http://localhost:3001/api/courses/register`
* **JSON Body**:
```json
{
  "userId": "YOUR_USER_ID",
  "courseId": "YOUR_COURSE_ID"
}
```

---

## 🔹 STEP 8: Run Project in Docker

Ensure Docker and Docker Compose are installed on your machine.

**1. Build and Run**
In your terminal, standing in the project directory, run:
```bash
docker-compose build
docker-compose up -d
```
*(This will download the node and mongo images, build your app container, and start both the database and the app server seamlessly on a shared network).*

**2. Access the Application**
Go to: [http://localhost:3001](http://localhost:3001)

**3. Stop the Containers**
When you are done testing:
```bash
docker-compose down
```
