import type { Locale } from "@/lib/i18n/config";
import catalog from "@/data/demo-catalog.json";
import { DEMO_STUDENT_EMAIL, DEMO_STUDENT_PASSWORD, DEMO_STUDENT_TOKEN } from "@/lib/demo-session";

const TOKEN_STORAGE_KEY = "ap_student_token";
const TOKEN_COOKIE_KEY = "ap_student_token";
const STATE_KEY = "ap_student_demo_v1";

export interface StudentSessionUser {
  id: string;
  name: string;
  email: string;
  role: "student";
}

export interface StudentLoginResponse {
  access_token: string;
  refresh_token: string;
  token: string;
  user: StudentSessionUser;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  enrolled_courses_count: number;
  role: "student";
  status: "active" | "inactive";
}

export interface StudentCourse {
  enrollment_id: string;
  course_id: string;
  slug: string;
  title: string;
  thumbnail: string;
  duration: string;
  total_lessons: number;
  completed_lessons_count: number;
  remaining_lessons: number;
  progress_percent: number;
  status: "active" | "paused" | "completed";
  access_status: "active" | "locked";
  last_activity_at: string;
  current_lesson_id: string | null;
  current_lesson_title: string | null;
  current_module_title: string | null;
  last_completed_lesson_title: string | null;
}

export interface StudentRoadmapLesson {
  id: string;
  title: string;
  order_no: number;
  module_id: string;
  status: "completed" | "current" | "upcoming" | "available" | "locked";
  is_unlocked: boolean;
  progress: {
    lesson_id: string;
    module_id: string;
    video_watch_percent: number;
    video_completed: boolean;
    quiz_completed: boolean;
    quiz_score: number;
    note_completed: boolean;
    lesson_completed: boolean;
    current_step: "video" | "quiz" | "note" | "completed";
    completed_at: string | null;
  };
  contents: StudentLessonContent[];
}

export interface StudentRoadmapModule {
  id: string;
  title: string;
  order_no: number;
  total_lessons: number;
  completed_lessons_count: number;
  progress_percent: number;
  status: "completed" | "current" | "upcoming" | "locked";
  lessons: StudentRoadmapLesson[];
}

export interface StudentLessonContent {
  id: string;
  type: "video" | "pdf" | "quiz";
  order_no: number;
  unlock_condition: "auto_unlock" | "after_previous_completed" | "after_quiz_pass";
  is_preview: boolean;
  status: "completed" | "available" | "locked";
  is_unlocked: boolean;
  is_completed: boolean;
  video: {
    url: string;
    duration: string;
    provider: string;
    thumbnail: string;
  } | null;
  pdf: {
    title: string;
    file_url: string;
    downloadable: boolean;
  } | null;
  quiz: {
    title: string;
    time_limit: number;
    pass_mark: number;
    questions: Array<{
      id: string;
      question: string;
      question_type: "MCQ" | "MULTIPLE_SELECT" | "TRUE_FALSE";
      options: string[];
      explanation: string;
    }>;
  } | null;
}

export interface StudentCourseRoadmapData {
  course: StudentCourse & {
    subtitle: string;
  };
  summary: {
    total_modules: number;
    completed_modules: number;
    total_lessons: number;
    completed_lessons: number;
    current_lesson_id: string | null;
    next_lesson: {
      id: string;
      title: string;
      order_no: number;
      module_id: string;
      module_title: string;
    } | null;
  };
  modules: StudentRoadmapModule[];
}

export interface StudentDashboardData {
  student: {
    id: string;
    name: string;
    email: string;
  };
  stats: {
    enrolled_courses: number;
    completed_courses: number;
    total_lessons_completed: number;
    total_lessons: number;
    completion_rate: number;
    issued_certificates: number;
    current_streak: number;
  };
  activity_last_7_days: StudentActivityDay[];
  enrolled_courses: StudentCourse[];
  upcoming_lessons: Array<{
    course_id: string;
    course_title: string;
    lesson_id: string;
    lesson_title: string;
    order_no: number;
  }>;
}

export interface StudentEnrollResponse {
  payment_required: boolean;
  already_enrolled: boolean;
  enrollment?: Record<string, unknown>;
  pricing?: StudentPricingSummary;
  payment?: {
    payment_id: string;
    enrollment_id: string;
    payment_ref: string;
    bkash_url: string;
    invoice: string;
  };
}

export interface StudentPricingSummary {
  currency: "BDT";
  original_amount: number;
  course_discount_amount: number;
  subtotal_amount: number;
  coupon_id?: string;
  coupon_code?: string;
  coupon_discount_amount: number;
  manual_discount_amount: number;
  final_amount: number;
  applied_coupon: {
    id: string;
    code: string;
    discount_type: "percentage" | "flat";
    discount_value: number;
    minimum_purchase_amount: number;
  } | null;
}

export interface StudentCoursePricingPreview {
  course: {
    id: string;
    title_en: string;
    title_bn: string;
    is_free: boolean;
    price: number;
    discount_price: number;
  };
  pricing: StudentPricingSummary;
}

export interface StudentActivityDay {
  date: string;
  login_count: number;
  lesson_completion_count: number;
  total_count: number;
  is_active: boolean;
}

export interface StudentCertificate {
  id: string;
  certificate_no: string;
  course_id: string;
  course_title: string;
  issued_at: string;
  verification_status: "verified" | "unverified";
  downloadable: boolean;
}

export interface StudentCertificateDownload {
  certificate_no: string;
  file_name: string;
  pdf_base64: string;
}

export interface StudentOrder {
  id: string;
  invoice: string;
  trx_id: string;
  payment_id: string | null;
  course_id: string | null;
  course_name: string;
  amount: number;
  gateway: "bKash" | "Nagad" | "Card" | "Manual";
  status: "pending" | "verified" | "failed";
  submitted_at: string;
  manually_verified_by: string | null;
}

export interface StudentLessonMutationResponse {
  current_step: "video" | "quiz" | "note" | "completed";
  progress: {
    video_watch_percent: number;
    video_completed: boolean;
    quiz_completed: boolean;
    quiz_score: number;
    note_completed: boolean;
    lesson_completed: boolean;
    completed_at: string | null;
  };
  course: {
    progress_percent: number;
    total_lessons: number;
    completed_lessons_count: number;
    is_course_completed: boolean;
  };
}

export interface StudentQuizSubmissionResponse extends StudentLessonMutationResponse {
  quiz: {
    correct_count: number;
    total_questions: number;
    percent: number;
    pass_mark: number;
    passed: boolean;
    cards: Array<{
      content_id: string;
      title: string;
      correct_count: number;
      total_questions: number;
      percent: number;
      pass_mark: number;
      passed: boolean;
    }>;
  };
}

export function getStudentAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = window.localStorage.getItem(TOKEN_STORAGE_KEY);
  return token === DEMO_STUDENT_TOKEN ? token : null;
}

export function setStudentSession(token: string): void {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  document.cookie = `${TOKEN_COOKIE_KEY}=${encodeURIComponent(token)}; Path=/; Max-Age=${60 * 60 * 24 * 7}; SameSite=Lax`;
  window.dispatchEvent(new Event("ap-student-session-change"));
}

export function clearStudentSession(): void {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  document.cookie = `${TOKEN_COOKIE_KEY}=; Path=/; Max-Age=0; SameSite=Lax`;
  window.dispatchEvent(new Event("ap-student-session-change"));
}

type DemoCourse = (typeof catalog.courses)[number];
type DemoLesson = DemoCourse["curriculum"][number]["lessons"][number];
type LessonProgress = StudentRoadmapLesson["progress"];
type DemoState = {
  profile: { name: string; phone: string };
  enrolled: string[];
  progress: Record<string, LessonProgress>;
};

function getState(token = getStudentAccessToken()): DemoState {
  if (token !== DEMO_STUDENT_TOKEN) throw new Error("Please log in to continue");

  const saved = window.localStorage.getItem(STATE_KEY);
  if (saved) return JSON.parse(saved) as DemoState;
  return {
    profile: { name: "Student 1", phone: "" },
    enrolled: catalog.courses.slice(0, 1).map((course) => course.id),
    progress: {},
  };
}

function saveState(state: DemoState) {
  window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function findCourse(courseId: string) {
  const course = catalog.courses.find(({ id, slug }) => id === courseId || slug === courseId);
  if (!course) throw new Error("Course not found");
  return course;
}

function localize(item: { title_en: string; title_bn: string }, lang: Locale) {
  return lang === "bn" ? item.title_bn : item.title_en;
}

function courseOverview(course: DemoCourse, state: DemoState, lang: Locale): StudentCourse {
  const lessons = course.curriculum.flatMap((module) => module.lessons);
  const completed = lessons.filter((lesson) => state.progress[lesson.id]?.lesson_completed);
  const current = lessons.find((lesson) => !state.progress[lesson.id]?.lesson_completed);
  const currentModule = course.curriculum.find((module) => module.lessons.some(({ id }) => id === current?.id));
  const lastCompleted = completed.at(-1);
  return {
    enrollment_id: course.id,
    course_id: course.id,
    slug: course.slug,
    title: localize(course, lang),
    thumbnail: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
    duration: course.duration,
    total_lessons: lessons.length,
    completed_lessons_count: completed.length,
    remaining_lessons: lessons.length - completed.length,
    progress_percent: lessons.length ? Math.round(completed.length * 100 / lessons.length) : 0,
    status: current ? "active" : "completed",
    access_status: "active",
    last_activity_at: lastCompleted ? state.progress[lastCompleted.id].completed_at ?? "" : "",
    current_lesson_id: current?.id ?? null,
    current_lesson_title: current ? localize(current, lang) : null,
    current_module_title: currentModule ? localize(currentModule, lang) : null,
    last_completed_lesson_title: lastCompleted ? localize(lastCompleted, lang) : null,
  };
}

function lessonProgress(state: DemoState, lesson: DemoLesson, moduleId: string): LessonProgress {
  return state.progress[lesson.id] ?? {
    lesson_id: lesson.id,
    module_id: moduleId,
    video_watch_percent: 0,
    video_completed: false,
    quiz_completed: false,
    quiz_score: 0,
    note_completed: false,
    lesson_completed: false,
    current_step: "video",
    completed_at: null,
  };
}

export async function loginStudent(input: { email: string; password: string }): Promise<StudentLoginResponse> {
  if (input.email.trim().toLowerCase() !== DEMO_STUDENT_EMAIL || input.password !== DEMO_STUDENT_PASSWORD) {
    throw new Error("Use the demo email and password shown on this page.");
  }
  const { profile } = getState(DEMO_STUDENT_TOKEN);
  return {
    token: DEMO_STUDENT_TOKEN,
    access_token: DEMO_STUDENT_TOKEN,
    refresh_token: "",
    user: { id: "demo-student", name: profile.name, email: DEMO_STUDENT_EMAIL, role: "student" },
  };
}

export async function getStudentProfile(token?: string): Promise<StudentProfile> {
  const state = getState(token);
  return {
    id: "demo-student",
    email: DEMO_STUDENT_EMAIL,
    ...state.profile,
    role: "student",
    status: "active",
    avatar: "",
    enrolled_courses_count: state.enrolled.length,
  };
}

export async function updateStudentProfile(input: { name?: string; phone?: string }, token?: string) {
  const state = getState(token);
  if (input.name !== undefined) state.profile.name = input.name;
  if (input.phone !== undefined) state.profile.phone = input.phone;
  saveState(state);
  return getStudentProfile(token);
}

export async function getStudentCourses(token?: string, lang: Locale = "en") {
  const state = getState(token);
  return state.enrolled.map((id) => courseOverview(findCourse(id), state, lang));
}

export async function getStudentDashboard(token?: string, lang: Locale = "en"): Promise<StudentDashboardData> {
  const profile = await getStudentProfile(token);
  const courses = await getStudentCourses(token, lang);
  const completed = courses.reduce((sum, course) => sum + course.completed_lessons_count, 0);
  const total = courses.reduce((sum, course) => sum + course.total_lessons, 0);
  const completionDates = Object.values(getState(token).progress).map((progress) => progress.completed_at?.slice(0, 10));
  const activity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(Date.now() - (6 - index) * 86400000).toISOString().slice(0, 10);
    const count = completionDates.filter((completedAt) => completedAt === date).length;
    return { date, login_count: 0, lesson_completion_count: count, total_count: count, is_active: count > 0 };
  });
  let streak = 0;
  for (const day of [...activity].reverse()) {
    if (!day.is_active) break;
    streak++;
  }
  return {
    student: { id: profile.id, name: profile.name, email: profile.email },
    stats: {
      enrolled_courses: courses.length,
      completed_courses: courses.filter((course) => course.status === "completed").length,
      total_lessons_completed: completed,
      total_lessons: total,
      completion_rate: total ? Math.round(completed * 100 / total) : 0,
      issued_certificates: 1,
      current_streak: streak,
    },
    activity_last_7_days: activity,
    enrolled_courses: courses,
    upcoming_lessons: courses.flatMap((course) => course.current_lesson_id && course.current_lesson_title ? [{
      course_id: course.course_id,
      course_title: course.title,
      lesson_id: course.current_lesson_id,
      lesson_title: course.current_lesson_title,
      order_no: course.completed_lessons_count + 1,
    }] : []),
  };
}

export async function getStudentCourseRoadmap(courseId: string, token?: string, lang: Locale = "en"): Promise<StudentCourseRoadmapData> {
  const state = getState(token);
  const course = findCourse(courseId);
  if (!state.enrolled.includes(course.id)) throw new Error("Enroll to open this course.");
  const overview = courseOverview(course, state, lang);
  const modules = course.curriculum.map((module): StudentRoadmapModule => {
    const lessons = module.lessons.map((lesson): StudentRoadmapLesson => {
      const progress = lessonProgress(state, lesson, module.id);
      const current = lesson.id === overview.current_lesson_id;
      const unlocked = current || progress.lesson_completed;
      return {
        id: lesson.id,
        title: localize(lesson, lang),
        order_no: lesson.order_no,
        module_id: module.id,
        status: progress.lesson_completed ? "completed" : current ? "current" : "locked",
        is_unlocked: unlocked,
        progress,
        contents: lesson.contents.flatMap((content, index): StudentLessonContent[] => {
          if (content.type !== "video" && content.type !== "quiz" && content.type !== "pdf") return [];
          const step = content.type === "pdf" ? "note" : content.type;
          const done = step === "video" ? progress.video_completed : step === "quiz" ? progress.quiz_completed : progress.note_completed;
          const available = unlocked && (done || step === progress.current_step);
          const video = content.video_data;
          const pdf = content.pdf_data;
          const quiz = content.quiz_data;
          return [{
            id: `${lesson.id}-content-${index + 1}`,
            type: content.type,
            order_no: index + 1,
            unlock_condition: index === 0 ? "auto_unlock" : "after_previous_completed",
            is_preview: lesson.is_preview,
            status: done ? "completed" : available ? "available" : "locked",
            is_unlocked: available,
            is_completed: done,
            video: video ? { url: video.url, duration: "duration" in video ? video.duration : "", provider: "youtube", thumbnail: "" } : null,
            pdf: pdf ? { title: localize(pdf, lang), file_url: pdf.file_url, downloadable: pdf.downloadable } : null,
            quiz: quiz ? {
              title: quiz.title,
              time_limit: quiz.time_limit,
              pass_mark: quiz.pass_mark,
              questions: quiz.questions.map((question) => ({
                id: question.id,
                question: lang === "bn" ? question.question_bn : question.question_en,
                question_type: question.question_type as NonNullable<StudentLessonContent["quiz"]>["questions"][number]["question_type"],
                options: question.options,
                explanation: lang === "bn" ? question.explanation_bn : question.explanation_en,
              })),
            } : null,
          }];
        }),
      };
    });
    const completed = lessons.filter((lesson) => lesson.status === "completed").length;
    return {
      id: module.id,
      title: localize(module, lang),
      order_no: module.order_no,
      total_lessons: lessons.length,
      completed_lessons_count: completed,
      progress_percent: lessons.length ? Math.round(completed * 100 / lessons.length) : 0,
      status: completed === lessons.length ? "completed" : lessons.some((lesson) => lesson.status === "current") ? "current" : "locked",
      lessons,
    };
  });
  const current = modules.flatMap((module) => module.lessons).find((lesson) => lesson.id === overview.current_lesson_id);
  return {
    course: { ...overview, subtitle: lang === "bn" ? course.subtitle_bn : course.subtitle_en },
    summary: {
      total_modules: modules.length,
      completed_modules: modules.filter((module) => module.status === "completed").length,
      total_lessons: overview.total_lessons,
      completed_lessons: overview.completed_lessons_count,
      current_lesson_id: overview.current_lesson_id,
      next_lesson: current ? {
        id: current.id, title: current.title, order_no: current.order_no,
        module_id: current.module_id, module_title: overview.current_module_title ?? "",
      } : null,
    },
    modules,
  };
}

export async function previewCoursePricing(courseId: string, input: { coupon_code?: string } = {}): Promise<StudentCoursePricingPreview> {
  const { id, title_en, title_bn, is_free, price, discount_price } = findCourse(courseId);
  const original = is_free ? 0 : price;
  const subtotal = discount_price > 0 && discount_price < original ? discount_price : original;
  const code = input.coupon_code?.trim().toUpperCase();
  if (code && code !== "ASTRO10") throw new Error("Invalid demo coupon code.");
  const couponDiscount = code ? Math.round(subtotal * 0.1) : 0;
  return {
    course: { id, title_en, title_bn, is_free, price, discount_price },
    pricing: {
      currency: "BDT",
      original_amount: original,
      course_discount_amount: original - subtotal,
      subtotal_amount: subtotal,
      coupon_discount_amount: couponDiscount,
      manual_discount_amount: 0,
      final_amount: subtotal - couponDiscount,
      applied_coupon: code ? { id: "astro10", code, discount_type: "percentage", discount_value: 10, minimum_purchase_amount: 0 } : null,
    },
  };
}

export async function enrollInCourse(courseId: string, input: { coupon_code?: string } = {}, token?: string): Promise<StudentEnrollResponse> {
  const state = getState(token);
  const { course, pricing } = await previewCoursePricing(courseId, input);
  const enrolled = state.enrolled.includes(course.id);
  if (!enrolled) {
    state.enrolled.push(course.id);
    saveState(state);
  }
  return { payment_required: false, already_enrolled: enrolled, pricing, enrollment: { id: course.id } };
}

function getLessonAction(courseId: string, lessonId: string, token?: string) {
  const state = getState(token);
  const course = findCourse(courseId);
  const overview = courseOverview(course, state, "en");
  const courseModule = course.curriculum.find((item) => item.lessons.some(({ id }) => id === lessonId));
  const lesson = courseModule?.lessons.find(({ id }) => id === lessonId);
  if (!courseModule || !lesson || !state.enrolled.includes(course.id)) throw new Error("Lesson not found.");
  const progress = { ...lessonProgress(state, lesson, courseModule.id) };
  if (overview.current_lesson_id !== lessonId && !progress.lesson_completed) throw new Error("Complete the earlier lessons first.");
  return { state, course, lesson, progress };
}

function saveProgress({ state, course, lesson, progress }: ReturnType<typeof getLessonAction>): StudentLessonMutationResponse {
  const types = lesson.contents.map((content) => content.type);
  if (!types.includes("video")) progress.video_completed = true;
  if (!types.includes("quiz")) progress.quiz_completed = true;
  if (!types.includes("pdf")) progress.note_completed = true;
  progress.current_step = !progress.video_completed ? "video"
    : !progress.quiz_completed ? "quiz" : !progress.note_completed ? "note" : "completed";
  progress.lesson_completed = progress.current_step === "completed";
  if (progress.lesson_completed) progress.completed_at ??= new Date().toISOString();
  state.progress[lesson.id] = progress;
  saveState(state);
  const overview = courseOverview(course, state, "en");
  return {
    current_step: progress.current_step,
    progress,
    course: {
      progress_percent: overview.progress_percent,
      total_lessons: overview.total_lessons,
      completed_lessons_count: overview.completed_lessons_count,
      is_course_completed: overview.status === "completed",
    },
  };
}

export async function updateStudentLessonVideoProgress(courseId: string, lessonId: string, watchPercent: number, token?: string) {
  const action = getLessonAction(courseId, lessonId, token);
  action.progress.video_watch_percent = Math.max(action.progress.video_watch_percent, Math.min(100, watchPercent));
  action.progress.video_completed = action.progress.video_watch_percent >= 100;
  return saveProgress(action);
}

export async function submitStudentLessonQuiz(courseId: string, lessonId: string, answers: Record<string, string[]>, token?: string): Promise<StudentQuizSubmissionResponse> {
  const action = getLessonAction(courseId, lessonId, token);
  if (!action.progress.video_completed) throw new Error("Finish the video first.");
  const cards = action.lesson.contents.flatMap(({ quiz_data: quiz }, index) => {
    if (!quiz) return [];
    const correct = quiz.questions.filter((question) => {
      const selected = answers[question.id] ?? [];
      return selected.length === 1 && selected[0] === question.correct_answer;
    }).length;
    const percent = quiz.questions.length ? Math.round(100 * correct / quiz.questions.length) : 100;
    return [{
      content_id: `${lessonId}-content-${index + 1}`,
      title: quiz.title,
      correct_count: correct,
      total_questions: quiz.questions.length,
      percent,
      pass_mark: quiz.pass_mark,
      passed: percent >= quiz.pass_mark,
    }];
  });
  if (!cards.length) throw new Error("This lesson has no quiz.");
  const correct = cards.reduce((sum, card) => sum + card.correct_count, 0);
  const total = cards.reduce((sum, card) => sum + card.total_questions, 0);
  const percent = total ? Math.round(100 * correct / total) : 100;
  const passMark = cards[0].pass_mark;
  action.progress.quiz_completed = true;
  action.progress.quiz_score = percent;
  return {
    ...saveProgress(action),
    quiz: { correct_count: correct, total_questions: total, percent, pass_mark: passMark, passed: percent >= passMark, cards },
  };
}

export async function completeStudentLessonNote(courseId: string, lessonId: string, token?: string) {
  const action = getLessonAction(courseId, lessonId, token);
  if (!action.progress.quiz_completed) throw new Error("Finish the quiz first.");
  action.progress.note_completed = true;
  return saveProgress(action);
}

export async function getStudentCertificates(token?: string, lang: Locale = "en"): Promise<StudentCertificate[]> {
  getState(token);
  const course = catalog.courses[0];
  return [{
    id: "demo-certificate",
    certificate_no: "APS-CERT-SEED-001",
    course_id: course.id,
    course_title: localize(course, lang),
    issued_at: "2026-11-29T00:00:00.000Z",
    verification_status: "verified",
    downloadable: false,
  }];
}

export async function downloadStudentCertificate(_certificateId: string, token?: string): Promise<StudentCertificateDownload> {
  getState(token);
  throw new Error("Certificate downloads are unavailable in this demo.");
}

export async function getStudentOrders(token?: string): Promise<StudentOrder[]> {
  getState(token);
  const course = catalog.courses[0];
  return [{
    id: "demo-order",
    invoice: "BKASH-SEED-1",
    trx_id: "BKASH-SEED-1",
    payment_id: "mock_BKASH-SEED-1",
    course_id: course.id,
    course_name: course.title_en,
    amount: course.price,
    gateway: "bKash",
    status: "pending",
    submitted_at: "2026-11-29T00:00:00.000Z",
    manually_verified_by: null,
  }];
}
