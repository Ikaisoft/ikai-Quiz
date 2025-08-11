import axios from 'axios';

// Base URL of your backend
const API_BASE_URL = 'http://localhost:45665/api';

// Create an axios instance
const api = axios.create({
  baseURL: API_BASE_URL,

});
const quizApi = axios.create({
  baseURL: 'http://localhost:5000/api',
});
const CollegeBaseUrl = 'http://localhost:45665/CollegeLogos/';
const StudentBaseUrl = 'http://localhost:45665/StudentProfile/';
const TeacherBaseUrl = 'http://localhost:45665/TeacherPic/';
export default api;
export {quizApi, CollegeBaseUrl, StudentBaseUrl,TeacherBaseUrl};
